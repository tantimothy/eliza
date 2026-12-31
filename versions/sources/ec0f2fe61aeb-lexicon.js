/* Deterministic WordNet dictionary, thesaurus, and lexical inference.
   Data: Open English WordNet 2025, CC BY 4.0 and Princeton WordNet notices.
   No vectors, models, embedding similarity, or runtime requests. */
(function(root){
'use strict';
if(typeof module!=='undefined'&&!root.ELIZA_WORDNET){require('./data/wordnet.js');require('./data/wikidata.js');require('./data/cmudict.js');}
// Resolve packs at use time, including in already-open historical namespaces.
const wordnet=()=>{if(!root.ELIZA_WORDNET)throw Error('WordNet must be loaded before lexical lookup');return root.ELIZA_WORDNET;};
const POS={n:'NOUN',v:'VERB',a:'ADJ',s:'ADJ',r:'ADV'},POSLABEL={n:'noun',v:'verb',a:'adjective',s:'adjective',r:'adverb'};
const normalize=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[_]+/g,' ').replace(/\s+/g,' ').replace(/^["“']|["”']$/g,'').replace(/[?!.,;:]+$/,'').trim();
const unique=a=>[...new Set(a)];
const has=(o,k)=>Object.hasOwn(o,k);
let indexedData,relIndex;function relationIndex(){const d=wordnet();if(indexedData!==d){indexedData=d;relIndex=Object.fromEntries(d.rels.map((k,i)=>[k,String(i)]));}return relIndex;}
const areaMap={'noun.feeling':'feeling','noun.act':'action','noun.animal':'animals','noun.artifact':'objects','noun.body':'body','noun.cognition':'cognition','noun.communication':'communication','noun.event':'event','noun.food':'food','noun.group':'group','noun.location':'place','noun.motive':'motivation','noun.object':'objects','noun.person':'people','noun.phenomenon':'nature','noun.plant':'nature','noun.possession':'money','noun.process':'process','noun.quantity':'quantity','noun.relation':'relationship','noun.shape':'shape','noun.state':'state','noun.substance':'material','noun.time':'time','verb.body':'action','verb.change':'change_verb','verb.cognition':'cognition','verb.communication':'communication_verb','verb.competition':'antagonism','verb.consumption':'action','verb.contact':'action','verb.creation':'action','verb.emotion':'feeling_verb','verb.motion':'movement_verb','verb.perception':'cognition','verb.possession':'possession_verb','verb.social':'social_verb','verb.stative':'action','verb.weather':'action'};
function variants(w){
 const res=[w];
 if(has(wordnet().forms,w))res.push(...wordnet().forms[w]);
 if(/ies$/.test(w))res.push(w.slice(0,-3)+'y');
 if(/(?:ches|shes|xes|zes|sses|oes)$/.test(w))res.push(w.slice(0,-2));
 if(/s$/.test(w))res.push(w.slice(0,-1));
 if(/ied$/.test(w))res.push(w.slice(0,-3)+'y');
 if(/ed$/.test(w)){const b=w.slice(0,-2);res.push(b,b+'e',w.slice(0,-1));if(/(.)\1$/.test(b))res.push(b.slice(0,-1));}
 if(/ing$/.test(w)){const b=w.slice(0,-3);res.push(b,b+'e');if(/(.)\1$/.test(b))res.push(b.slice(0,-1));}
 if(/er$|est$/.test(w)){const b=w.replace(/(?:er|est)$/,'');res.push(b,b+'e',b.replace(/i$/,'y'));if(/(.)\1$/.test(b))res.push(b.slice(0,-1));}
 return unique(res).filter(x=>has(wordnet().entries,x));
}
function lookup(raw,part=null){const w=normalize(raw),ws=variants(w),out=[];
 for(const lemma of ws)for(const idx of wordnet().entries[lemma]){const s=wordnet().synsets[idx];if(part&&POS[s[0]]!==part)continue;if(!out.some(x=>x.id===idx))out.push({id:idx,lemma,pos:POS[s[0]],part:POSLABEL[s[0]],category:wordnet().categories[s[1]],synonyms:s[2],definitions:s[3],links:s[4]});}
 return out;}
function parserEntries(raw){if(!root.ELIZA_WORDNET&&root.ElizaPackGrammarTraceOnly)return [];const w=normalize(raw),senses=lookup(w),seen=new Set(),out=[];
 for(const s of senses){if(!s.pos)continue;const g=areaMap[s.category]||'wordnet:'+s.category,form=w===s.lemma?'base':s.pos==='NOUN'?'plural':/ing$/.test(w)?'progressive':/ed$/.test(w)||has(wordnet().forms,w)?'past/participle':'present-3sg';
  const k=[s.lemma,s.pos,g,form].join('|');if(seen.has(k))continue;seen.add(k);out.push({lemma:s.lemma,pos:s.pos,group:g,form,source:'OEWN'});if(out.length>=24)break;}
 return out;}
function relation(sense,type){return (sense.links[relationIndex()[type]]||[]).map(id=>({id,s:wordnet().synsets[id]}));}
function gloss(raw){const senses=lookup(raw);if(!senses.length)return null;const chosen=senses.slice(0,5);return {text:'“'+raw+'” — '+chosen.map((s,i)=>'\n'+(i+1)+'. ('+s.part+') '+s.definitions.join('; ')+(s.synonyms.filter(x=>normalize(x)!==normalize(raw)).length?'\n   Synonyms: '+s.synonyms.filter(x=>normalize(x)!==normalize(raw)).slice(0,8).join(', '):'')).join('')+(senses.length>chosen.length?'\n'+(senses.length-chosen.length)+' additional senses in the offline dictionary.':''),proof:[{conclusion:'Dictionary lookup',steps:['Open English WordNet 2025',...chosen.map(s=>s.category+' · sense '+s.id)]}]};}
function thesaurus(raw,kind){const senses=lookup(raw);if(!senses.length)return null;let words=[];
 if(kind==='antonyms'){for(const lemma of variants(normalize(raw)))if(has(wordnet().antonyms,lemma))words.push(...wordnet().antonyms[lemma]);}
 else if(kind==='synonyms'){for(const s of senses.slice(0,5))words.push(...s.synonyms);}
 else{const key=kind==='broader'?'hypernym':'hyponym';for(const s of senses.slice(0,6))for(const r of relation(s,key))words.push(...r.s[2]);}
 words=unique(words.filter(w=>normalize(w)!==normalize(raw))).slice(0,32);
 if(!words.length)return{text:'No '+kind+' are recorded for that term in the local WordNet data.',proof:[]};
 return {text:kind[0].toUpperCase()+kind.slice(1)+' for “'+raw+'” (across dictionary senses): '+words.join(', ')+'.',proof:[{conclusion:kind,steps:['Open English WordNet 2025','Matched lexical '+kind+' relationships; words may have different senses.']}]};
}
function taxonomy(a,b,maxDepth=12){const starts=lookup(a,'NOUN'),target=new Set(lookup(b,'NOUN').map(s=>s.id));if(!starts.length||!target.size)return null;
 // Exact senses, never promote an ambiguous surface label to a universal class axiom.
 const queue=starts.map(s=>({id:s.id,path:[s.id],start:s.id})),visited=new Set();
 for(let i=0;i<queue.length&&i<20000;i++){const v=queue[i];if(visited.has(v.id))continue;visited.add(v.id);
  if(target.has(v.id)){const steps=v.path.map(n=>wordnet().synsets[n][2].slice(0,3).join(' / '));return {text:'Yes, in the relevant WordNet noun sense: '+a+' → '+b+'.'+(starts.length>1?' This is a sense-specific relationship; the word has other meanings.':''),proof:[{conclusion:a+' is a type of '+b,steps:['Open English WordNet 2025',...steps]}]};}
  if(v.path.length>maxDepth)continue;const s=wordnet().synsets[v.id];for(const k of ['hypernym','instance_hypernym'])for(const j of s[4][relationIndex()[k]]||[])if(!visited.has(j))queue.push({id:j,path:[...v.path,j],start:v.start});
 }return null;}
function geography(raw){const W=root.ELIZA_WIKIDATA;if(!W)return null;const t=normalize(raw),c=W.countries;let m,key,field,label;
 if((m=t.match(/^(?:what is|what's|name) (?:the )?capital (?:city )?of (.+)$/))){key=normalize(m[1]);field='capitals';label='Capital';}
 else if((m=t.match(/^(?:(?:what|which) continent is|where is) (.+?)(?: in| located)?$/))){key=normalize(m[1]);field='continents';label='Continent';}
 if(key){const aliases={'usa':'united states of america','us':'united states of america','uk':'united kingdom','south korea':'south korea','uae':'united arab emirates'};const country=c[key]||c[aliases[key]]|| (key==='united states of america'?c['united states']:null);if(!country||!country[field].length)return null;return {text:label+' for '+country.name+' in my Wikidata snapshot: '+country[field].join(', ')+'. (Data retrieved '+W.meta.retrieved+'; not live.)',proof:[{conclusion:label+' of '+country.name,steps:['Wikidata '+country.id,'CC0 snapshot '+W.meta.retrieved,...country[field]]}]};}
 if((m=t.match(/^(.+?) is (?:the )?capital of (?:which|what) country$/))||(m=t.match(/^which country has (.+?) as (?:its|the) capital$/))||(m=t.match(/^what country is (.+?) (?:the )?capital of$/))){const city=normalize(m[1]),matches=Object.values(c).filter(x=>x.capitals.some(v=>normalize(v)===city));if(matches.length)return{text:'In my offline Wikidata snapshot, '+m[1]+' is listed as a capital of '+matches.map(x=>x.name).join(', ')+'.',proof:[{conclusion:'Capital lookup',steps:matches.map(x=>'Wikidata '+x.id)}]};}
 return null;}
function element(raw){const W=root.ELIZA_WIKIDATA;if(!W?.elements)return null;const t=normalize(raw);let m;
 if((m=t.match(/^(?:what is|what's) (?:the )?(?:atomic number|chemical symbol|element symbol) (?:of|for) (.+)$/))){let key=m[1];const aliases={aluminum:'aluminium',cesium:'caesium',sulphur:'sulfur'};const e=W.elements[key]||W.elements[aliases[key]]||Object.values(W.elements).find(x=>x.symbol.toLowerCase()===key);if(e){const field=t.includes('atomic number')?'number':'symbol';return {text:e.name[0].toUpperCase()+e.name.slice(1)+' has '+(field==='number'?'atomic number ':'chemical symbol ')+e[field]+'.',proof:[{conclusion:'Element lookup',steps:['Wikidata '+e.id,'CC0 snapshot '+W.meta.retrieved]}]};}}
 if((m=t.match(/^(?:what|which) element (?:has atomic number|is atomic number|has symbol|has chemical symbol) (.+)$/))){const e=Object.values(W.elements).find(x=>String(x.number)===m[1]||x.symbol.toLowerCase()===m[1]);if(e)return{text:e.name[0].toUpperCase()+e.name.slice(1)+' ('+e.symbol+'), atomic number '+e.number+'.',proof:[{conclusion:'Element lookup',steps:['Wikidata '+e.id,'CC0 snapshot '+W.meta.retrieved]}]};}
 return null;}
function pronunciation(raw){
 const C=root.ELIZA_CMUDICT;if(!C)return null;const t=normalize(raw);let m,mode;
 if((m=t.match(/^(?:pronunciation of|how (?:do|should) (?:you|i) pronounce|pronounce) (.+)$/)))mode='pronunciation';
 else if((m=t.match(/^(?:rhymes? (?:with|for|of)|what rhymes with) (.+)$/)))mode='rhyme';
 else if((m=t.match(/^(?:how many syllables (?:are there )?in|syllables in) (.+)$/)))mode='syllables';
 else return null;
 const word=normalize(m[1]),p=C.words[word];if(!p)return {text:'No pronunciation is recorded for “'+word+'” in the local CMU dictionary.',proof:[]};
 const proof=[{conclusion:mode,steps:['CMU Pronouncing Dictionary',...p]}];
 const syllables=phones=>phones.split(' ').filter(v=>/[012]$/.test(v)).length;
 if(mode==='syllables')return{text:'“'+word+'”: '+unique(p.map(syllables)).join(' or ')+' syllables (US English pronunciation).',proof};
 if(mode==='pronunciation')return{text:'“'+word+'” in ARPAbet: '+p.join(' / ')+'. Stress: 0 = unstressed, 1 = primary, 2 = secondary.',proof};
 const ending=phones=>{const a=phones.split(' ');let i=a.findLastIndex(x=>/[12]$/.test(x));if(i<0)i=a.findLastIndex(x=>/0$/.test(x));return i<0?'':a.slice(i).map(x=>x.replace(/[012]/g,'')).join(' ');};
 const ends=new Set(p.map(ending).filter(Boolean)),matches=[];
 for(const [w,ps] of Object.entries(C.words)){if(w!==word&&ps.some(x=>ends.has(ending(x))))matches.push(w);if(matches.length===28)break;}
 return{text:matches.length?'Rhymes for “'+word+'” (US pronunciation): '+matches.join(', ')+'.':'No matching rhymes found.',proof};
}
function command(raw){const t=raw.trim().replace(/[?!]+$/,'').trim();let m;
 if((m=t.match(/^(?:define|dictionary:?|meaning of|what does)\s+(.+?)(?:\s+mean)?[.]?$/i)))return gloss(m[1]);
 if((m=t.match(/^(?:synonyms? (?:for|of)|thesaurus:?)\s+(.+)$/i)))return thesaurus(m[1],'synonyms');
 if((m=t.match(/^(?:antonyms? (?:for|of)|opposite(?:s)? of)\s+(.+)$/i)))return thesaurus(m[1],'antonyms');
 if((m=t.match(/^(?:broader terms? (?:for|of)|hypernyms? (?:for|of))\s+(.+)$/i)))return thesaurus(m[1],'broader');
 if((m=t.match(/^(?:narrower terms? (?:for|of)|hyponyms? (?:for|of)|types of)\s+(.+)$/i)))return thesaurus(m[1],'narrower');
 return pronunciation(t)||geography(t)||element(t);}
const api={get meta(){return root.ELIZA_WORDNET?.meta;},get geographyMeta(){return root.ELIZA_WIKIDATA?.meta;},get pronunciationMeta(){return root.ELIZA_CMUDICT?.meta;},lookup,parserEntries,gloss,thesaurus,taxonomy,geography,command,variants};root.ElizaLexicon=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
