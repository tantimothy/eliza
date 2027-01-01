/* Local-only lazy pack loader and synchronous-reply preflight. */
(function(root){
'use strict';
const packs=Object.freeze({
 wordnet:{global:'ELIZA_WORDNET',label:'dictionary'},
 wikidata:{global:'ELIZA_WIKIDATA',label:'geography and elements'},
 cmudict:{global:'ELIZA_CMUDICT',label:'pronunciation dictionary'},
 linguistic:{global:'ELIZA_LINGUISTIC',label:'linguistic reference'},
 multilingual:{global:'ELIZA_MULTILINGUAL',label:'multilingual dictionary'}
});
function createLoader(host,_doc,timeoutMs=60000){
 const pending=new Map();
 function load(name){
  const pack=packs[name];
  if(!pack)return Promise.reject(Error('Unknown data pack: '+name));
  if(pending.has(name))return pending.get(name);
  if(host[pack.global])return Promise.resolve(host[pack.global]);
  if(host.ELIZA_EMBEDDED)return Promise.reject(Error('Embedded '+pack.label+' is missing'));
  const controller=new host.AbortController();
  let timer;
  const work=async()=>{
   const entry=host.ElizaPackManifest?.[name];
   if(!entry?.parts?.length||entry.parts.some(p=>!new RegExp('^data/'+name+'\\.\\d{3}\\.gz\\.bin$').test(p)))
    throw Error('Invalid local pack manifest');
   if(!host.DecompressionStream)throw Error('This browser does not support gzip decompression. Use a modern browser.');
   const pieces=await Promise.all(entry.parts.map(async path=>{
    const response=await host.fetch(path,{signal:controller.signal,credentials:'same-origin'});
    if(!response.ok)throw Error('HTTP '+response.status+' for '+path);
    return response.arrayBuffer();
   }));
   const compressed=new host.Blob(pieces);
   if(compressed.size!==entry.gzipBytes)throw Error('Incomplete compressed data');
   // HTTPS/localhost additionally verifies the complete compressed stream.
   // The gzip decoder always verifies its own checksum, including on plain HTTP.
   if(host.crypto?.subtle&&entry.sha256){
    const hash=await host.crypto.subtle.digest('SHA-256',await compressed.arrayBuffer());
    const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
    if(hex!==entry.sha256)throw Error('Reference pack checksum mismatch');
   }
   const stream=compressed.stream().pipeThrough(new host.DecompressionStream('gzip'));
   const decoded=await new host.Response(stream).arrayBuffer();
   if(decoded.byteLength!==entry.jsonBytes)throw Error('Incomplete decompressed data');
   const value=JSON.parse(new host.TextDecoder('utf-8',{fatal:true}).decode(decoded));
   if(!value||typeof value!=='object'||!value.meta)throw Error('Invalid reference data');
   return value;
  };
  const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('Request timed out'));},timeoutMs);});
  const promise=Promise.race([work(),timeout]).then(value=>{host[pack.global]=value;return value;},
   error=>{controller.abort();throw Error('Could not load '+pack.label+'. '+error.message+' Please try again.');})
   .finally(()=>clearTimeout(timer));
  pending.set(name,promise);
  promise.then(()=>pending.delete(name),()=>pending.delete(name));
  return promise;
 }
 async function ensure(names,status=()=>{}){
  const missing=[...new Set(names)].filter(n=>!host[packs[n].global]);
  if(missing.length){status('Loading '+missing.map(n=>packs[n].label).join(', ')+'…');await Promise.all(missing.map(load));}
 }
 return {load,ensure};
}
const loader=createLoader(root,root.document);
// Generate a complete standalone download from the prebuilt shell and packs.
// This deliberately contains only app data, never a conversation or local memory.
function makeOfflineHTML(template,host=root){
 const marker='<script id="eliza-embedded-placeholder"><'+'/script>';
 if(template.split(marker).length!==2)throw Error('Invalid offline template');
 const tag=value=>'<script>'+value+'<'+'/script>';
 const embedded=tag('globalThis.ELIZA_EMBEDDED=true;')+Object.values(packs).map(pack=>{
  if(!host[pack.global])throw Error('Missing embedded '+pack.label);
  const payload=JSON.stringify(host[pack.global]).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  return tag('globalThis.'+pack.global+'='+payload+';');
 }).join('\n');
 return template.replace(marker,()=>embedded);
}
async function downloadOffline(status=()=>{}){
 await loader.ensure(Object.keys(packs),status);
 status('Assembling offline edition…');
 const response=await root.fetch('offline-template.txt',{credentials:'same-origin'});
 if(!response.ok)throw Error('Could not load offline template (HTTP '+response.status+')');
 return makeOfflineHTML(await response.text());
}
const prefix=/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i;
const lexical=/^(?:define|dictionary:?|meaning of|what does|synonyms? (?:for|of)|thesaurus:?|antonyms? (?:for|of)|opposite(?:s)? of|broader terms? (?:for|of)|hypernyms? (?:for|of)|narrower terms? (?:for|of)|hyponyms? (?:for|of)|types of)\s+.+/i;
const pronunciation=/^(?:pronunciation of|how (?:do|should) (?:you|i) pronounce|pronounce|rhymes? (?:with|for|of)|what rhymes with|how many syllables (?:are there )?in|syllables in) .+/;
const geography=/^(?:(?:what is|what's|name) (?:the )?capital (?:city )?of |(?:(?:what|which) continent is|where is) |.+? is (?:the )?capital of (?:which|what) country$|which country has .+? as (?:its|the) capital$|what country is .+? (?:the )?capital of$|(?:what is|what's) (?:the )?(?:atomic number|chemical symbol|element symbol) (?:of|for) |(?:what|which) element (?:has atomic number|is atomic number|has symbol|has chemical symbol) )/;
const translation=/^translate word:\s*(.+?)\s+to\s+(spanish|french|mandarin|chinese|indonesian)$/i;
const linguistic=/^(?:(?:verbnet|verb classes|framenet|frames|sumo|knowledge):\s*.+|sumo is .+? (?:a|an) .+)$/i;
const norm=s=>s.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[_]+/g,' ').replace(/\s+/g,' ').replace(/^["“']|["”']$/g,'').replace(/[?!.,;:]+$/,'').trim();
function commandPack(body,id){
 const t=body.trim().replace(/[?!]+$/,'').trim();
 if(lexical.test(t)||(['5','6'].includes(id)&&/^sense:\s*.+?\s*;\s*.+$/i.test(t)))return 'wordnet';
 if(pronunciation.test(norm(t)))return 'cmudict';
 if(geography.test(norm(t)))return 'wikidata';
 return null;
}
// Recognized terminal reference commands do not need WordNet just to annotate
// their grammar trace. All other grammar/inference paths keep the exact lexicon.
async function prepare(session,raw,status=()=>{},useLoader=loader){
 const {id,space,engine}=session,t=raw.trim();
 if(!['4','4.1','5','6'].includes(id)||!t||engine.mode==='classic')return {traceOnly:false};
 const rules=space.ElizaRules||root.ElizaRules;
 const sensitive=id==='4'?/\b(?:medication|diagnos(?:is|e)|symptom|treatment|drug|dosage|dose|disease|legal|tax|invest(?:ment|ing)|stock|suicid|weapon|bomb|kill|hurt|abuse|password)\b/i:new RegExp(rules.conversation.sensitivePattern.pattern,rules.conversation.sensitivePattern.flags);
 const risk=id==='4'?/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\b/i:new RegExp(rules.conversation.advancedSafetyPattern.pattern,rules.conversation.advancedSafetyPattern.flags);
 if(risk.test(t))return {traceOnly:false};
 const body=t.replace(prefix,''),modern=['5','6'].includes(id);
 const direct=t.replace(/[?!.]+$/,'');
 let pack=modern&&translation.test(direct)?'multilingual':modern&&linguistic.test(direct)?'linguistic':commandPack(body,id);
 if(modern&&/^spell:\s*[a-z]{2,30}$/i.test(t))pack='wordnet';
 if(sensitive.test(t))pack=null;
 if(pack){
  await useLoader.ensure([pack],status);
  // For geography an unknown place falls through to the general grammar/logic.
  // CMU and aligned-translation commands return an explicit no-match answer.
  const taught=t.match(/^what (?:does|is) ["“]?([\w -]{1,40}?)["”]?(?: mean)?[?!.]*$/i);
  const hasTaught=taught&&Object.hasOwn(engine.glossary||{},taught[1].trim().toLowerCase());
  if(!hasTaught&&pack!=='wordnet'&&(
   pack==='multilingual'||pack==='linguistic'||pack==='cmudict'||
   pack==='wikidata'&&space.ElizaLexicon.command(body)
  ))return {traceOnly:!space.ELIZA_WORDNET};
 }
 if(space.ElizaLanguage.needsWordNet(t)||/^(?:is|are|what\s+(?:is|are))\b/i.test(body)&&(!/\b(?:my|i|me|mine|you|your|our|we|us)\b/i.test(t)||engine.mode==='logic'||prefix.test(t))&&!/^what is my /i.test(t))
  await useLoader.ensure(['wordnet'],status);
 return {traceOnly:false};
}
function reply(session,raw,prepared){
 const previous=root.ElizaPackGrammarTraceOnly;
 root.ElizaPackGrammarTraceOnly=prepared.traceOnly;
 try{
  const response=session.engine.reply(raw);
  if(prepared.traceOnly&&session.engine.trace?.language){
   session.engine.trace.language.lexicalCoverage='Built-in grammar only; WordNet was not needed for this reference reply.';
   const ex=session.engine.trace.execution;
   if(ex)ex.steps.push({stage:'Grammar trace scope',detail:session.engine.trace.language.lexicalCoverage,elapsedMs:ex.elapsedMs});
  }
  return response;
 }finally{root.ElizaPackGrammarTraceOnly=previous;}
}
const api={packs,createLoader,load:loader.load,ensure:loader.ensure,prepare,reply,commandPack,makeOfflineHTML,downloadOffline};
root.ElizaPacks=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
