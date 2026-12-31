'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../dist');
const get=name=>fs.readFileSync(path.join(root,name),'utf8');
function browser(eager=false){
 const requests=[],scope=vm.createContext({console,performance,setTimeout,clearTimeout});
 const run=name=>vm.runInContext(get(name),scope,{filename:name});
 scope.window=scope;
 if(eager)for(const n of ['wordnet','wikidata','cmudict','linguistic','multilingual'])run('data/'+n+'.js');
 let fail=null,hold=null;
 scope.document={
  createElement:()=>({remove(){}}),
  head:{append(s){requests.push(s.src);if(hold){hold.push(s);return;}queueMicrotask(()=>{if(fail===s.src){fail=null;s.onerror();}else{run(s.src);s.onload();}});}}
 };
 const scripts=[...get('index.html').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
 for(const script of scripts)run(script);
 return {scope,requests,run,failNext:name=>fail=name,hold:()=>hold=[],resume:()=>{const scripts=hold;hold=null;for(const s of scripts){run(s.src);s.onload();}}};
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
 assert.deepEqual(b.requests,['data/wordnet.js']);
 b.resume();await Promise.all([one,two]);
 assert.ok(old.space.ELIZA_WORDNET);assert.ok(modular.space.ELIZA_WORDNET);
 assert.match(await say(b,old,'Define serendipity'),/serendipity/i);
 assert.match(await say(b,modular,'Define serendipity'),/serendipity/i);
 b.failNext('data/cmudict.js');
 const turn=old.engine.turn,history=JSON.stringify(old.engine.snapshot());
 await assert.rejects(()=>say(b,old,'What rhymes with cat?'),/Could not load pronunciation dictionary/);
 assert.equal(old.engine.turn,turn);assert.equal(JSON.stringify(old.engine.snapshot()),history);
 assert.match(await say(b,old,'What rhymes with cat?'),/Rhymes for/i);
 assert.equal(b.requests.filter(x=>x==='data/cmudict.js').length,2);
 const fresh=browser(),session=fresh.scope.ElizaVersions.makeChat('6','reflection');
 assert.match(await say(fresh,session,'Translate word: dog to Spanish'),/perro/i);
 assert.deepEqual(fresh.requests,['data/multilingual.js']);
 assert.match(await say(fresh,session,'What rhymes with cat?'),/Rhymes for/i);
 assert.deepEqual(fresh.requests,['data/multilingual.js','data/cmudict.js']);
 assert.match(await say(fresh,session,'Define serendipity'),/serendipity/i);
 assert.deepEqual(fresh.requests,['data/multilingual.js','data/cmudict.js','data/wordnet.js']);
 assert.match(await say(fresh,session,'What is the capital of Japan?'),/Tokyo/i);
 assert.match(await say(fresh,session,'VerbNet: give'),/roles/i);
 assert.deepEqual(fresh.requests,['data/multilingual.js','data/cmudict.js','data/wordnet.js','data/wikidata.js','data/linguistic.js']);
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
  assert.deepEqual(x.requests,['data/cmudict.js']);
  if(['5','6'].includes(id))assert.match(await say(x,s,'Translate word: dog to Spanish'),/perro/i);
 }
 const ordinary=browser(),ordinarySession=ordinary.scope.ElizaVersions.makeChat('6','reflection');
 await say(ordinary,ordinarySession,'Hello');assert.deepEqual(ordinary.requests,[]);
 await say(ordinary,ordinarySession,'I enjoy music.');assert.deepEqual(ordinary.requests,[]);
 await say(ordinary,ordinarySession,'I am fascinated by paleontology.');assert.deepEqual(ordinary.requests,['data/wordnet.js']);
 assert.equal((get('eliza-offline.html').match(/<script src=/g)||[]).length,0);
 console.log('PASS: deferred packs, promise sharing, failed-load retry, opened historical editions, pack selection and eager/lazy benchmark parity');
})().catch(e=>{console.error(e);process.exitCode=1;});
