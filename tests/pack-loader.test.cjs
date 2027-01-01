'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../dist');
const get=name=>fs.readFileSync(path.join(root,name),'utf8');
const manifest=JSON.parse(get('data/manifest.js').slice('globalThis.ElizaPackManifest='.length).trim().slice(0,-1));
const paths=(...names)=>names.flatMap(name=>manifest[name].parts);
const webAPIs={console,performance,setTimeout,clearTimeout,AbortController,Blob,Response,DecompressionStream,TextDecoder,crypto:require('node:crypto').webcrypto};
function browser(eager=false){
 const requests=[],scope=vm.createContext({...webAPIs});
 const run=name=>vm.runInContext(get(name),scope,{filename:name});
 scope.window=scope;
 if(eager)for(const n of ['wordnet','wikidata','cmudict','linguistic','multilingual'])run('data/'+n+'.js');
 let fail=null,corrupt=null,hold=null;
 const respond=name=>{
  if(fail===name){fail=null;return new Response('missing',{status:404});}
  const data=fs.readFileSync(path.join(root,name));
  if(corrupt===name){corrupt=null;data[Math.floor(data.length/2)]^=1;}
  return new Response(data);
 };
 scope.fetch=name=>{requests.push(name);if(hold)return new Promise(resolve=>hold.push(()=>resolve(respond(name))));return Promise.resolve(respond(name));};
 const scripts=[...get('index.html').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
 for(const script of scripts)run(script);
 return {scope,requests,run,failNext:name=>fail=name,corruptNext:name=>corrupt=name,hold:()=>hold=[],resume:()=>{const work=hold;hold=null;work.forEach(resolve=>resolve());}};
}
async function say(b,session,text){
 const prepared=await b.scope.ElizaPacks.prepare(session,text);
 return b.scope.ElizaPacks.reply(session,text,prepared);
}
(async()=>{
 const b=browser(),P=b.scope.ElizaPacks,V=b.scope.ElizaVersions;
 assert.deepEqual(b.requests,[]);
 const old=V.makeChat('4','reflection');const modular=V.makeChat('4.1','reflection');
 assert.equal(old.space.ELIZA_WORDNET,undefined);
 b.hold();
 const one=P.load('wordnet'),two=P.load('wordnet');
 assert.equal(one,two);
 assert.deepEqual(b.requests,paths('wordnet'));
 b.resume();await Promise.all([one,two]);
 assert.ok(old.space.ELIZA_WORDNET);assert.ok(modular.space.ELIZA_WORDNET);
 assert.match(await say(b,old,'Define serendipity'),/serendipity/i);
 assert.match(await say(b,modular,'Define serendipity'),/serendipity/i);
 b.failNext(paths('cmudict')[0]);
 const turn=old.engine.turn,history=JSON.stringify(old.engine.snapshot());
 await assert.rejects(()=>say(b,old,'What rhymes with cat?'),/Could not load pronunciation dictionary/);
 assert.equal(old.engine.turn,turn);assert.equal(JSON.stringify(old.engine.snapshot()),history);
 assert.match(await say(b,old,'What rhymes with cat?'),/Rhymes for/i);
 assert.equal(b.requests.filter(x=>x===paths('cmudict')[0]).length,2);
 const fresh=browser(),session=fresh.scope.ElizaVersions.makeChat('6','reflection');
 assert.match(await say(fresh,session,'Translate word: dog to Spanish'),/perro/i);
 assert.deepEqual(fresh.requests,paths('multilingual'));
 assert.match(await say(fresh,session,'What rhymes with cat?'),/Rhymes for/i);
 assert.deepEqual(fresh.requests,paths('multilingual','cmudict'));
 assert.match(await say(fresh,session,'Define serendipity'),/serendipity/i);
 assert.deepEqual(fresh.requests,paths('multilingual','cmudict','wordnet'));
 assert.match(await say(fresh,session,'What is the capital of Japan?'),/Tokyo/i);
 assert.match(await say(fresh,session,'VerbNet: give'),/roles/i);
 assert.deepEqual(fresh.requests,paths('multilingual','cmudict','wordnet','wikidata','linguistic'));
 // Compare eager and deferred replies against every existing benchmark input
 // in all editions, including first-use of a pack during a multi-turn scenario.
 const eager=browser(true);
 for(const v of eager.scope.ElizaVersions.manifest){
  const lazy=browser();
  for(const c of eager.scope.ElizaBenchmarkCases){
   const mode=v.id==='1'?'classic':'reflection',a=eager.scope.ElizaVersions.makeChat(v.id,mode),d=lazy.scope.ElizaVersions.makeChat(v.id,mode);
   for(const t of c.turns){
    const expected=a.engine.reply(t.input),actual=await say(lazy,d,t.input);
    assert.equal(actual,expected,v.id+' '+c.id+' '+t.input);
   }
  }
 }
 // Early supported direct reference replies in every applicable edition.
 for(const id of ['4','4.1','5','6']){
  const x=browser(),s=x.scope.ElizaVersions.makeChat(id,'reflection');
  assert.match(await say(x,s,'What rhymes with cat?'),/Rhymes for/i);
  assert.deepEqual(x.requests,paths('cmudict'));
  if(['5','6'].includes(id))assert.match(await say(x,s,'Translate word: dog to Spanish'),/perro/i);
 }
 const ordinary=browser(),ordinarySession=ordinary.scope.ElizaVersions.makeChat('6','reflection');
 await say(ordinary,ordinarySession,'Hello');assert.deepEqual(ordinary.requests,[]);
 await say(ordinary,ordinarySession,'I enjoy music.');assert.deepEqual(ordinary.requests,[]);
 await say(ordinary,ordinarySession,'I am fascinated by paleontology.');assert.deepEqual(ordinary.requests,paths('wordnet'));
 // A damaged compressed part must never publish a partial data global.
 const damaged=browser();
 damaged.corruptNext(paths('wikidata')[0]);
 await assert.rejects(()=>damaged.scope.ElizaPacks.load('wikidata'),/checksum mismatch/);
 assert.equal(damaged.scope.ELIZA_WIKIDATA,undefined);
 await damaged.scope.ElizaPacks.load('wikidata');
 assert.ok(damaged.scope.ELIZA_WIKIDATA);
 // Build the standalone file exactly as the browser download button does.
 const generated=await fresh.scope.ElizaPacks.downloadOffline();
 assert.ok(fresh.requests.includes('offline-template.txt'));
 for(const html of [get('eliza-offline.html'),generated]){
  assert.equal((html.match(/<script src=/g)||[]).length,0);
  for(const [attribute,name,mime] of [['href','favicon.ico','image/x-icon'],['src','logo.png','image/png']]){
   const embedded=html.match(new RegExp(attribute+'="data:'+mime+';base64,([^"]+)"'));
   assert.ok(embedded,name+' is embedded');
   assert.equal(Buffer.from(embedded[1],'base64').compare(fs.readFileSync(path.join(root,name))),0,name+' byte parity');
   assert.ok(!html.includes(attribute+'="'+name+'"'),name+' must not require a separate file');
  }
  const offline=vm.createContext({...webAPIs});
  offline.window=offline;offline.fetch=()=>{throw Error('Offline must not fetch');};
  for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
   if(m[1].includes("const chat=document.querySelector('#chat')"))continue;
   vm.runInContext(m[1],offline);
  }
  assert.equal(offline.ELIZA_EMBEDDED,true);
  const chat=offline.ElizaVersions.makeChat('6','reflection');
  const prepared=await offline.ElizaPacks.prepare(chat,'Translate word: dog to Spanish');
  assert.match(offline.ElizaPacks.reply(chat,'Translate word: dog to Spanish',prepared),/perro/i);
  for(const name of Object.keys(manifest)){
   const key='ELIZA_'+name.toUpperCase();
   assert.equal(JSON.stringify(offline[key]),JSON.stringify(eager.scope[key]),name+' offline payload parity');
  }
 }

 console.log('PASS: compressed packs, promise sharing, failure/corruption retry, historical editions, eager/lazy parity and offline download');
})().catch(e=>{console.error(e);process.exitCode=1;});
