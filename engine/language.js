/* Handwritten English lexicon and deterministic compositional parser.
   The lexicon is semantic, not an extracted or statistically trained model. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const groups=Object.fromEntries(Object.entries(R.grammar.wordGroups).map(([k,v])=>[k,v.join(" ")]));
const tagging=R.grammar.tagging, connectors=R.grammar.clauseConnectors;
const adjectiveGroups=new Set(R["grammar"]["adjectiveGroups"]);
const verbGroups=new Set(R["grammar"]["verbGroups"]);
const emotionGroups=new Set(R["emotions"]["emotionGroups"]);
const domainGroups=new Set(R["grammar"]["domainGroups"]);
const adverbGroups=new Set(R["grammar"]["adverbGroups"]);
const irregular=R["morphology"]["irregular"];
const irregularPlural=R["morphology"]["irregularPlural"];
const lex=Object.create(null);
function insert(word,lemma,pos,group,form='base'){if(!word)return;const entry=lex[word]||(lex[word]=[]);if(!entry.some(e=>e.lemma===lemma&&e.pos===pos&&e.group===group&&e.form===form))entry.push({lemma,pos,group,form});}
function third(w){return /[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/(s|x|z|ch|sh|o)$/.test(w)?w+'es':w+'s'}
function inflect(w){return [third(w),w.endsWith('e')?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed',w.endsWith('ie')?w.slice(0,-2)+'ying':w.endsWith('e')&&!w.endsWith('ee')?w.slice(0,-1)+'ing':w+'ing']}
for(const [group,words] of Object.entries(groups)){const pos=adjectiveGroups.has(group)?'ADJ':verbGroups.has(group)?'VERB':domainGroups.has(group)?'NOUN':adverbGroups.has(group)?'ADV':({pronoun:'PRON',determiner:'DET',auxiliary:'AUX',conjunction:'CONJ',preposition:'PREP',question:'WH',interjection:'INTJ',number:'NUM'}[group]||'NOUN');for(const w of words.split(/\s+/)){insert(w,w,pos,group);if(pos==='VERB'){const forms=irregular[w]||inflect(w);forms.forEach((f,i)=>insert(f,w,pos,group,i===0?'present-3sg':f.endsWith('ing')?'progressive':'past/participle'));}if(pos==='NOUN'&&!/s$/.test(w)){insert(third(w),w,pos,group,'plural');}}}
for(const [lemma,forms] of Object.entries(irregular)){insert(lemma,lemma,'VERB','action');for(const f of forms)insert(f,lemma,'VERB','action',f.endsWith('ing')?'progressive':f===forms[0]?'present-3sg':'past/participle')}
for(const [w,lemma] of Object.entries(irregularPlural))insert(w,lemma,'NOUN','objects','plural');
const contractions=R["morphology"]["contractions"];
function tokenize(input){const raw=input.replace(/[’‘]/g,"'").match(/[\p{L}]+(?:[-'][\p{L}]+)*|\d+(?:\.\d+)?|[^\s]/gu)||[];const out=[];for(const orig of raw){const w=orig.toLowerCase();if(contractions[w])for(const x of contractions[w].split(' '))out.push({word:x,original:x,expandedFrom:orig});else out.push({word:w,original:orig});}return out;}
function choose(token,prev,next,index){const w=token.word;if(!/[\p{L}\d]/u.test(w))return {lemma:w,pos:'PUNCT',group:'punctuation'};if(/^\d/.test(w))return{lemma:w,pos:'NUM',group:'number'};if(w==='not'||w==='never')return{lemma:w,pos:'ADV',group:'negation'};const external=root.ElizaLexicon;const options=lex[w]||external?.parserEntries(w)||[];if(options.length){let scores=options.map(o=>{let s=tagging.baseScore;if(index===0&&o.pos==='WH')s+=tagging.initialQuestion;if(o.pos==='AUX')s+=tagging.auxiliary;if(o.pos==='VERB'&&tagging.verbAfter.words.includes(prev?.word))s+=tagging.verbAfter.score;if(o.pos==='NOUN'&&tagging.nounAfter.words.includes(prev?.word))s+=tagging.nounAfter.score;if(o.pos==='ADJ'&&tagging.adjectiveAfter.words.includes(prev?.word))s+=tagging.adjectiveAfter.score;if(o.pos==='VERB'&&/ing$/.test(w)&&tagging.progressiveAfter.words.includes(prev?.word))s+=tagging.progressiveAfter.score;if(o.pos==='NOUN'&&next&&tagging.nounBefore.words.includes(next.word))s+=tagging.nounBefore.score;if(o.pos==='VERB'&&o.group!=='action')s+=tagging.specificVerbBonus;return [s,o]});scores.sort((a,b)=>b[0]-a[0]);return scores[0][1];}
if(/n't$/.test(w))return{lemma:w,pos:'ADV',group:'negation'};if(/ly$/.test(w))return{lemma:w,pos:'ADV',group:'unknown'};if(/ing$/.test(w))return{lemma:w.slice(0,-3),pos:'VERB',group:'unknown',form:'progressive'};if(/ed$/.test(w))return{lemma:w.slice(0,-2),pos:'VERB',group:'unknown',form:'past/participle'};if(/^(?:un|in)[a-z]+able$|(?:ful|less|ous|ive|able|ible|ish|al)$/.test(w))return{lemma:w,pos:'ADJ',group:'unknown'};if(/^[A-Z][a-z]/.test(token.original))return{lemma:w,pos:'PROPN',group:'unknown'};return{lemma:w,pos:'UNKNOWN',group:'unknown'};}
function tag(input){const ts=tokenize(input);const tagged=ts.map((t,i)=>({...t,...choose(t,ts[i-1],ts[i+1],i)}));const meaningful=tagged.filter(t=>t.pos!=='PUNCT');const start=meaningful[0]?.pos==='WH'?meaningful[1]:meaningful[0];const end=meaningful.at(-1);if(start&&end&&['am','is','are','was','were'].includes(start.word)&&end.pos==='VERB'&&end.form==='past/participle'){const adjective=(lex[end.word]||[]).find(e=>e.pos==='ADJ');if(adjective)Object.assign(end,adjective);}return tagged;}
function phrase(ts){return ts.map(t=>t.original).join(' ').replace(/\s+([,.!?;:])/g,'$1').trim();}
function splitClauses(tokens){let out=[],current=[],connector=null;for(let i=0;i<tokens.length;i++){const t=tokens[i];const rest=tokens.slice(i+1);if(i===0&&connectors.subordinate.includes(t.word)){connector=t.word;continue;}const boundary=(t.word===','&&connectors.subordinate.includes(connector)&&rest.some(x=>['VERB','AUX'].includes(x.pos)))||['.','?','!',';'].includes(t.word)||(connectors.boundary.includes(t.word)&&current.length>1&&rest.some(x=>['VERB','AUX'].includes(x.pos))&& (t.word!=='and'&&t.word!=='or'||rest.slice(0,4).some(x=>['PRON','NOUN','PROPN','DET'].includes(x.pos))));if(boundary){if(current.length)out.push({tokens:current,connector});current=[];connector=t.pos==='PUNCT'?null:t.word;}else if(!['.', '?','!',';',','].includes(t.word))current.push(t);}if(current.length)out.push({tokens:current,connector});return out;}
function frame(clause){let ts=clause.tokens;const wh=ts[0]?.pos==='WH'?ts[0].word:null;const question=!!wh||ts[0]?.pos==='AUX';let vi=ts.findIndex((t,i)=>t.pos==='VERB'&&i>0);let ai=ts.findIndex(t=>t.pos==='AUX');let copular=ai>=0&&['am','is','are','was','were','be','been'].includes(ts[ai].word);
 if(vi<0&&ai>=0)vi=ai;let subject=[],predicate=[],obj=[],adjuncts=[],aux=[];
 if(vi>=0){let start=wh?1:0;let subjectEnd=ai>=start&&ai<vi?ai:vi;if(question&&ai===start){let end=vi>ai?vi:-1;
 if(end<0){let seenHead=false;for(let i=ai+1;i<ts.length;i++){const t=ts[i];if(seenHead&&(['DET','ADJ','PREP','VERB','ADV'].includes(t.pos)||(['NOUN','PROPN'].includes(t.pos)&&ts[i-1]?.pos!=='ADJ'))){end=i;break;}if(['NOUN','PROPN','PRON','UNKNOWN'].includes(t.pos))seenHead=true;}}
 if(end<0)end=ts.length;subject=ts.slice(ai+1,end).filter(t=>t.group!=='negation');}else subject=ts.slice(start,subjectEnd).filter(t=>!(t.pos==='ADV'&&['frequency','intensity','negation'].includes(t.group)));
 aux=ts.slice(0,vi).filter(t=>t.pos==='AUX').map(t=>t.word);
 let end=vi+1;while(ts[end]&&['ADV','AUX'].includes(ts[end].pos)&&ts[end].group!=='temporal')end++;
 predicate=ts.slice(vi,end);let after=ts.slice(end);if(question&&ai===vi&&subject.length)after=after.slice(subject.length);const prep=after.findIndex((t,i)=>t.pos==='PREP'&&i>0);if(prep>=0){obj=after.slice(0,prep);adjuncts=after.slice(prep);}else obj=after;
 }
 const v=ts[vi];let tense=ts.some(t=>['will','shall'].includes(t.word))?'future':ts.some(t=>['was','were','had','did'].includes(t.word))||v?.form==='past/participle'?'past':'present';
 const aspect=ts.some(t=>['have','has','had'].includes(t.word))&&vi>ai?(v?.form==='progressive'?'perfect progressive':'perfect'):ts.some(t=>['am','is','are','was','were','be','been'].includes(t.word))&&v?.form==='progressive'?'progressive':'simple';
 const modal=ts.find(t=>['can','could','may','might','must','should','would','will'].includes(t.word))?.word||null;
 const negated=ts.some(t=>t.group==='negation'||['no','neither','without'].includes(t.word));
 const affect=ts.filter(t=>emotionGroups.has(t.group)&&t.pos==='ADJ').map(t=>({word:t.word,category:t.group,negated:negated&&!ts.some(x=>x.word==='but')}));
 return {connector:clause.connector,text:phrase(ts),subject:phrase(subject),verb:v?.pos==='AUX'?(['am','is','are','was','were','be','been','being'].includes(v.word)?'be':['have','has','had'].includes(v.word)?'have':['do','does','did'].includes(v.word)?'do':v.lemma):v?.lemma||null,predicate:phrase(predicate),object:phrase(obj),adjunct:phrase(adjuncts),tense,aspect,modal,negated,question,wh,auxiliary:aux,affect,domains:[...new Set(ts.filter(t=>domainGroups.has(t.group)).map(t=>t.group))],features:[...new Set(ts.map(t=>t.group).filter(g=>verbGroups.has(g)))]};}
function analyze(text){const tokens=tag(text);const frames=splitClauses(tokens).map(frame);let structure=frames.length>1?'complex / compound':frames[0]?.question?'interrogative':'simple';return {tokens,frames,structure,domains:[...new Set(frames.flatMap(f=>f.domains))],emotions:frames.flatMap(f=>f.affect),recognized:tokens.filter(t=>t.pos!=='PUNCT'&&t.pos!=='UNKNOWN'&&t.group!=='unknown').length,unknown:[...new Set(tokens.filter(t=>t.pos==='UNKNOWN').map(t=>t.word))]};}
function singular(s){const w=s.toLowerCase().trim();const p=w.split(/\s+/);const last=p.at(-1);const match=(lex[last]||[]).find(e=>e.pos==='NOUN'&&e.form==='plural');if(match)p[p.length-1]=match.lemma;else if(irregularPlural[last])p[p.length-1]=irregularPlural[last];else if(/[^aeiou]ies$/.test(last))p[p.length-1]=last.slice(0,-3)+'y';else if(/(?:ches|shes|xes|zes|sses)$/.test(last))p[p.length-1]=last.slice(0,-2);else if(/[^s]s$/.test(last)&&!/(?:us|is|ous)$/.test(last))p[p.length-1]=last.slice(0,-1);return p.join(' ');}
const stats={lemmas:new Set(Object.values(lex).flat().map(x=>x.lemma)).size,forms:Object.keys(lex).length,groups:Object.keys(groups).length};
// Pure preflight: exactly the tokens that would enter the external parser.
function needsWordNet(text){return tokenize(text).some(({word:w})=>/[\p{L}\d]/u.test(w)&&!/^\d/.test(w)&&w!=='not'&&w!=='never'&&!lex[w]);}
const api={lex,groups,tag,analyze,singular,stats,needsWordNet};root.ElizaLanguage=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
