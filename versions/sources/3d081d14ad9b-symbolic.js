/* Symbolic ELIZA: explicit lexicon, grammar, dialogue policy and evidence-based memory.
   No learned models, remote services or probabilistic classifiers. */
(function(root){
'use strict';
const legacy=typeof module!=='undefined'?require('./engine.js').Eliza:root.Eliza;
const clean=s=>s.trim().replace(/[.!?;]+$/,'').trim();
const norm=s=>s.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const lower=s=>s.toLowerCase();
const quoted=s=>'“'+clean(s).slice(0,180)+'”';
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const unique=a=>[...new Set(a)];
const emotions={
sad:'sadness',unhappy:'sadness',down:'sadness',miserable:'sadness',heartbroken:'sadness',upset:'distress',overwhelmed:'stress',stressed:'stress',tense:'stress',anxious:'worry',worried:'worry',nervous:'worry',uneasy:'worry',afraid:'fear',scared:'fear',terrified:'fear',angry:'anger',furious:'anger',annoyed:'anger',irritated:'anger',frustrated:'frustration',resentful:'anger',lonely:'loneliness',isolated:'loneliness',embarrassed:'shame',ashamed:'shame',guilty:'guilt',disappointed:'disappointment',discouraged:'disappointment',hurt:'hurt',happy:'joy',delighted:'joy',glad:'joy',excited:'excitement',proud:'pride',relieved:'relief',grateful:'gratitude',hopeful:'hope',content:'contentment',confused:'uncertainty',uncertain:'uncertainty',unsure:'uncertainty',tired:'fatigue',exhausted:'fatigue',drained:'fatigue',bored:'boredom',jealous:'jealousy',envious:'jealousy',homesick:'longing',calm:'calm',peaceful:'calm'
};
const themes={
work:/\b(work|job|boss|manager|colleagues?|coworkers?|office|career|promotion|deadline|salary|project|client|interview|business)\b/i,
family:/\b(mother|father|mum|mom|dad|parents?|sister|brother|children|child|son|daughter|family|grandma|grandpa|grandmother|grandfather)\b/i,
relationships:/\b(friend|friends|partner|husband|wife|boyfriend|girlfriend|marriage|relationship|breakup|divorce|dating)\b/i,
school:/\b(school|teacher|classmates?|exam|university|college|studies|homework|grades|student|assignment)\b/i,
health:/\b(health|illness|sick|hospital|doctor|pain|sleep|medicine|medication|diagnosis)\b/i,
money:/\b(money|debt|rent|bills|savings|pay|financial|budget|cost)\b/i,
identity:/\b(identity|confidence|self-esteem|worth|purpose|meaning|values|myself)\b/i,
change:/\b(change|moving|move|new|future|decision|choice|transition|retire|quit)\b/i,
leisure:/\b(hobby|hobbies|music|movie|film|game|games|sports|reading|art|drawing|travel|holiday|vacation)\b/i
};
const roles={mother:'female',mum:'female',mom:'female',father:'male',dad:'male',brother:'male',sister:'female',son:'male',daughter:'female',wife:'female',husband:'male',boyfriend:'male',girlfriend:'female',boss:'unknown',manager:'unknown',teacher:'unknown',friend:'unknown',partner:'unknown',colleague:'unknown',coworker:'unknown',child:'unknown',doctor:'unknown',grandmother:'female',grandfather:'male',grandma:'female',grandpa:'male'};
const aliases={mum:'mother',mom:'mother',dad:'father',grandma:'grandmother',grandpa:'grandfather',coworker:'colleague',manager:'boss'};
const rolePattern=Object.keys(roles).join('|');
const verbs='criticiz(?:es|ed|ing|e)|criticis(?:es|ed|ing|e)|yell(?:s|ed|ing)?|shout(?:s|ed|ing)?|ignore(?:s|d)?|ignoring|blam(?:es|ed|ing|e)|control(?:s|led|ling)?|pressure(?:s|d)?|pressuring|interrupt(?:s|ed|ing)?|dismiss(?:es|ed|ing)?|support(?:s|ed|ing)?|help(?:s|ed|ing)?|prais(?:es|ed|ing|e)|encourag(?:es|ed|ing|e)|trust(?:s|ed|ing)?|hurt(?:s|ing)?|said|says?|told|tell(?:s)?|ask(?:s|ed|ing)?|remind(?:s|ed|ing)?|complain(?:s|ed|ing)?|argu(?:es|ed|ing|e)|fight(?:s|ing)?|fought|left|leaves?|visit(?:s|ed|ing)?|work(?:s|ed|ing)?|like(?:s|d)?|love(?:s|d)?|hate(?:s|d)?|want(?:s|ed)?|need(?:s|ed)?|think(?:s)?|thought|feel(?:s|ing)?|felt|believe(?:s|d)?|know(?:s)?|knew|is|was|are|were|has|have|had|can|cannot|could|will|would|should|did|do|does';
function reflect(s){
 const map={"i am":"you are","i was":"you were","i have":"you have","i had":"you had","i do":"you do","i did":"you did","i can":"you can","i will":"you will","i don't":"you don't","i didn't":"you didn't","i can't":"you can't","i'm":"you're","i've":"you've","i'll":"you'll","i'd":"you'd","you are":"I am","you were":"I was","you're":"I'm","you've":"I've","my":"your","mine":"yours","me":"you","myself":"yourself","your":"my","yours":"mine","yourself":"myself","i":"you","you":"I"};
 return clean(s).replace(new RegExp('\\b('+Object.keys(map).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi'),v=>map[lower(v)]).replace(/^You\b/,'you');
}
function parse(text,focus,people,glossary){
 const clauses=norm(text).split(/(?<=[.!?;])\s+|\s+(?:but|although|however)\s+/i).filter(Boolean);
 const entities=[],frames=[],affects=[],topics=[],uncertain=[];
 let active=focus||null;
 for(const raw of clauses){
  const t=clean(raw),l=lower(t);
  const refs=[...t.matchAll(new RegExp('\\bmy\\s+('+rolePattern+')\\b(?:\\s+(?:named|called)\\s+([A-Z][a-z]+))?','gi'))];
  for(const m of refs){const role=aliases[lower(m[1])]||lower(m[1]);const id='role:'+role;entities.push({id,label:'your '+role,gender:roles[lower(m[1])],name:m[2]||null,role});}
  let subject=null, verb=null, object=null, resolution=null;
  let m=t.match(new RegExp('^(my\\s+(?:'+rolePattern+')(?:\\s+\\w+)?|I|he|she|they|it|that|we|[A-Z][a-z]+)\\s+(?:(?:always|never|often|just|really|usually|still|keeps?|kept|constantly|sometimes)\\s+)*('+verbs+')\\b\\s*(.*)$','i'));
  if(m){subject=m[1];verb=lower(m[2]);object=m[3];}
  const named=refs.find(r=>subject&&lower(subject).startsWith(lower(r[0])));
  if(named){const role=aliases[lower(named[1])]||lower(named[1]);subject='role:'+role;}
  else if(subject&&/^(he|she|they)$/i.test(subject)){
   const pron=lower(subject),wanted=pron==='he'?'male':pron==='she'?'female':null;
   const pool=Object.values(people);
   const recent=active&&people[active];
   const compatible=e=>!wanted||e.gender===wanted||e.gender==='unknown';
   if(recent&&compatible(recent)){resolution={pronoun:pron,entity:recent.id,label:recent.label,confidence:recent.gender==='unknown'?'contextual':'compatible'};subject=recent.id;}
   else{const options=pool.filter(compatible); if(options.length===1){resolution={pronoun:pron,entity:options[0].id,label:options[0].label,confidence:'tentative'};subject=options[0].id;}else uncertain.push(pron);}
  }else if(subject&&Object.values(people).some(e=>e.name&&lower(e.name)===lower(subject))){const person=Object.values(people).find(e=>e.name&&lower(e.name)===lower(subject));subject=person.id;resolution={pronoun:null,entity:person.id,label:person.label,confidence:'named match'};}
  else if(subject&&/^(it|that)$/i.test(subject)){resolution={pronoun:lower(subject),entity:focus||null,label:'the previous topic',confidence:'topic reference'};}
  if(subject==='I'||lower(subject||'')==='i')subject='you';
  const explicit=l.match(/\bi\s+(?:am\s+feeling|have been feeling|feel|felt|am|was|'m|'ve been)\s+(?:(?:very|really|so|quite|a bit|pretty|extremely|rather|more|less)\s+)*(not\s+)?([a-z-]+)/);
  if(explicit&&emotions[explicit[2]]&&!explicit[1])affects.push({word:explicit[2],category:emotions[explicit[2]],clause:t});
  else if(explicit&&explicit[1]&&emotions[explicit[2]])affects.push({word:explicit[2],category:emotions[explicit[2]],negated:true,clause:t});
  for(const [theme,re] of Object.entries(themes))if(re.test(l))topics.push(theme);
  for(const [word,definition] of Object.entries(glossary)){if(l.includes(word)&&definition.length)topics.push('taught: '+word);}
  const negated=/\b(?:not|never|can't|cannot|don't|doesn't|didn't|won't|isn't|aren't|wasn't|weren't|no longer)\b/i.test(t);
  frames.push({text:t,subject,verb,object:object||null,negated,resolution});
  if(subject&&subject.startsWith('role:'))active=subject;else if(refs.length===1)active=entities[entities.length-1].id;
 }
 for(const e of entities)if(e.role&&['boss','colleague','doctor','teacher'].includes(e.role))topics.push(({boss:'work',colleague:'work',doctor:'health',teacher:'school'})[e.role]);
 return {text,clauses,entities,frames,affects,topics:unique(topics),uncertain,focus:active,question:/\?$/.test(text)||/^(?:what|who|where|when|why|how|can|could|do|does|did|is|are|will|would|should)\b/i.test(text),negated:frames.some(f=>f.negated)};
}
function factFrom(t){
 let m;
 if((m=t.match(/^my name is\s+(.+)$/i)))return {key:'name',value:clean(m[1]),label:'Your name',kind:'profile'};
 if((m=t.match(/^i (?:live|reside) in\s+(.+)$/i)))return {key:'location',value:clean(m[1]),label:'Where you live',kind:'profile'};
 if((m=t.match(/^i (?:work as|am employed as)\s+(.+)$/i)))return {key:'occupation',value:clean(m[1]),label:'Your occupation',kind:'profile'};
 if((m=t.match(/^my (?:favourite|favorite)\s+(.+?)\s+is\s+(.+)$/i)))return {key:'favorite:'+lower(m[1]),value:clean(m[2]),label:'Your favorite '+m[1],kind:'preference'};
 if((m=t.match(/^i (like|love|enjoy|dislike|hate|don't like|do not like)\s+(.+)$/i)))return {key:'preference:'+lower(clean(m[2])),value:/^(like|love|enjoy)$/i.test(m[1])?'like':'dislike',label:clean(m[2]),kind:'preference'};
 if((m=t.match(new RegExp('^[Mm]y ('+rolePattern+') (?:is named|is called|is) ([A-Z][a-z]+(?: [A-Z][a-z]+)?)$')))){const role=aliases[lower(m[1])]||lower(m[1]);return {key:'person:'+role,value:m[2],label:'Your '+role+"'s name",kind:'person'};}
 return null;
}
const emotionPrompts={
sadness:['What feels hardest about that?','When does that sadness seem strongest?','What would you most like to be different?'],
joy:['What has been making you feel that way?','What part of that brings you the most joy?','Is there something about this moment you want to hold onto?'],
worry:['What is the main thing you are worried might happen?','What feels most uncertain about it?','Is there a particular situation that brings that feeling up?'],
anger:['What happened that brought up that anger?','What would you like the other person to understand?','What feels unfair about the situation?'],
frustration:['What has been getting in your way?','What have you already tried?','Which part is the most frustrating?'],
stress:['What is putting the most pressure on you right now?','Are there particular moments when that pressure increases?','What seems to be taking up most of your energy?'],
loneliness:['When do you notice that feeling most?','What kinds of connection do you miss?','What would feeling more connected look like?'],
fear:['What are you most afraid might happen?','When did you first notice that fear?','What feels uncertain or difficult about it?'],
pride:['What did you do that you feel proud of?','What did it take to get there?'],
relief:['What has changed to make you feel relieved?','How is the situation different now?'],
excitement:['What are you most looking forward to?','What makes this particularly exciting for you?'],
uncertainty:['Which part feels unclear?','What are the possibilities you are considering?'],
fatigue:['What has been taking up your energy lately?','When do you tend to notice that most?'],
disappointment:['What had you hoped would happen instead?','What was most disappointing about it?'],
guilt:['What do you think you wish you had done differently?','What are you holding yourself responsible for?'],
shame:['What makes that difficult to talk about?','What would you say to someone else in the same situation?'],
hope:['What are you hoping will change?','What makes that possibility important to you?']
};
const themePrompts={
work:['What has been happening at work lately?','Which part of your work matters most to you right now?','What would you like to change about your work situation?'],
family:['What would you like me to understand about your family?','How does that affect the way you relate to your family?'],
relationships:['What do you value most in that relationship?','What would you like to be different between you?'],
school:['What aspect of school is on your mind?','What would help you make sense of the situation?'],
health:['What part of that is most on your mind?','Is this something you have been able to discuss with a qualified professional?'],
money:['What is the main concern about money?','What would feeling more secure look like?'],
identity:['What does that say about how you see yourself?','What do you value about yourself?'],
change:['What feels most uncertain about this change?','What would you like the next chapter to look like?'],
leisure:['What do you enjoy about that?','How did you become interested in it?']
};
const risk=/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\b/i;
const harmReply="I'm a rule-based program and cannot provide crisis support. If you or someone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or qualified professional for real support.";
class SymbolicEliza{
 constructor(mode='reflection',memory={}){this.mode=mode;this.legacy=new legacy('classic');this.turn=0;this.people=Object.fromEntries(Object.entries(memory.people||{}).filter(([k,v])=>k.startsWith('role:')&&v&&typeof v.label==='string'));this.facts=Array.isArray(memory.facts)?memory.facts.filter(f=>f&&typeof f.key==='string'&&typeof f.value==='string'):[];this.glossary=Object.fromEntries(Object.entries(memory.glossary||{}).filter(([k,v])=>typeof v==='string'));this.events=Array.isArray(memory.events)?memory.events.filter(e=>e&&typeof e.text==='string').slice(-40):[];this.topics=Array.isArray(memory.topics)?memory.topics.filter(t=>typeof t==='string').slice(-25):[];this.links=Array.isArray(memory.links)?memory.links.filter(l=>l&&typeof l.from==='string'&&typeof l.to==='string'&&typeof l.kind==='string').slice(-30):[];this.focus=null;this.lastTopic=null;this.lastEmotion=null;this.lastQuestion=null;this.lastFrame=null;this.recent=[];this.trace=null;this.pending=null;this.lastInput='';}
 snapshot(){return {people:this.people,facts:this.facts,glossary:this.glossary,events:this.events,topics:this.topics,links:this.links};}
 deleteMemory(){this.people={};this.facts=[];this.glossary={};this.events=[];this.topics=[];this.links=[];this.focus=null;this.lastTopic=null;this.lastEmotion=null;this.lastQuestion=null;this.lastFrame=null;this.pending=null;this.trace=null;this.recent=[];this.lastInput='';this.legacy=new legacy('classic');}
 forget(kind,id){if(kind==='fact')this.facts=this.facts.filter(f=>f.key!==id);if(kind==='person'){delete this.people[id];this.links=this.links.filter(l=>l.from!==id&&l.to!==id);if(this.focus===id)this.focus=null;}if(kind==='event')this.events=this.events.filter(e=>e.id!==id);if(kind==='word')delete this.glossary[id];if(kind==='link')this.links=this.links.filter(l=>l.id!==id);if(kind==='topic'){this.topics=this.topics.filter(t=>t!==id);if(this.lastTopic===id)this.lastTopic=null;}}
 reply(raw){
  const t=norm(raw);this.turn++;const turn=this.turn;
  let analysis={text:t,frames:[],entities:[],affects:[],topics:[],question:false,negated:false};
  const candidates=[];
  const add=(rule,score,answers,why,next=null)=>{for(const a of (Array.isArray(answers)?answers:[answers]))if(a)candidates.push({rule,score:score-(this.recent.includes(a)?40:0),text:a,why,next});};
  const finish=(rule,text,why)=>{this.lastInput=t;this.trace={turn,rule,why,analysis,candidates:[],response:text};this.recent.push(text);this.recent=this.recent.slice(-12);return text;};
  if(risk.test(t))return finish('safety',harmReply,'Explicit high-risk phrase: use a fixed safety response instead of conversation rules.');
  if(this.mode==='classic'){const response=this.legacy.reply(t);return finish('classic-pattern',response,'Classic mode uses the original local pattern and phrase-reflection engine.');}
  if(/^(?:bye|goodbye|see you|quit|exit)[.! ]*$/i.test(t))return finish('farewell','Goodbye. You can start a fresh conversation whenever you like.','Farewell pattern.');
  if(/^(?:how (?:do|does) you work|are you (?:a robot|real|human|an? ai)|who are you|what are you|what is eliza|are you conscious|do you have feelings)\b/i.test(t))return finish('identity',"I'm a symbolic chatbot. I use handwritten grammar rules, a small lexicon, structured memory and ranked response rules. I have no consciousness or genuine understanding, and I don't use an LLM. What interests you about that?",'Question about the program itself.');
  const factQuestion=t.match(/^(?:what is|what's|where do i|what do i)\s+(?:my\s+)?(name|live|occupation|job|favourite .+?|favorite .+?)\??$/i);
  if(factQuestion){const k=lower(factQuestion[1]);const key=k==='name'?'name':k==='live'?'location':k==='occupation'||k==='job'?'occupation':'favorite:'+k.replace(/^favou?rite\s+/,'');const known=this.facts.find(f=>f.key===key);return finish('fact-query',known?'You told me '+quoted(known.value)+'. Is that still correct?':'You have not told me that yet. You can tell me if you want me to remember it.','Lookup of explicitly stored fact.');}
  if(/^(?:what do you remember|what do you know about me|show (?:me )?(?:your |my )?memory)\b/i.test(t)){
   const summary=[...this.facts.map(f=>f.kind==='preference'?f.value+' '+f.label:f.label+': '+f.value),...Object.values(this.people).map(p=>p.label+(p.name?' ('+p.name+')':'')),...this.events.slice(-3).map(e=>quoted(e.text)),...Object.keys(this.glossary).map(w=>'taught term: '+w)];
   return finish('recall',summary.length?'You have mentioned: '+summary.join('; ')+'. You can inspect or remove these from the Memory panel.':'You have not shared any structured facts or events yet.','Explicit memory query.');
  }
  let teach=t.match(/^teach\s+(?:me\s+)?["“]?([\w -]{1,40}?)["”]?\s+(?:means|=)\s+(.+?)[.!]?$/i);
  if(!teach)teach=t.match(/^remember that\s+["“]?([\w -]{1,40}?)["”]?\s+means\s+(.+?)[.!]?$/i);
  if(teach){let word=lower(clean(teach[1])),def=clean(teach[2]).slice(0,200);if(['__proto__','constructor','prototype'].includes(word))return finish('teach-invalid','Please choose a different term.','Reserved term.');this.glossary[word]=def;return finish('teach','I will use '+quoted(word)+' to mean '+quoted(def)+' in our conversations.','Explicit user-provided vocabulary definition.');}
  const lookup=t.match(/^what (?:does|is) ["“]?([\w -]{1,40}?)["”]?(?: mean)?[?!.]*$/i);
  if(lookup&&Object.hasOwn(this.glossary,lower(clean(lookup[1]))))return finish('definition',quoted(lookup[1])+' means '+quoted(this.glossary[lower(clean(lookup[1]))])+', according to the definition you taught me.','Exact match to user-taught definition.');
  if(/^(?:yes|yeah|that's right|correct|right|exactly)[.! ]*$/i.test(t)&&this.pending){const p=this.pending;this.facts=this.facts.filter(f=>f.key!==p.key);this.facts.push(p);this.pending=null;return finish('confirmed-fact','Understood. I have updated that detail.','User confirmed the replacement fact.');}
  if(/^(?:no|nope|not really)[.! ]*$/i.test(t)&&this.pending){this.pending=null;return finish('rejected-fact','All right. I will leave the earlier detail unchanged.','User rejected the proposed change.');}
  this.pending=null;
  analysis=parse(t,this.focus,this.people,this.glossary);
  const prevFocus=this.focus,prevTheme=this.lastTopic,prevEmotion=this.lastEmotion,prevQuestion=this.lastQuestion;
  const roleLabel=id=>this.people[id]?.label||analysis.entities.find(p=>p.id===id)?.label||'that person';
  for(const p of analysis.entities){this.people[p.id]={...this.people[p.id],...p,name:p.name||this.people[p.id]?.name||null};}
  if(analysis.focus)this.focus=analysis.focus;
  for(const topic of analysis.topics){this.topics=this.topics.filter(x=>x!==topic);this.topics.push(topic);}this.topics=this.topics.slice(-25);
  if(analysis.topics.length)this.lastTopic=analysis.topics[0];
  const f=analysis.frames.find(x=>x.subject&&x.verb)||analysis.frames[0];
  const emotion=analysis.affects.find(e=>!e.negated);if(emotion)this.lastEmotion=emotion.category;
  const factual=analysis.question?null:factFrom(clean(t));
  if(factual){
    const old=this.facts.find(x=>x.key===factual.key);
    if(old&&lower(old.value)!==lower(factual.value)){this.pending=factual;add('contradiction',200,'Earlier you mentioned '+quoted(old.kind==='preference'?old.value+' '+old.label:old.value)+'. Now you said '+quoted(factual.kind==='preference'?factual.value+' '+factual.label:factual.value)+'. Has that changed?','Same memory key, different stated value; ask rather than assume.','confirm');}
    else if(!old){this.facts.push({...factual,source:t});this.facts=this.facts.slice(-80);if(factual.kind==='person'){const id='role:'+factual.key.slice(7);if(this.people[id])this.people[id].name=factual.value;}add('new-fact',85,factual.kind==='preference'?'What is it about '+reflect(factual.label)+' that you '+factual.value+'?':factual.key==='name'?'Hello, '+factual.value+'. What would you like to talk about?':'Thanks for telling me. What would you like to explore about that?','Explicit factual construction saved as a user statement.','detail');}
  }
  if(!analysis.question&&t.length>12&&f?.verb&&this.events.at(-1)?.text!==t){this.events.push({id:Date.now()+'-'+turn,text:t.slice(0,350),subject:f.subject,verb:f.verb,object:f.object,topic:this.lastTopic||null});this.events=this.events.slice(-40);}
  if(analysis.uncertain.length)add('clarification',110,'When you say '+quoted(analysis.uncertain[0])+', who do you mean?','No uniquely compatible person for this pronoun.','clarification');
  if(f?.resolution?.confidence==='tentative')add('tentative-reference',105,'Do you mean '+f.resolution.label+'?','Only one compatible entity, but it was not the active focus.','clarification');
  if(/^\s*(?:hi|hello|hey|good morning|good evening)[.! ]*$/i.test(t))add('greeting',100,["Hello. What's on your mind?","Hello again. What shall we talk about?"],'Greeting pattern.');
  if(/^(?:thanks|thank you|cheers)[!. ]*$/i.test(t))add('courtesy',100,["You're welcome. What else would you like to explore?","Of course. Where would you like to go from here?"],'Courtesy pattern.');
  const link=t.match(new RegExp('\\breminds? me of my ('+rolePattern+')\\b','i'));
  if(link&&f?.subject?.startsWith('role:')){const other=aliases[lower(link[1])]||lower(link[1]);const to='role:'+other;if(!this.links.some(l=>l.from===f.subject&&l.to===to&&l.kind==='reminds me of'))this.links.push({id:Date.now()+'-'+turn,from:f.subject,to,kind:'reminds me of'});this.links=this.links.slice(-30);add('relationship-analogy',120,'In what way does '+roleLabel(f.subject)+' remind you of your '+other+'?','Explicit comparison links two people.','analogy');this.focus=f.subject;}
  if(prevQuestion==='analogy'&&/\b(?:never|nothing|always|not good enough|same|critic|expect|judg|pressure)\b/i.test(t)&&prevFocus){
    add('analogy-followup',112,'Does that same feeling come up in your relationship with '+roleLabel(prevFocus)+' now?','Follow-up to the previous comparison; ask whether the connection applies.','connection');
  }
  if(f?.subject?.startsWith('role:')&&f.verb&&!f.negated&&/critic|yell|shout|blam|ignor|dismiss|interrupt|pressure|control|hurt/.test(f.verb)){
    add('interpersonal-action',95,['How do you usually respond when '+roleLabel(f.subject)+' does that?','What is the hardest part of having '+roleLabel(f.subject)+' treat you that way?','What would you like '+roleLabel(f.subject)+' to understand?'],'Detected person as subject of a negative interpersonal action.','response');
  }
  if(f?.subject?.startsWith('role:')&&f.verb&&/support|help|prais|encourag|trust/.test(f.verb)&&!f.negated)add('positive-relationship',92,['What does that support mean to you?','How has that affected your relationship with '+roleLabel(f.subject)+'?'],'Positive relationship action.','detail');
  if(prevQuestion==='response'&&/^i\s+(?:just\s+)?(?:keep quiet|stay quiet|say nothing|don't say anything|avoid|walk away|freeze|go silent|try to ignore)/i.test(t))add('response-followup',108,'Is there something stopping you from saying how you feel?','Recognized a response to the earlier question about interpersonal action.','barrier');
  if(emotion){const arr=emotionPrompts[emotion.category]||['What brought up that feeling?','What does feeling '+emotion.word+' mean to you?','When do you notice that feeling most?'];add('emotion:'+emotion.category,94,arr,'Explicit first-person feeling + lexicon match: '+emotion.word+'.','emotion');}
  if(analysis.affects.some(e=>e.negated))add('negated-emotion',95,'What would be a better way to describe how you are feeling?','Negation prevents treating the emotion as present.','emotion');
  const cause=t.match(/\bbecause\s+(.+)/i);if(cause)add('cause',90,['How does '+quoted(cause[1])+' affect the way you look at this?','Is that the main reason, or are there other factors?','When did that become important to you?'],'Explicit causal connective.','cause');
  const goal=t.match(/^i\s+(?:really\s+)?(?:want|wish|hope|need|would like)\s+(.+)/i);
  if(goal)add('goal',88,['What would change for you if that happened?','What makes '+quoted(reflect(goal[1]))+' important to you?','What seems to be standing in the way?'],'First-person goal or desire construction.','goal');
  const decision=t.match(/\b(?:can't decide|cannot decide|don't know whether|torn between|should i|whether to)\b/i);
  if(decision)add('decision',96,['What are the options you are weighing?','What matters most to you when making this decision?','What would make one option feel more right than the other?'],'Decision or choice marker.','decision');
  if(/\b(?:always|never|nobody|everyone|nothing|everything)\b/i.test(t)&&!analysis.question)add('generalization',76,['Can you think of a time when it was different?','Could you give an example of when that happened?','What makes that feel so consistent?'],'Universal quantifier; invite a specific example.','example');
  if(/^(?:yes|yeah|sure|exactly|right|no|nope|not really|maybe|i don't know|not sure)[.! ]*$/i.test(t)){
    const affirm=/^(?:yes|yeah|sure|exactly|right)/i.test(t);
    const no=/^(?:no|nope|not really)/i.test(t);
    if(prevQuestion)add('short-followup',90,affirm?["What makes you say that?","Can you give me a specific example?"]:no?["What would you say is different?","How would you describe it instead?"]:["What is the first possibility that comes to mind?","It's fine not to know. What part feels hard to put into words?"],'Brief answer linked to previous question type: '+prevQuestion+'.','detail');
  }
  const temporal=t.match(/\b(?:since|ever since)\s+(.+)/i);
  if(temporal&&!analysis.question)add('temporal-change',89,['What was different before '+quoted(temporal[1])+'?','What has changed in that time?','When did you first notice the difference?'],'Temporal marker links the statement to a past event.','timeline');
  if(/\bi (?:used to|no longer|don't anymore|didn't use to)\b/i.test(t)&&!analysis.question)add('change-over-time',87,['What changed between then and now?','How do you feel about that change?','What do you miss, if anything, about how things were before?'],'Detected contrast between past and present.','timeline');
  if(/\bi (?:can't|cannot|couldn't|could not|don't know how to|am unable to)\s+(.+)/i.test(t)&&!decision)add('obstacle',87,['What makes that difficult for you?','What have you tried so far?','Has there ever been a time when it felt more possible?'],'Explicit inability or obstacle construction.','barrier');
  if(/\bi (?:was told|heard|was asked|was supposed)\b/i.test(t))add('reported-speech',86,['How did you respond to hearing that?','What did that mean to you?','Did it match what you had expected?'],'Reported speech; distinguish user perspective from other person’s words.','detail');
  if(/\b(?:but|although|however|on the other hand)\b/i.test(t)&&analysis.clauses.length>1)add('contrast',86,['You seem to be describing two different sides of the situation. How do they fit together for you?','Which side of that feels more important right now?','What do you make of that tension?'],'Contrast connective between clauses.','contrast');
  if(/\bi (?:have to|must|should|ought to)\s+(.+)/i.test(t)&&!analysis.question)add('obligation',84,['What makes that feel like something you have to do?','Is that an expectation you have of yourself, or one that comes from other people?','What would happen if you chose differently?'],'Explicit obligation or expectation.','detail');
  if(/\bi (?:made a mistake|failed|messed up|got it wrong)\b/i.test(t))add('setback',89,['What happened?','How do you look back on what happened now?','What would you want to do differently next time?'],'First-person setback construction.','example');
  if(/\bi (?:managed to|succeeded|accomplished|finally finished|won)\b/i.test(t))add('achievement',89,['What helped you make that happen?','How did you feel when it happened?','What was the most satisfying part?'],'Achievement construction.','example');
  if(/^i (?:think|believe|suspect|wonder)\s+(?:that\s+)?(.+)/i.test(t)&&!analysis.question)add('belief',81,['What led you to that conclusion?','What other explanations seem possible?','How does that belief affect what you do?'],'First-person cognitive verb.','belief');
  if(/^i (?:remember|recall|used to)\b/i.test(t))add('memory-reflection',83,['What stands out about that memory?','How do you see it differently now?','What does that experience mean to you today?'],'Past memory construction.','memory');
  if(f?.resolution&&f.resolution.entity&&f.resolution.entity.startsWith('role:')&&f.resolution.confidence!=='tentative')add('resolved-person',79,['What would you like '+roleLabel(f.resolution.entity)+' to understand?','How does that affect your relationship with '+roleLabel(f.resolution.entity)+'?'],'Pronoun linked to recent person: '+f.resolution.label+'.','detail');
  for(const theme of analysis.topics){if(themePrompts[theme])add('topic:'+theme,65,themePrompts[theme],'Lexical topic match: '+theme+'.','detail');else if(theme.startsWith('taught: '))add('learned-topic',82,'You taught me that '+quoted(theme.slice(8))+' means '+quoted(this.glossary[theme.slice(8)])+'. How does that fit into what you are describing?','Matched explicitly taught vocabulary.','detail');}
  if(/^\s*(?:what|who|why|where|when|how|can you|do you)\b/i.test(t)&&analysis.question)add('question',62,["What are you hoping to understand?","I don't have general factual knowledge. What makes that question interesting to you?","What possibilities have you considered?"],'A question without a specific answer rule.','detail');
  if(prevTheme&&!analysis.topics.length&&turn%3===0&&this.events.length){const e=[...this.events].reverse().find(e=>e.topic===prevTheme&&e.text!==t);if(e)add('episodic-recall',72,'Earlier, you said '+quoted(e.text)+'. Do you see a connection with what you are describing now?','Earlier user statement shares the active conversation topic.','connection');}
  if(this.mode==='curious'&&f?.subject&&!emotion&&!analysis.question)add('curious-style',82,['What happened next?','What detail would help me understand that better?','What is an example that illustrates that?'],'Curious mode prioritizes examples and concrete details.','example');
  add('pattern-fallback',25,this.legacy.reply(t),'Classic decomposition and reassembly fallback.','detail');
  add('open-question',10,['Tell me a little more.','What stands out to you about that?','What would you like to explore next?'],'General open-ended fallback.','detail');
  if(lower(t)===lower(this.lastInput))add('repeat',100,'You mentioned that just now. Is there something about it you want to emphasize?','Exact repetition detected.','detail');
  // Sort stable by priority; select highest-scoring non-repeated wording.
  candidates.sort((a,b)=>b.score-a.score);
  const best=candidates[0];this.lastInput=t;this.lastQuestion=best.next;this.lastFrame=f;this.recent.push(best.text);this.recent=this.recent.slice(-12);
  this.trace={turn,rule:best.rule,why:best.why,analysis,candidates:candidates.slice(0,8).map(({rule,score,text})=>({rule,score,text})),response:best.text};
  return best.text;
 }
}
root.SymbolicEliza=SymbolicEliza;if(typeof module!=='undefined')module.exports={SymbolicEliza,parse,reflect};
})(typeof window!=='undefined'?window:globalThis);
