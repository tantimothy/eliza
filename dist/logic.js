/* Finite symbolic inference. Open-world semantics: no proof is not a proof of falsehood.
   Statements are assertions supplied by user or a small, curated general knowledge base. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const tidy=s=>s.trim().replace(/[?.!;]+$/,'').trim();
const normalize=s=>tidy(s).toLowerCase().replace(/^(?:the|a|an|some)\s+/,'').replace(/\s+/g,' ');
const noun=s=>lang.singular(normalize(s));
const atom=s=>normalize(s).replace(/^(?:my|your)\s+/,'');
const key=(s,p,o,n=false)=>JSON.stringify([s,p,o,!!n]);
const relations=Object.fromEntries([...new Set([...R.reasoning.relationOrder,...Object.keys(R.reasoning.relations),...Object.keys(R.temporal.relations)])].filter(k=>R.reasoning.relations[k]||R.temporal.relations[k]).map(k=>[k,R.reasoning.relations[k]||R.temporal.relations[k]]));
const relationRe=Object.keys(relations).sort((a,b)=>b.length-a.length).map(v=>v.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')).join('|');
const rel=p=>relations[p]?.alias||p;
function make(s,p,o,neg=false,scope='individual',source=''){return {s,p,o,neg:!!neg,scope,source};}
const base=[];
const add=(s,p,o,n=false)=>base.push(make(s,p,o,n,'class','Built-in concept: '+s+' '+(n?'not ':'')+p+' '+o));
const categories=R["commonsense"]["categories"];
for(const [parent,children] of Object.entries(categories))for(const child of children)if(child!==parent)add(child,'isa',parent.replace(/_/g,' '));
for(const [s,properties] of Object.entries(R.commonsense.properties))for(const p of properties)add(s,'property',p);
for(const [s,o] of R.commonsense.has)add(s,'has',o);
for(const [s,o] of R.commonsense.can)add(s,'can',o);
for(const [s,p,o] of R.commonsense.negativeFacts)add(s,p,o,true);
function explainFact(f){const a=f.s[0].toUpperCase()+f.s.slice(1);const article=/^[aeiou]/i.test(f.o)?'an':'a';if(f.p==='isa')return a+(f.neg?' is not ':' is ')+article+' '+f.o;if(f.p==='has')return a+(f.neg?' does not have ':' has ')+f.o;if(f.p==='can')return a+(f.neg?' cannot ':' can ')+f.o;if(f.p==='property')return a+(f.neg?' is not ':' is ')+f.o;return a+(f.neg?' is not ':' is ')+f.p+' '+f.o;}
function parseStatement(raw,controlled=false){
 let t=tidy(raw).replace(/[’‘]/g,"'");let m;
 // Variable-based conditionals with up to three premises. The antecedents are matched together.
 const conditional=t.match(/^if\s+(.+?),?\s+then\s+(.+)$/i);
 if(conditional){
  function predicate(x){const m=tidy(x).match(/^(?:x|it|they|something|someone|that thing|that person)\s+(is|are|has|have|can|cannot|can't)\s+(not\s+)?(.+)$/i);if(!m)return null;const v=m[1].toLowerCase(),obj=m[3];const p=/^can/.test(v)?'can':/^ha/.test(v)?'has':/^(?:a|an)\s+/i.test(obj)?'isa':'property';return {p,o:p==='isa'?noun(obj):normalize(obj),neg:!!m[2]||/not|can't/.test(v)};}
  const conditions=conditional[1].split(/\s+and\s+(?=(?:x|it|they|something|someone)\s+)/i).map(predicate);const conclusion=predicate(conditional[2]);
  if(conditions.length<=R.reasoning.limits.maxConditionalPremises&&conditions.every(Boolean)&&conclusion)return {...make(conditions.map(x=>x.p+':'+(x.neg?'not ':'')+x.o).join(' & '),'implies',conclusion.p+':'+(conclusion.neg?'not ':'')+conclusion.o,false,'rule',raw),conditions,conclusion};
 }
 // Named universal categories and explicit negatives.
 if((m=t.match(/^(all|every|each|no)\s+(.+?)\s+(?:are|is)\s+(not\s+)?(.+)$/i))){
  const subject=noun(m[2]);const val=tidy(m[4]);const neg=/^no$/i.test(m[1])||!!m[3];let p='isa';
  if(!/^(?:a|an)\s+/i.test(val)&&!/(?:s|men|people|children)$/i.test(val)&&/^[\w-]+$/.test(val))p='property';
  return make(subject,p,p==='isa'?noun(val):normalize(val),neg,'class',raw);
 }
 if((m=t.match(/^(all|every|each|no)\s+(.+?)\s+(can|cannot|can't|have|has|do not have|does not have)\s+(.+)$/i)))return make(noun(m[2]),/have|has/.test(m[3])?'has':'can',normalize(m[4]),/^no$/i.test(m[1])||/not|can't/.test(m[3]),'class',raw);
 // Predicate implication: if X is a P then X is a Q. Explicit universally quantified variable.
 if((m=t.match(/^if\s+(?:x|something|someone|an?\s+thing)\s+is\s+(?:a|an)\s+(.+?),?\s+then\s+(?:x|it|they|that thing|that person)\s+(?:is|are)\s+(not\s+)?(?:a|an)\s+(.+)$/i)))return make(noun(m[1]),'isa',noun(m[3]),!!m[2],'class',raw);
 if((m=t.match(new RegExp('^(.+?)\\s+(?:is|are)\\s+(not\\s+)?(?:the\\s+)?('+relationRe+')\\s+(.+)$','i'))))return make(atom(m[1]),rel(m[3].toLowerCase()),atom(m[4]),!!m[2],'individual',raw);
 if((m=t.match(/^(.+?)\s+(?:is|are)\s+(not\s+)?(?:a|an)\s+(.+)$/i)))return make(atom(m[1]),'isa',noun(m[3]),!!m[2],'individual',raw);
 if(controlled&&(m=t.match(/^(.+?)\s+(can|cannot|can't|has|have|does not have|do not have)\s+(.+)$/i)))return make(atom(m[1]),/has|have/.test(m[2])?'has':'can',normalize(m[3]),/not|can't/.test(m[2]),'individual',raw);
 if(controlled&&(m=t.match(/^(.+?)\s+(?:is|are)\s+(not\s+)?(.+)$/i)))return make(atom(m[1]),'property',normalize(m[3]),!!m[2],'individual',raw);
 return null;
}
function parseQuery(raw){
 let t=tidy(raw).replace(/[’‘]/g,"'"),m;
 if((m=t.match(new RegExp('^(?:is|are)\\s+(.+?)\\s+(not\\s+)?(?:the\\s+)?('+relationRe+')\\s+(.+)$','i'))))return {s:atom(m[1]),p:rel(m[3].toLowerCase()),o:atom(m[4]),neg:!!m[2]};
 if((m=t.match(/^(?:is|are)\s+(.+?)\s+(not\s+)?(?:a|an)\s+(.+)$/i)))return {s:noun(m[1]),p:'isa',o:noun(m[3]),neg:!!m[2],originalSubject:atom(m[1])};
 if((m=t.match(/^(?:are)\s+(?:all\s+)?(.+?)\s+(not\s+)?(.+)$/i))&&m[1].split(' ').length===1)return {s:noun(m[1]),p:lang.tag(m[3])[0]?.pos==='ADJ'?'property':'isa',o:noun(m[3]),neg:!!m[2],classOnly:true};
 if((m=t.match(/^(?:can|can't|cannot)\s+(.+?)\s+([\w-]+(?:\s+[^?]+)?)$/i)))return {s:noun(m[1]),p:'can',o:normalize(m[2]),neg:/^can(?:not|'t)/i.test(t),originalSubject:atom(m[1])};
 if((m=t.match(/^(?:does|do)\s+(.+?)\s+have\s+(.+)$/i)))return {s:noun(m[1]),p:'has',o:normalize(m[2]),neg:false,originalSubject:atom(m[1])};
 if((m=t.match(/^what (?:is|are)\s+(?:the\s+)?(?:properties|traits|characteristics) of\s+(.+)$/i)))return {s:noun(m[1]),p:'describe',o:null};
 if((m=t.match(/^what (?:is|are)\s+(.+)$/i)))return {s:noun(m[1]),p:'describe',o:null};
 if((m=t.match(/^what (?:can|does|do)\s+(.+?)\s+(?:do|have)$/i)))return {s:noun(m[1]),p:/^what can/i.test(t)?'can-list':'has-list'};
 if((m=t.match(/^(?:is|are)\s+(.+?)\s+(not\s+)?([\w-]+)$/i)))return {s:noun(m[1]),p:'property',o:normalize(m[3]),neg:!!m[2],originalSubject:atom(m[1])};
 return null;
}
class LogicEngine{
 constructor(saved=[]){this.user=Array.isArray(saved)?saved.filter(f=>f&&[f.s,f.p,f.o,f.scope].every(s=>typeof s==='string')).slice(-250):[];this.lastProof=null;}
 snapshot(){return this.user.map(f=>({...f}));}
 clear(){this.user=[];this.lastProof=null;}
 remove(id){this.user=this.user.filter(f=>key(f.s,f.p,f.o,f.neg)+'|'+f.scope!==id);}
 id(f){return key(f.s,f.p,f.o,f.neg)+'|'+f.scope;}
 facts(){return [...base,...this.user];}
 learn(f){if(!f||!f.s||!f.o||f.s.length>100||f.o.length>150)return false;if(this.user.some(x=>this.id(x)===this.id(f)))return true;this.user.push(f);this.user=this.user.slice(-R.reasoning.limits.maxStoredFacts);return true;}
 // Forward chain on reachable terms rather than entire ontology. Stores shortest proof per fact.
 closure(subject,options={}){
  const index=new Map();for(const f of this.facts()){if(!index.has(f.s))index.set(f.s,[]);index.get(f.s).push(f);}
  const map=new Map(),queue=[];
  const add=(f,proof)=>{const k=key(f.s,f.p,f.o,f.neg);if(map.has(k)||map.size>=R.reasoning.limits.maxDerivedFacts)return;const entry={...f,proof};map.set(k,entry);queue.push(entry);};
  for(const f of index.get(subject)||[])if(!options.classOnly||f.scope==='class')add(f,[f.source]);
  // Inverse/symmetric facts, direct parent -> ancestor relation, then transitive extension.
  const fs=this.facts();
  for(const f of fs)if(f.o===subject&&!f.neg&&relations[f.p]&&(relations[f.p].inverse||relations[f.p].symmetric)){
    const p=relations[f.p].inverse||f.p;add(make(subject,p,f.s,false,'individual'),[f.source,'Inverse/symmetry: '+p+' '+f.s]);}
  for(let qi=0;qi<queue.length&&qi<R.reasoning.limits.maxDerivedFacts;qi++){
   const e=queue[qi];for(const r of fs.filter(x=>x.scope==='rule'&&Array.isArray(x.conditions)&&x.conclusion)){
    const satisfied=r.conditions.map(c=>map.get(key(subject,c.p,c.o,c.neg)));
    if(satisfied.every(Boolean)){const c=r.conclusion;add(make(subject,c.p,c.o,c.neg,'individual'),[...new Set(satisfied.flatMap(a=>a.proof)),r.source,'Modus ponens: all '+r.conditions.length+' premise(s) satisfied']);}
   }if(e.neg)continue;
   if(e.p==='isa'){
    for(const f of index.get(e.o)||[])if(f.scope==='class'&&R.reasoning.inheritablePredicates.includes(f.p))add(make(subject,f.p,f.o,f.neg,e.scope),[...e.proof,f.source,'Class inheritance: '+e.o+' ⇒ '+f.p+' '+f.o]);
   }
   if(Object.hasOwn(R.reasoning.relationImplications,e.p))add(make(subject,R.reasoning.relationImplications[e.p],e.o,false,'individual'),[...e.proof,'Parent/child implies ancestor/descendant']);
   if(relations[e.p]?.transitive){
    const edges=(index.get(e.o)||[]).filter(f=>!f.neg&&f.p===e.p);
    for(const inv of fs)if(inv.o===e.o&&!inv.neg&&relations[inv.p]&&(relations[inv.p].inverse===e.p||(relations[inv.p].symmetric&&inv.p===e.p)))edges.push({...inv,s:e.o,o:inv.s,p:e.p});
    if(e.p==='ancestor of'||e.p==='descendant of'){
     const direct=e.p==='ancestor of'?'parent of':'child of';
     for(const f of index.get(e.o)||[])if(!f.neg&&f.p===direct)edges.push(f);
     for(const f of fs)if(!f.neg&&f.o===e.o&&relations[f.p]?.inverse===direct)edges.push({...f,s:e.o,o:f.s,p:direct});
    }
    for(const f of edges)if(f.o!==subject)add(make(subject,e.p,f.o,false,'individual'),[...e.proof,f.source,'Transitivity: '+e.p+' '+f.o]);
   }
  }
  return [...map.values()];
 }
 query(q){
   const exact=q.originalSubject&&q.originalSubject!==q.s?this.closure(q.originalSubject):[];
   const facts=[...exact,...this.closure(q.s,{classOnly:q.classOnly})];
   const target=q.originalSubject||q.s;
   if(q.p==='describe'||q.p==='can-list'||q.p==='has-list'){
    const filtered=facts.filter(f=>!f.neg&&(q.p==='describe'?R.reasoning.inheritablePredicates.includes(f.p):f.p===q.p.replace('-list','')));
    if(!filtered.length)return {status:'unknown',text:"I don't have a definition or applicable fact for “"+target+"” in my knowledge base.",proof:[]};
    const unique=[];for(const f of filtered)if(!unique.some(x=>x.p===f.p&&x.o===f.o))unique.push(f);
    const chosen=unique.slice(0,12);const pieces=chosen.map(f=>({isa:'belongs to '+f.o,property:'is '+f.o,has:'has '+f.o,can:'can '+f.o}[f.p]));return {status:'known',text:'According to my knowledge base, '+target+' '+pieces.join('; ')+'.',proof:chosen.map(f=>({conclusion:explainFact(f),steps:f.proof}))};
   }
   let yes=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg===!!q.neg),no=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg!==!!q.neg);
   const strict=R.reasoning.asymmetricRelations;
   if(strict.includes(q.p)){const opposite=facts.find(f=>f.p===relations[q.p]?.inverse&&f.o===q.o&&!f.neg);if(opposite){const neg={...make(q.s,q.p,q.o,true,'individual'),proof:[...opposite.proof,'Asymmetry: '+opposite.p+' excludes '+q.p]};if(q.neg&&!yes)yes=neg;else if(!q.neg&&!no)no=neg;}}
   // A class cannot be inferred distinct just because no path exists.
   if(yes&&no)return {status:'conflict',text:'My stored facts support both the statement and its negation. I cannot choose between them without a correction.',proof:[{conclusion:explainFact(yes),steps:yes.proof},{conclusion:explainFact(no),steps:no.proof}]};
   if(yes||no){const e=yes||no;return {status:yes?'true':'false',text:(yes?'Yes. ':'No. ')+(e.proof.length>1?'That follows from the stored facts.':'That is explicitly recorded in my knowledge base.')+' '+explainFact(e)+'.',proof:[{conclusion:explainFact(e),steps:e.proof}]};}
   return {status:'unknown',text:'I cannot derive that from my current facts. It might be true or false; I do not have enough information.',proof:[]};
 }
}
function arithmetic(s){
 const t=tidy(s).replace(/^(?:what is|what's|calculate|compute|solve)\s+/i,'').replace(/\bplus\b/gi,'+').replace(/\bminus\b/gi,'-').replace(/\b(?:times|multiplied by)\b/gi,'*').replace(/\bdivided by\b/gi,'/').replace(/[×]/g,'*').replace(/[÷]/g,'/');
 if(!/^[\d\s.()+*/%^-]+$/.test(t)||!/[+*/%^-]/.test(t)||t.length>120)return null;
 const ts=t.match(/\d+(?:\.\d+)?|[()+*/%^-]/g)||[];if(ts.join('')!==t.replace(/\s/g,''))return null;let i=0;
 function prim(){let x=ts[i++];if(x==='('){const v=expr();if(ts[i++]!==')')throw Error();return v;}if(x&&/^\d/.test(x))return Number(x);throw Error();}
 function pow(){const a=prim();return ts[i]==='^'?(i++,a**unary()):a;}
 function unary(){if(ts[i]==='-'){i++;return -unary();}if(ts[i]==='+'){i++;return unary();}return pow();}
 function term(){let a=unary();while(['*','/','%'].includes(ts[i])){const p=ts[i++],b=unary();a=p==='*'?a*b:p==='/'?a/b:a%b;}return a;}
 function expr(){let a=term();while(['+','-'].includes(ts[i])){const p=ts[i++],b=term();a=p==='+'?a+b:a-b;}return a;}
 try{let value=expr();if(i!==ts.length||!Number.isFinite(value))return {text:'That expression is undefined or too large for my arithmetic rules.',proof:[]};value=Number(value.toPrecision(12));return {text: t+' = '+value,proof:[{conclusion:String(value),steps:['Tokenize numbers and operators','Apply parentheses, powers, multiplication/division, then addition/subtraction','Evaluate each operation numerically']} ]};}catch(e){return null;}
}
const api={LogicEngine,parseStatement,parseQuery,arithmetic,baseCount:base.length,relationCount:Object.keys(relations).length,explainFact};root.ElizaLogic=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
