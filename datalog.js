/* Safe, finite, function-free Horn clauses. No eval, negation-as-failure or learned weights. */
(function(root){
'use strict';
const variable=x=>typeof x==='string'&&/^\?[A-Za-z][\w]*$/.test(x);
const valid=a=>Array.isArray(a)&&a.length>=2&&a.length<=5&&/^[a-z][a-z0-9_-]*$/.test(a[0])&&a.slice(1).every(x=>typeof x==='string'&&x.length>0&&x.length<=160);
const key=a=>JSON.stringify(a);
const vars=a=>a.slice(1).filter(variable);
const unify=(pattern,fact,env={})=>{if(pattern.length!==fact.length||pattern[0]!==fact[0])return null;const out={...env};for(let i=1;i<pattern.length;i++){const p=pattern[i],f=fact[i];if(variable(p)){if(Object.hasOwn(out,p)&&out[p]!==f)return null;out[p]=f;}else if(p!==f)return null;}return out;};
const substitute=(a,e)=>a.map((v,i)=>i&&variable(v)?e[v]:v);
class Datalog{
 constructor(facts=[],rules=[],limits={}){this.facts=new Map();this.rules=[];this.limits={facts:Math.min(limits.facts||3000,10000),rounds:Math.min(limits.rounds||32,100),joins:Math.min(limits.joins||100000,1000000)};this.truncated=false;for(const f of facts)this.add(f.atom||f,f.source||'Local assertion');for(const r of rules)this.rule(r);}
 add(atom,source='User assertion'){if(!valid(atom)||vars(atom).length)throw Error('Invalid ground atom');if(this.facts.size>=this.limits.facts){this.truncated=true;return false;}const k=key(atom);if(this.facts.has(k))return false;this.facts.set(k,{atom:[...atom],source:String(source),premises:[]});return true;}
 rule(r){if(!r||!valid(r.head)||!Array.isArray(r.body)||!r.body.length||r.body.length>6||!r.body.every(valid))throw Error('Invalid Horn rule');const bound=new Set(r.body.flatMap(vars));if(vars(r.head).some(v=>!bound.has(v)))throw Error('Unsafe unbound head variable');this.rules.push({id:String(r.id||'rule-'+this.rules.length),head:r.head,body:r.body});}
 saturate(){const known=new Map(this.facts);let joins=0;for(let round=0;round<this.limits.rounds;round++){const index=new Map();for(const f of known.values()){const k=f.atom[0]+'|'+f.atom.length;if(!index.has(k))index.set(k,[]);index.get(k).push(f);}const fresh=new Map();for(const r of this.rules){let envs=[{env:{},premises:[]}];for(const a of r.body){const next=[];for(const x of envs)for(const f of index.get(a[0]+'|'+a.length)||[]){if(++joins>this.limits.joins){this.truncated=true;return known;}const e=unify(a,f.atom,x.env);if(e)next.push({env:e,premises:[...x.premises,key(f.atom)]});}envs=next;if(!envs.length)break;}for(const x of envs){const atom=substitute(r.head,x.env),k=key(atom);if(!known.has(k)&&!fresh.has(k)){if(known.size+fresh.size>=this.limits.facts){this.truncated=true;return known;}fresh.set(k,{atom,source:r.id,premises:x.premises});}}}if(!fresh.size)return known;for(const [k,f] of fresh)known.set(k,f);}this.truncated=true;return known;}
 query(atom){if(!valid(atom))throw Error('Invalid query');this.truncated=false;const closure=this.saturate();const results=[];for(const f of closure.values()){const bindings=unify(atom,f.atom);if(bindings){const steps=[],seen=new Set();const visit=k=>{if(seen.has(k))return;seen.add(k);const n=closure.get(k);if(!n)return;n.premises.forEach(visit);steps.push(n.atom[0]+'('+n.atom.slice(1).join(', ')+') — '+n.source);};visit(key(f.atom));results.push({atom:f.atom,bindings,steps});if(results.length>=50)break;}}return {results,truncated:this.truncated};}
}
function parseAtom(s){const m=s.trim().match(/^([a-z][\w-]*)\(([^()]*)\)$/i);if(!m)throw Error('Use predicate(value, ?variable)');const a=[m[1].toLowerCase(),...m[2].split(',').map(x=>x.trim().toLowerCase())];if(!valid(a))throw Error('Invalid atom');return a;}
function parseRule(s){const parts=s.split(/\s*:-\s*/);if(parts.length!==2)throw Error('Use conclusion(...) :- premise(...) & premise(...)');return {id:s,head:parseAtom(parts[0]),body:parts[1].split(/\s*&\s*/).map(parseAtom)};}
const api={Datalog,parseAtom,parseRule,valid};root.ElizaDatalog=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
