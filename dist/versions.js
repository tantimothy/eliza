/* Generated historical factories. Do not edit; see versions/manifest.json. */
(function(root){
"use strict";
const loaders=Object.create(null);
loaders["1"]=function(window,module){
/* Original, deterministic-pattern conversation engine. No network or persistent storage. */
(function(global){
const reflectionMap={"i":"you","me":"you","my":"your","mine":"yours","myself":"yourself","you":"I","your":"my","yours":"mine","yourself":"myself","am":"are","are":"am","was":"were","were":"was","i'm":"you're","you're":"I'm","i've":"you've","you've":"I've","i'll":"you'll","you'll":"I'll","i'd":"you'd","you'd":"I'd"};
function normalize(t){return t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function trim(t){return t.trim().replace(/[.!?,;:]+$/,'')}
function reflect(t){return trim(t).toLowerCase().replace(/\b(?:i am|you are|i was|you were|i have|you have|i will|you will|i can|you can|i don't|you don't|i didn't|you didn't|i'm|you're|i've|you've|i'll|you'll|i'd|you'd|myself|yourself|yours|mine|my|your|me|you|i)\b/gi,w=>({"i am":"you are","you are":"I am","i was":"you were","you were":"I was","i have":"you have","you have":"I have","i will":"you will","you will":"I will","i can":"you can","you can":"I can","i don't":"you don't","you don't":"I don't","i didn't":"you didn't","you didn't":"I didn't"}[w.toLowerCase()]||reflectionMap[w.toLowerCase()]||w)).replace(/\bi\b/g,'I')}
const rules=[
['identity',/\b(?:how (?:do|does) you work|how are you programmed|are you (?:real|human|an? ai|a robot)|what are you|who are you|what is eliza)\b/i,["I'm a rule-based chatbot. I match patterns in your words, reflect phrases back to you, and remember a few topics during our conversation. I don't have feelings or genuine understanding. What made you curious?","I'm an experiment in conversation, not a person. What interests you about talking with a computer?"]],
['bye',/^(?:goodbye|bye|see you|quit|exit|good night)[.! ]*$/i,["Goodbye. Thank you for spending some time here. You're welcome to start another conversation whenever you like."]],
['hello',/^(?:hi|hello|hey|good morning|good evening|good afternoon)[!., ]*$/i,["Hello. What's on your mind?","Hello again. Where would you like to begin?"]],
['thanks',/^(?:thank(?:s| you)(?: so much)?|cheers)[.! ]*$/i,["You're welcome. Is there anything else you'd like to explore?","Of course. What would you like to talk about next?"]],
['mind',/\b(?:a lot|so much|too much) on my mind\b/i,["What has been occupying your thoughts lately?","Of everything on your mind, what would you most like to talk about?"]],
['day',/\bi had (?:an? )?(?:interesting|good|great|bad|hard|difficult|long|strange|busy|rough) day\b/i,["What happened today that stood out to you?","What part of your day is still on your mind?"]],
['feel',/\bi (?:feel|felt|have been feeling|am feeling|'m feeling)\s+(.+)/i,["What has been contributing to feeling {0}?","When do you notice that feeling most?","What is it like for you to feel {0}?","Has feeling {0} changed anything about your day?"]],
['emotion',/\bi(?: am|'m| was|'ve been)\s+(?:(?:really|very|so|quite|pretty|a bit|extremely)\s+)?(sad|upset|unhappy|depressed|worried|anxious|nervous|angry|frustrated|lonely|scared|afraid|stressed|overwhelmed|happy|excited|relieved|proud|confused|bored|tired|exhausted|disappointed|hurt|embarrassed)\b/i,["What has left you feeling {0}?","When did you begin to feel {0}?","What would you like to be different right now?","What comes to mind when you think about being {0}?"]],
['want',/\bi (?:really |just )?(?:want|wish|hope|would like|need|long)\s+(.+)/i,["What would it mean to you to have that?","What makes that important to you?","What do you think is standing between you and what you want?","How long have you wanted that?"]],
['cant',/\bi (?:can(?:not|'t)|couldn't|don't know how to|am unable to)\s+(.+)/i,["What makes it difficult to {0}?","Have there been times when it felt more possible to {0}?","What is the hardest part of that for you?"]],
['think',/\bi (?:think|believe|suspect|wonder)\s+(?:that\s+)?(.+)/i,["What leads you to think that {0}?","What other possibilities have you considered?","How does that thought affect you?"]],
['fear',/\bi(?: am|'m) (?:afraid|scared|worried|nervous) (?:that|of|about)\s+(.+)/i,["What is it about {0} that concerns you most?","When did that concern first come up?"]],
['dont',/\bi (?:don't|do not|didn't|did not)\s+(.+)/i,["What is behind that?","Is that something you've felt for a long time?","What would you prefer instead?"]],
['because',/\bbecause\s+(.+)/i,["What else might be contributing to that?","Can you tell me more about {0}?","Is that the main reason, or is there more to it?"]],
['remember',/\bi (?:remember|recall|used to)\s+(.+)/i,["What stands out about that memory?","How do you feel about that now?","What does that memory mean to you today?"]],
['dream',/\b(?:dream|dreamed|dreamt|nightmare|dreams)\b/i,["What part of that dream stood out?","How did you feel when you woke up?","What associations do you have with it?"]],
['family',/\b(my (?:mother|father|mum|mom|dad|parents|brother|sister|son|daughter|child|children|wife|husband|partner|family|friend|friends|boyfriend|girlfriend))\b/i,["How would you describe your relationship with {0}?","What comes to mind when you think about {0}?","What would you like {0} to understand about you?"]],
['work',/\b(work|job|boss|manager|colleague|career|school|exam|studies|study)\b/i,["What's been happening in that part of your life?","What is the most important aspect of that for you?","How do you feel about the situation with {0}?"]],
['time',/\b(always|never|everyone|nobody|everything|nothing)\b/i,["Can you think of an exception to that?","What makes it seem that way to you?","Could you describe a particular instance?"]],
['sorry',/\b(?:sorry|apologi[sz]e)\b/i,["There's no need to apologize for sharing your thoughts. What were you about to say?","What makes you feel the need to apologize?"]],
['like',/\bi (?:really )?(?:like|love|enjoy|hate|dislike)\s+(.+)/i,["What is it about {0} that matters to you?","How did that feeling develop?","Tell me more about {0}."]],
['question',/^(?:why|what|how|where|when|who|can|could|should|would|do|does|is|are)\b.*\??$/i,["What do you think?","What answer would make the most sense to you?","What makes that question important to you?","What are you hoping to understand?"]],
['yes',/^(?:yes|yeah|yep|sure|exactly|right|definitely|absolutely)[.! ]*$/i,["Could you say a little more?","What part of that feels especially true?","What comes to mind next?"]],
['no',/^(?:no|nope|not really|not exactly)[.! ]*$/i,["What feels different from that?","How would you put it instead?","All right. Where would you like to go from here?"]],
['uncertain',/^(?:i don't know|not sure|maybe|perhaps|i guess|i dunno)[.! ]*$/i,["It's fine not to know. What's the first thing that comes to mind?","What makes it hard to say?","Would it be easier to start with something more specific?"]],
['you',/\byou (?:are|'re|seem|sound|make|think|know|don't|can|can't)\b/i,["What gives you that impression of me?","Does talking to a program rather than a person change how you feel about this conversation?","What would you like me to understand?"]],
['iam',/\bi(?: am|'m| was)\s+(.+)/i,["How do you feel about being {0}?","What does being {0} mean to you?","Tell me more about that."]],
['have',/\bi (?:have|had|'ve got)\s+(.+)/i,["Would you like to tell me a little more about that?","How has that affected you?","What part of that would you like to explore?"]],
['my',/\bmy\s+(.+)/i,["What comes to mind when you think about {0}?","How does that affect you?","Would you like to tell me more about it?"]],
['i',/\bi\s+(.+)/i,["What led you to say that?","How does it feel to know that you {0}?","What's the most important part of that for you?"]],
];
const fallbacks=["What does that mean to you?","Could you tell me a little more about that?","What stands out to you about it?","How does that fit into the bigger picture?","What has that been like for you?","Where would you like to go with that thought?","Can you give me a specific example?","What is the part you find most interesting or difficult?"];
class Eliza{
constructor(mode='reflection'){this.mode=mode;this.turn=0;this.counts={};this.used=[];this.mem=[];this.previous='';this.closed=false}
choose(key,arr){let n=this.counts[key]||0;this.counts[key]=n+1;for(let i=0;i<arr.length;i++){const a=arr[(n+i)%arr.length];if(!this.used.slice(-6).includes(a)){this.counts[key]=n+i+1;this.used.push(a);return a}}this.used.push(arr[n%arr.length]);return arr[n%arr.length]}
reply(raw){let t=normalize(raw);if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match)return this.choose('fallback',fallbacks);
const {key,m,answers}=match;if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

return window;};
loaders["2"]=function(window,module){
/* Original, deterministic-pattern conversation engine. No network or persistent storage. */
(function(global){
const reflectionMap={"i":"you","me":"you","my":"your","mine":"yours","myself":"yourself","you":"I","your":"my","yours":"mine","yourself":"myself","am":"are","are":"am","was":"were","were":"was","i'm":"you're","you're":"I'm","i've":"you've","you've":"I've","i'll":"you'll","you'll":"I'll","i'd":"you'd","you'd":"I'd"};
function normalize(t){return t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function trim(t){return t.trim().replace(/[.!?,;:]+$/,'')}
function reflect(t){return trim(t).toLowerCase().replace(/\b(?:i am|you are|i was|you were|i have|you have|i will|you will|i can|you can|i don't|you don't|i didn't|you didn't|i'm|you're|i've|you've|i'll|you'll|i'd|you'd|myself|yourself|yours|mine|my|your|me|you|i)\b/gi,w=>({"i am":"you are","you are":"I am","i was":"you were","you were":"I was","i have":"you have","you have":"I have","i will":"you will","you will":"I will","i can":"you can","you can":"I can","i don't":"you don't","you don't":"I don't","i didn't":"you didn't","you didn't":"I didn't"}[w.toLowerCase()]||reflectionMap[w.toLowerCase()]||w)).replace(/\bi\b/g,'I')}
const rules=[
['identity',/\b(?:how (?:do|does) you work|how are you programmed|are you (?:real|human|an? ai|a robot)|what are you|who are you|what is eliza)\b/i,["I'm a rule-based chatbot. I match patterns in your words, reflect phrases back to you, and remember a few topics during our conversation. I don't have feelings or genuine understanding. What made you curious?","I'm an experiment in conversation, not a person. What interests you about talking with a computer?"]],
['bye',/^(?:goodbye|bye|see you|quit|exit|good night)[.! ]*$/i,["Goodbye. Thank you for spending some time here. You're welcome to start another conversation whenever you like."]],
['hello',/^(?:hi|hello|hey|good morning|good evening|good afternoon)[!., ]*$/i,["Hello. What's on your mind?","Hello again. Where would you like to begin?"]],
['thanks',/^(?:thank(?:s| you)(?: so much)?|cheers)[.! ]*$/i,["You're welcome. Is there anything else you'd like to explore?","Of course. What would you like to talk about next?"]],
['mind',/\b(?:a lot|so much|too much) on my mind\b/i,["What has been occupying your thoughts lately?","Of everything on your mind, what would you most like to talk about?"]],
['day',/\bi had (?:an? )?(?:interesting|good|great|bad|hard|difficult|long|strange|busy|rough) day\b/i,["What happened today that stood out to you?","What part of your day is still on your mind?"]],
['feel',/\bi (?:feel|felt|have been feeling|am feeling|'m feeling)\s+(.+)/i,["What has been contributing to feeling {0}?","When do you notice that feeling most?","What is it like for you to feel {0}?","Has feeling {0} changed anything about your day?"]],
['emotion',/\bi(?: am|'m| was|'ve been)\s+(?:(?:really|very|so|quite|pretty|a bit|extremely)\s+)?(sad|upset|unhappy|depressed|worried|anxious|nervous|angry|frustrated|lonely|scared|afraid|stressed|overwhelmed|happy|excited|relieved|proud|confused|bored|tired|exhausted|disappointed|hurt|embarrassed)\b/i,["What has left you feeling {0}?","When did you begin to feel {0}?","What would you like to be different right now?","What comes to mind when you think about being {0}?"]],
['want',/\bi (?:really |just )?(?:want|wish|hope|would like|need|long)\s+(.+)/i,["What would it mean to you to have that?","What makes that important to you?","What do you think is standing between you and what you want?","How long have you wanted that?"]],
['cant',/\bi (?:can(?:not|'t)|couldn't|don't know how to|am unable to)\s+(.+)/i,["What makes it difficult to {0}?","Have there been times when it felt more possible to {0}?","What is the hardest part of that for you?"]],
['think',/\bi (?:think|believe|suspect|wonder)\s+(?:that\s+)?(.+)/i,["What leads you to think that {0}?","What other possibilities have you considered?","How does that thought affect you?"]],
['fear',/\bi(?: am|'m) (?:afraid|scared|worried|nervous) (?:that|of|about)\s+(.+)/i,["What is it about {0} that concerns you most?","When did that concern first come up?"]],
['dont',/\bi (?:don't|do not|didn't|did not)\s+(.+)/i,["What is behind that?","Is that something you've felt for a long time?","What would you prefer instead?"]],
['because',/\bbecause\s+(.+)/i,["What else might be contributing to that?","Can you tell me more about {0}?","Is that the main reason, or is there more to it?"]],
['remember',/\bi (?:remember|recall|used to)\s+(.+)/i,["What stands out about that memory?","How do you feel about that now?","What does that memory mean to you today?"]],
['dream',/\b(?:dream|dreamed|dreamt|nightmare|dreams)\b/i,["What part of that dream stood out?","How did you feel when you woke up?","What associations do you have with it?"]],
['family',/\b(my (?:mother|father|mum|mom|dad|parents|brother|sister|son|daughter|child|children|wife|husband|partner|family|friend|friends|boyfriend|girlfriend))\b/i,["How would you describe your relationship with {0}?","What comes to mind when you think about {0}?","What would you like {0} to understand about you?"]],
['work',/\b(work|job|boss|manager|colleague|career|school|exam|studies|study)\b/i,["What's been happening in that part of your life?","What is the most important aspect of that for you?","How do you feel about the situation with {0}?"]],
['time',/\b(always|never|everyone|nobody|everything|nothing)\b/i,["Can you think of an exception to that?","What makes it seem that way to you?","Could you describe a particular instance?"]],
['sorry',/\b(?:sorry|apologi[sz]e)\b/i,["There's no need to apologize for sharing your thoughts. What were you about to say?","What makes you feel the need to apologize?"]],
['like',/\bi (?:really )?(?:like|love|enjoy|hate|dislike)\s+(.+)/i,["What is it about {0} that matters to you?","How did that feeling develop?","Tell me more about {0}."]],
['question',/^(?:why|what|how|where|when|who|can|could|should|would|do|does|is|are)\b.*\??$/i,["What do you think?","What answer would make the most sense to you?","What makes that question important to you?","What are you hoping to understand?"]],
['yes',/^(?:yes|yeah|yep|sure|exactly|right|definitely|absolutely)[.! ]*$/i,["Could you say a little more?","What part of that feels especially true?","What comes to mind next?"]],
['no',/^(?:no|nope|not really|not exactly)[.! ]*$/i,["What feels different from that?","How would you put it instead?","All right. Where would you like to go from here?"]],
['uncertain',/^(?:i don't know|not sure|maybe|perhaps|i guess|i dunno)[.! ]*$/i,["It's fine not to know. What's the first thing that comes to mind?","What makes it hard to say?","Would it be easier to start with something more specific?"]],
['you',/\byou (?:are|'re|seem|sound|make|think|know|don't|can|can't)\b/i,["What gives you that impression of me?","Does talking to a program rather than a person change how you feel about this conversation?","What would you like me to understand?"]],
['iam',/\bi(?: am|'m| was)\s+(.+)/i,["How do you feel about being {0}?","What does being {0} mean to you?","Tell me more about that."]],
['have',/\bi (?:have|had|'ve got)\s+(.+)/i,["Would you like to tell me a little more about that?","How has that affected you?","What part of that would you like to explore?"]],
['my',/\bmy\s+(.+)/i,["What comes to mind when you think about {0}?","How does that affect you?","Would you like to tell me more about it?"]],
['i',/\bi\s+(.+)/i,["What led you to say that?","How does it feel to know that you {0}?","What's the most important part of that for you?"]],
];
const fallbacks=["What does that mean to you?","Could you tell me a little more about that?","What stands out to you about it?","How does that fit into the bigger picture?","What has that been like for you?","Where would you like to go with that thought?","Can you give me a specific example?","What is the part you find most interesting or difficult?"];
class Eliza{
constructor(mode='reflection'){this.mode=mode;this.turn=0;this.counts={};this.used=[];this.mem=[];this.previous='';this.closed=false}
choose(key,arr){let n=this.counts[key]||0;this.counts[key]=n+1;for(let i=0;i<arr.length;i++){const a=arr[(n+i)%arr.length];if(!this.used.slice(-6).includes(a)){this.counts[key]=n+i+1;this.used.push(a);return a}}this.used.push(arr[n%arr.length]);return arr[n%arr.length]}
reply(raw){let t=normalize(raw);if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match)return this.choose('fallback',fallbacks);
const {key,m,answers}=match;if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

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

return window;};
loaders["3"]=function(window,module){
/* Original, deterministic-pattern conversation engine. No network or persistent storage. */
(function(global){
const reflectionMap={"i":"you","me":"you","my":"your","mine":"yours","myself":"yourself","you":"I","your":"my","yours":"mine","yourself":"myself","am":"are","are":"am","was":"were","were":"was","i'm":"you're","you're":"I'm","i've":"you've","you've":"I've","i'll":"you'll","you'll":"I'll","i'd":"you'd","you'd":"I'd"};
function normalize(t){return t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function trim(t){return t.trim().replace(/[.!?,;:]+$/,'')}
function reflect(t){return trim(t).toLowerCase().replace(/\b(?:i am|you are|i was|you were|i have|you have|i will|you will|i can|you can|i don't|you don't|i didn't|you didn't|i'm|you're|i've|you've|i'll|you'll|i'd|you'd|myself|yourself|yours|mine|my|your|me|you|i)\b/gi,w=>({"i am":"you are","you are":"I am","i was":"you were","you were":"I was","i have":"you have","you have":"I have","i will":"you will","you will":"I will","i can":"you can","you can":"I can","i don't":"you don't","you don't":"I don't","i didn't":"you didn't","you didn't":"I didn't"}[w.toLowerCase()]||reflectionMap[w.toLowerCase()]||w)).replace(/\bi\b/g,'I')}
const rules=[
['identity',/\b(?:how (?:do|does) you work|how are you programmed|are you (?:real|human|an? ai|a robot)|what are you|who are you|what is eliza)\b/i,["I'm a rule-based chatbot. I match patterns in your words, reflect phrases back to you, and remember a few topics during our conversation. I don't have feelings or genuine understanding. What made you curious?","I'm an experiment in conversation, not a person. What interests you about talking with a computer?"]],
['bye',/^(?:goodbye|bye|see you|quit|exit|good night)[.! ]*$/i,["Goodbye. Thank you for spending some time here. You're welcome to start another conversation whenever you like."]],
['hello',/^(?:hi|hello|hey|good morning|good evening|good afternoon)[!., ]*$/i,["Hello. What's on your mind?","Hello again. Where would you like to begin?"]],
['thanks',/^(?:thank(?:s| you)(?: so much)?|cheers)[.! ]*$/i,["You're welcome. Is there anything else you'd like to explore?","Of course. What would you like to talk about next?"]],
['mind',/\b(?:a lot|so much|too much) on my mind\b/i,["What has been occupying your thoughts lately?","Of everything on your mind, what would you most like to talk about?"]],
['day',/\bi had (?:an? )?(?:interesting|good|great|bad|hard|difficult|long|strange|busy|rough) day\b/i,["What happened today that stood out to you?","What part of your day is still on your mind?"]],
['feel',/\bi (?:feel|felt|have been feeling|am feeling|'m feeling)\s+(.+)/i,["What has been contributing to feeling {0}?","When do you notice that feeling most?","What is it like for you to feel {0}?","Has feeling {0} changed anything about your day?"]],
['emotion',/\bi(?: am|'m| was|'ve been)\s+(?:(?:really|very|so|quite|pretty|a bit|extremely)\s+)?(sad|upset|unhappy|depressed|worried|anxious|nervous|angry|frustrated|lonely|scared|afraid|stressed|overwhelmed|happy|excited|relieved|proud|confused|bored|tired|exhausted|disappointed|hurt|embarrassed)\b/i,["What has left you feeling {0}?","When did you begin to feel {0}?","What would you like to be different right now?","What comes to mind when you think about being {0}?"]],
['want',/\bi (?:really |just )?(?:want|wish|hope|would like|need|long)\s+(.+)/i,["What would it mean to you to have that?","What makes that important to you?","What do you think is standing between you and what you want?","How long have you wanted that?"]],
['cant',/\bi (?:can(?:not|'t)|couldn't|don't know how to|am unable to)\s+(.+)/i,["What makes it difficult to {0}?","Have there been times when it felt more possible to {0}?","What is the hardest part of that for you?"]],
['think',/\bi (?:think|believe|suspect|wonder)\s+(?:that\s+)?(.+)/i,["What leads you to think that {0}?","What other possibilities have you considered?","How does that thought affect you?"]],
['fear',/\bi(?: am|'m) (?:afraid|scared|worried|nervous) (?:that|of|about)\s+(.+)/i,["What is it about {0} that concerns you most?","When did that concern first come up?"]],
['dont',/\bi (?:don't|do not|didn't|did not)\s+(.+)/i,["What is behind that?","Is that something you've felt for a long time?","What would you prefer instead?"]],
['because',/\bbecause\s+(.+)/i,["What else might be contributing to that?","Can you tell me more about {0}?","Is that the main reason, or is there more to it?"]],
['remember',/\bi (?:remember|recall|used to)\s+(.+)/i,["What stands out about that memory?","How do you feel about that now?","What does that memory mean to you today?"]],
['dream',/\b(?:dream|dreamed|dreamt|nightmare|dreams)\b/i,["What part of that dream stood out?","How did you feel when you woke up?","What associations do you have with it?"]],
['family',/\b(my (?:mother|father|mum|mom|dad|parents|brother|sister|son|daughter|child|children|wife|husband|partner|family|friend|friends|boyfriend|girlfriend))\b/i,["How would you describe your relationship with {0}?","What comes to mind when you think about {0}?","What would you like {0} to understand about you?"]],
['work',/\b(work|job|boss|manager|colleague|career|school|exam|studies|study)\b/i,["What's been happening in that part of your life?","What is the most important aspect of that for you?","How do you feel about the situation with {0}?"]],
['time',/\b(always|never|everyone|nobody|everything|nothing)\b/i,["Can you think of an exception to that?","What makes it seem that way to you?","Could you describe a particular instance?"]],
['sorry',/\b(?:sorry|apologi[sz]e)\b/i,["There's no need to apologize for sharing your thoughts. What were you about to say?","What makes you feel the need to apologize?"]],
['like',/\bi (?:really )?(?:like|love|enjoy|hate|dislike)\s+(.+)/i,["What is it about {0} that matters to you?","How did that feeling develop?","Tell me more about {0}."]],
['question',/^(?:why|what|how|where|when|who|can|could|should|would|do|does|is|are)\b.*\??$/i,["What do you think?","What answer would make the most sense to you?","What makes that question important to you?","What are you hoping to understand?"]],
['yes',/^(?:yes|yeah|yep|sure|exactly|right|definitely|absolutely)[.! ]*$/i,["Could you say a little more?","What part of that feels especially true?","What comes to mind next?"]],
['no',/^(?:no|nope|not really|not exactly)[.! ]*$/i,["What feels different from that?","How would you put it instead?","All right. Where would you like to go from here?"]],
['uncertain',/^(?:i don't know|not sure|maybe|perhaps|i guess|i dunno)[.! ]*$/i,["It's fine not to know. What's the first thing that comes to mind?","What makes it hard to say?","Would it be easier to start with something more specific?"]],
['you',/\byou (?:are|'re|seem|sound|make|think|know|don't|can|can't)\b/i,["What gives you that impression of me?","Does talking to a program rather than a person change how you feel about this conversation?","What would you like me to understand?"]],
['iam',/\bi(?: am|'m| was)\s+(.+)/i,["How do you feel about being {0}?","What does being {0} mean to you?","Tell me more about that."]],
['have',/\bi (?:have|had|'ve got)\s+(.+)/i,["Would you like to tell me a little more about that?","How has that affected you?","What part of that would you like to explore?"]],
['my',/\bmy\s+(.+)/i,["What comes to mind when you think about {0}?","How does that affect you?","Would you like to tell me more about it?"]],
['i',/\bi\s+(.+)/i,["What led you to say that?","How does it feel to know that you {0}?","What's the most important part of that for you?"]],
];
const fallbacks=["What does that mean to you?","Could you tell me a little more about that?","What stands out to you about it?","How does that fit into the bigger picture?","What has that been like for you?","Where would you like to go with that thought?","Can you give me a specific example?","What is the part you find most interesting or difficult?"];
class Eliza{
constructor(mode='reflection'){this.mode=mode;this.turn=0;this.counts={};this.used=[];this.mem=[];this.previous='';this.closed=false}
choose(key,arr){let n=this.counts[key]||0;this.counts[key]=n+1;for(let i=0;i<arr.length;i++){const a=arr[(n+i)%arr.length];if(!this.used.slice(-6).includes(a)){this.counts[key]=n+i+1;this.used.push(a);return a}}this.used.push(arr[n%arr.length]);return arr[n%arr.length]}
reply(raw){let t=normalize(raw);if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match)return this.choose('fallback',fallbacks);
const {key,m,answers}=match;if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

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

/* Handwritten English lexicon and deterministic compositional parser.
   The lexicon is semantic, not an extracted or statistically trained model. */
(function(root){
'use strict';
const groups={
 // adjectives and affect vocabulary
 joy:'happy joyful jubilant cheerful merry delighted pleased glad elated ecstatic thrilled euphoric overjoyed gleeful upbeat buoyant',
 sadness:'sad unhappy sorrowful gloomy miserable dejected downcast forlorn despondent heartsick heartbroken melancholic crestfallen blue disheartened bereft',
 worry:'anxious worried apprehensive uneasy nervous fretful restless concerned troubled preoccupied tense jittery panicky',
 fear:'afraid scared frightened terrified petrified horrified fearful alarmed intimidated',
 anger:'angry furious enraged irate livid incensed indignant mad irritated annoyed resentful bitter hostile infuriated',
 frustration:'frustrated exasperated thwarted fed-up aggravated impatient dissatisfied vexed',
 stress:'stressed overwhelmed overloaded overworked pressured strained frazzled burnt-out burned-out stretched swamped',
 fatigue:'tired exhausted fatigued weary drained spent lethargic sleepy drowsy sluggish worn-out shattered knackered exhausted',
 loneliness:'lonely isolated alone disconnected excluded abandoned neglected alienated solitary friendless',
 shame:'ashamed embarrassed mortified humiliated self-conscious sheepish',
 guilt:'guilty remorseful regretful contrite apologetic repentant',
 disappointment:'disappointed discouraged disillusioned dissatisfied let-down dismayed',
 confusion:'confused perplexed baffled bewildered puzzled unsure uncertain conflicted hesitant indecisive ambivalent',
 excitement:'excited eager enthusiastic exhilarated animated keen energized psyched inspired motivated',
 pride:'proud accomplished fulfilled satisfied triumphant confident encouraged',
 relief:'relieved reassured unburdened comforted soothed relaxed rested',
 gratitude:'grateful thankful appreciative obliged',
 hope:'hopeful optimistic expectant positive encouraged confident',
 affection:'loving affectionate fond devoted caring tender warm attached',
 calm:'calm peaceful serene tranquil composed placid centered balanced mellow untroubled',
 boredom:'bored uninterested listless apathetic indifferent uninspired restless',
 jealousy:'jealous envious possessive covetous insecure',
 grief:'grieving mourning bereaved devastated heartbroken bereft',
 hurt:'hurt wounded rejected betrayed insulted slighted offended vulnerable',
 disgust:'disgusted repulsed revolted sickened appalled',
 surprise:'surprised astonished amazed shocked stunned startled taken-aback dumbfounded',
 admiration:'impressed admiring fascinated awed intrigued',
 distrust:'distrustful suspicious skeptical sceptical doubtful wary guarded',
 interest:'interested curious fascinated intrigued engaged absorbed attentive captivated',
 // domain nouns
 employment:'job work workplace office career profession occupation employment employer employee boss supervisor manager colleague coworker teammate staff team department corporation company organization organisation enterprise business startup client customer sales shift wage paycheck salary raise bonus promotion demotion resignation retirement workload deadline project task meeting conference presentation report contract interview applicant candidate recruiter recruitment layoff redundancy schedule commute performance target appraisal feedback review probation',
 education:'school classroom teacher lecturer tutor professor student pupil learner class course lesson homework assignment coursework exam examination test quiz grade mark score degree diploma certificate university college campus scholarship tuition textbook notebook syllabus curriculum lecture seminar workshop revision study subject mathematics science history geography literature language chemistry physics biology research',
 family:'family parent parents mother mom mum father dad sibling sister brother child children son daughter toddler baby infant grandparent grandmother grandma grandfather grandpa aunt uncle cousin nephew niece spouse husband wife partner stepmother stepfather stepsister stepbrother relative household guardian caregiver',
 friendship:'friend friendship acquaintance companion neighbor neighbour acquaintance colleague teammate classmate roommate housemate buddy pal confidant social group community companionship trust loyalty belonging',
 romance:'relationship date dating partner boyfriend girlfriend marriage wedding engagement divorce separation breakup heartbreak romance commitment affection intimacy love crush attraction anniversary',
 home:'house home apartment flat room kitchen bedroom bathroom garden neighborhood neighbourhood street city town village country rent lease landlord mortgage furniture renovation moving relocation household chores laundry cleaning cook dinner breakfast lunch',
 money:'money cash savings account budget expense expenses income bills debt loan credit mortgage payment price cost salary rent spending purchase buy bargain wealth poverty finance financial investment retirement tax receipt scholarship fee allowance',
 health:'health wellness wellbeing illness sickness disease symptoms symptom pain ache headache fever cough injury wound doctor nurse hospital clinic appointment medicine medication treatment therapy therapist recovery sleep insomnia fatigue rest exercise fitness nutrition dentist diet',
 free_time:'hobby hobbies game games videogame gaming sport sports football soccer basketball swimming running cycling tennis badminton hiking camping climbing fishing reading book novel magazine podcast movie film cinema television show series music concert guitar piano drums singing dancing drawing painting art craft sculpture photography writing cooking baking gardening traveling travelling travel vacation holiday trip excursion park museum gallery collection',
 technology:'computer software hardware programming coding algorithm application app website browser internet network server database keyboard screen phone smartphone tablet laptop desktop robot robotics technology device gadget email message chat code developer engineering design data digital camera video',
 plans:'plan goal ambition dream hope aspiration target aim intention milestone deadline future tomorrow weekend next-year schedule agenda appointment preparation strategy objective priority opportunity possibility habit routine progress change transition adjustment choice decision option alternative dilemma tradeoff compromise',
 time:'day night morning afternoon evening week month year decade hour minute second weekend weekday today yesterday tomorrow duration past present future moment period season date anniversary birthday holiday interval history memory',
 place:'place location area region city town village county state province country continent street road building room office school shop store beach mountain island forest river lake ocean sea park garden airport station library restaurant cafe hotel hospital bank home',
 conflict:'argument disagreement conflict dispute quarrel fight misunderstanding tension friction confrontation criticism accusation blame insult abuse boundary rejection betrayal neglect pressure control disagreement resentment apology forgiveness reconciliation compromise',
 achievement:'success accomplishment achievement progress milestone breakthrough improvement victory result effort practice skill talent ability learning mastery growth challenge obstacle failure mistake setback error problem difficulty struggle opportunity solution',
 identity:'identity personality self worth confidence esteem values beliefs belief principle purpose meaning character reputation image impression culture tradition religion background heritage nationality perspective viewpoint opinion attitude preference interest passion motivation',
 communication:'conversation dialogue discussion message text email letter call question answer explanation reason response reaction comment remark reply feedback advice suggestion request demand instruction statement announcement speech presentation story detail example description complaint compliment opinion secret news rumor rumour promise agreement',
 nature:'animal plant tree flower grass forest jungle desert leaf root stem seed fruit vegetable soil earth rock mineral sand cloud wind thunder rain snow storm weather sun moon star sky water ocean river lake mountain hill valley beach island climate environment ecosystem habitat',
 transport:'vehicle car automobile sedan hatchback wagon truck lorry van bus coach bicycle bike motorcycle scooter train tram subway metro ferry ship boat yacht canoe kayak airplane aeroplane aircraft helicopter rocket spaceship spacecraft glider taxi road street highway railway station airport harbor harbour engine wheel wing sail rotor',
 food:'food meal breakfast brunch lunch dinner snack dessert soup salad sandwich bread rice noodle pasta cereal meat chicken beef pork fish egg cheese milk yogurt yoghurt fruit apple banana orange pear peach grape mango pineapple berry strawberry blueberry raspberry avocado tomato potato carrot onion garlic cucumber lettuce spinach broccoli bean pea lentil nut peanut almond walnut mushroom coffee tea juice water soda chocolate cake cookie biscuit ice-cream',
 animals:'animal mammal reptile bird fish amphibian insect arachnid dog puppy cat kitten horse pony cow calf bull sheep lamb goat pig horse donkey rabbit hare hamster rat mouse squirrel fox wolf bear lion tiger leopard cheetah elephant giraffe zebra rhinoceros hippo monkey ape gorilla chimpanzee whale dolphin seal bat kangaroo koala otter hedgehog platypus penguin eagle owl sparrow robin pigeon duck goose swan chicken hen rooster parrot ostrich flamingo snake lizard crocodile alligator turtle tortoise frog toad salamander shark trout salmon tuna goldfish butterfly moth bee wasp ant beetle mosquito dragonfly grasshopper spider scorpion octopus squid crab lobster shrimp',
 objects:'object thing item tool equipment material machine instrument furniture chair table desk bench sofa couch bed cabinet shelf cupboard wardrobe bookcase lamp light clock watch mirror window door wall floor ceiling roof bowl plate cup mug glass bottle jar box bag basket container pencil pen marker ruler eraser notebook paper book brush scissors hammer screwdriver wrench drill saw needle thread rope string cable wire cloth fabric leather wood stone metal plastic rubber ceramic glass steel iron copper aluminum aluminium gold silver bronze brass concrete brick',
 // verb classes; each base will generate inflected forms
 criticism:'criticize criticise judge condemn fault disparage belittle ridicule mock blame accuse scold reprimand reproach insult demean humiliate dismiss invalidate devalue disapprove',
 assistance:'help assist support encourage reassure comfort guide teach coach mentor advise counsel protect defend rescue aid lift nurture care praise applaud congratulate celebrate thank appreciate',
 antagonism:'argue quarrel fight confront oppose disagree object protest retaliate threaten intimidate harass bully pressure manipulate coerce control dominate interrupt ignore neglect abandon reject exclude ostracize ostracise betray deceive lie cheat gossip complain',
 communication_verb:'say tell ask answer reply respond explain describe mention discuss talk speak chat converse call email text write read clarify elaborate report announce declare state note remark suggest recommend propose promise agree admit confess apologize apologise forgive thank warn reassure',
 cognition:'think believe know understand realize realise notice recognize recognise remember recall forget imagine suppose assume suspect doubt wonder consider contemplate reflect ponder conclude infer reason decide choose plan intend expect predict anticipate hope wish dream learn discover identify compare evaluate analyze analyse assess explore interpret question',
 action:'do make create build construct develop design produce generate perform execute finish complete begin start stop continue try attempt practice practise improve achieve succeed fail struggle overcome adapt change grow move travel visit return arrive leave enter exit walk run jump sit stand stay sleep rest wake eat drink cook bake drive ride fly swim cycle read draw paint play work study teach learn buy sell pay save spend earn give take bring carry send receive find lose meet see hear watch listen observe touch hold keep wait open close turn push pull raise lower put set get reach use manage organize organise repair fix clean wash help',
 feeling_verb:'feel experience enjoy love like prefer dislike hate detest adore appreciate admire desire want need miss fear worry dread regret resent envy trust distrust care value cherish respect',
 social_verb:'meet greet welcome invite visit join include introduce befriend date marry separate divorce connect bond share collaborate cooperate support depend rely avoid withdraw isolate reject accept',
 change_verb:'change improve worsen increase decrease rise fall grow shrink expand reduce develop decline improve evolve adjust adapt transform become remain return restore recover replace switch move relocate',
 possession_verb:'have own possess belong contain hold include lack acquire obtain receive inherit borrow lend give take lose gain retain keep',
 movement_verb:'walk run jog sprint crawl climb swim fly sail drive ride cycle travel commute journey arrive depart enter exit cross approach descend ascend turn rotate move stop park navigate',
 // properties
 size:'large big huge enormous gigantic massive immense giant tiny small little miniature compact modest medium average enormous colossal',
 quality:'good great excellent wonderful fantastic superb brilliant perfect outstanding exceptional impressive fine satisfactory adequate acceptable poor bad awful terrible horrible dreadful disappointing mediocre inferior superior better worse best worst',
 temperament:'kind generous thoughtful considerate friendly polite gentle patient honest reliable trustworthy respectful helpful caring empathetic sympathetic understanding rude selfish cruel harsh impatient dishonest unreliable arrogant mean unfair stubborn supportive strict demanding critical controlling dismissive tolerant',
 difficulty:'easy simple straightforward effortless manageable difficult hard challenging complicated complex demanding impossible tricky confusing overwhelming intricate',
 temperature:'hot warm cool cold freezing icy chilly lukewarm',
 speed:'fast rapid quick swift speedy slow sluggish steady',
 shape:'round circular square rectangular triangular curved flat straight narrow broad wide tall short long deep shallow thick thin',
 color:'red orange yellow green blue purple violet pink brown white black grey gray cyan magenta turquoise navy beige gold silver',
 material_property:'hard soft solid liquid gaseous flexible rigid brittle durable fragile strong weak heavy light transparent opaque translucent waterproof absorbent smooth rough sharp blunt',
 abstract_property:'mortal immortal aquatic terrestrial edible poisonous domestic wild human-made recyclable biodegradable electronic mechanical important essential necessary optional useful useless possible impossible likely unlikely certain uncertain fair unfair true false real imaginary physical abstract public private personal shared safe dangerous risky reliable unreliable available unavailable familiar unfamiliar new old recent ancient',
 comparative:'older younger taller shorter bigger smaller heavier lighter faster slower earlier later nearer farther higher lower warmer colder cheaper costlier longer stronger weaker better worse',
 // adverbs, particles and function words
 frequency:'always usually often frequently regularly continually constantly repeatedly sometimes occasionally rarely seldom never',
 intensity:'very really extremely particularly quite rather somewhat slightly deeply terribly incredibly awfully absolutely completely totally enormously highly barely almost nearly enough too',
 manner:'quickly slowly gently carefully easily deliberately awkwardly quietly loudly silently suddenly gradually naturally honestly reluctantly eagerly willingly calmly anxiously angrily happily sadly patiently nervously firmly politely respectfully',
 temporal:'now then recently lately already still yet soon afterwards afterward before after eventually finally initially once today yesterday tomorrow tonight next earlier later previously formerly currently meanwhile subsequently immediately',
 epistemic:'maybe perhaps possibly probably certainly definitely apparently presumably supposedly seemingly undoubtedly actually really clearly reportedly allegedly',
 place_adv:'here there nearby somewhere anywhere everywhere nowhere inside outside upstairs downstairs away forward backward back home',
 pronoun:'i me my mine myself you your yours yourself he him his himself she her hers herself it its itself we us our ours ourselves they them their theirs themselves who whom whose what which',
 determiner:'a an the this that these those some any every each all both either neither no many much few several most another other enough such',
 auxiliary:'am is are was were be been being have has had do does did can could may might must shall should will would',
 conjunction:'and or but nor yet so because although though while whereas unless if when whenever since until before after as than whether',
 preposition:'of to from in on at by for with without about against between among through across along around beside behind beyond under above below over into onto upon near toward towards within during despite except',
 question:'how why when where what which who whom whose',
 interjection:'hi hello hey goodbye bye yes yeah yep nope no okay ok alright wow oh ah huh hmm um thanks please sorry',
 number:'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth sixth seventh eighth ninth tenth'
};
const adjectiveGroups = new Set('joy sadness worry fear anger frustration stress fatigue loneliness shame guilt disappointment confusion excitement pride relief gratitude hope affection calm boredom jealousy grief hurt disgust surprise admiration distrust interest size quality temperament difficulty temperature speed shape color material_property abstract_property comparative'.split(' '));
const verbGroups=new Set('criticism assistance antagonism communication_verb cognition action feeling_verb social_verb change_verb possession_verb movement_verb'.split(' '));
const emotionGroups=new Set('joy sadness worry fear anger frustration stress fatigue loneliness shame guilt disappointment confusion excitement pride relief gratitude hope affection calm boredom jealousy grief hurt disgust surprise admiration distrust interest'.split(' '));
const domainGroups=new Set('employment education family friendship romance home money health free_time technology plans time place conflict achievement identity communication nature transport food animals objects'.split(' '));
const adverbGroups=new Set('frequency intensity manner temporal epistemic place_adv'.split(' '));
const irregular={
be:['am','is','are','was','were','been','being'],have:['has','had','having'],do:['does','did','done','doing'],go:['goes','went','gone','going'],get:['gets','got','gotten','getting'],make:['makes','made','making'],take:['takes','took','taken','taking'],give:['gives','gave','given','giving'],see:['sees','saw','seen','seeing'],say:['says','said','saying'],tell:['tells','told','telling'],think:['thinks','thought','thinking'],feel:['feels','felt','feeling'],know:['knows','knew','known','knowing'],understand:['understands','understood','understanding'],find:['finds','found','finding'],lose:['loses','lost','losing'],meet:['meets','met','meeting'],leave:['leaves','left','leaving'],come:['comes','came','coming'],run:['runs','ran','running'],sit:['sits','sat','sitting'],stand:['stands','stood','standing'],sleep:['sleeps','slept','sleeping'],eat:['eats','ate','eaten','eating'],drink:['drinks','drank','drunk','drinking'],buy:['buys','bought','buying'],sell:['sells','sold','selling'],pay:['pays','paid','paying'],bring:['brings','brought','bringing'],send:['sends','sent','sending'],hear:['hears','heard','hearing'],read:['reads','read','reading'],write:['writes','wrote','written','writing'],draw:['draws','drew','drawn','drawing'],drive:['drives','drove','driven','driving'],fly:['flies','flew','flown','flying'],swim:['swims','swam','swum','swimming'],ride:['rides','rode','ridden','riding'],choose:['chooses','chose','chosen','choosing'],forget:['forgets','forgot','forgotten','forgetting'],grow:['grows','grew','grown','growing'],become:['becomes','became','becoming'],begin:['begins','began','begun','beginning'],keep:['keeps','kept','keeping'],hold:['holds','held','holding'],hurt:['hurts','hurt','hurting'],fight:['fights','fought','fighting'],win:['wins','won','winning'],teach:['teaches','taught','teaching'],learn:['learns','learned','learnt','learning'],dream:['dreams','dreamed','dreamt','dreaming'],speak:['speaks','spoke','spoken','speaking'],break:['breaks','broke','broken','breaking'],fall:['falls','fell','fallen','falling'],rise:['rises','rose','risen','rising'],lie:['lies','lied','lying','lay','lain'],cut:['cuts','cut','cutting'],put:['puts','put','putting'],set:['sets','set','setting'],stop:['stops','stopped','stopping'],plan:['plans','planned','planning'],try:['tries','tried','trying'],worry:['worries','worried','worrying'],prefer:['prefers','preferred','preferring'],study:['studies','studied','studying'],build:['builds','built','building'],forget:['forgets','forgot','forgotten','forgetting'],lead:['leads','led','leading'],forgive:['forgives','forgave','forgiven','forgiving'],lend:['lends','lent','lending'],withdraw:['withdraws','withdrew','withdrawn','withdrawing'],overcome:['overcomes','overcame','overcoming'],bear:['bears','bore','borne','bearing'],catch:['catches','caught','catching'],hang:['hangs','hung','hanging'],wear:['wears','wore','worn','wearing']
};
const irregularPlural={children:'child',people:'person',men:'man',women:'woman',teeth:'tooth',feet:'foot',mice:'mouse',geese:'goose',oxen:'ox',leaves:'leaf',wives:'wife',knives:'knife',wolves:'wolf',shelves:'shelf',fish:'fish',sheep:'sheep',deer:'deer'};
const lex=Object.create(null);
function insert(word,lemma,pos,group,form='base'){if(!word)return;const entry=lex[word]||(lex[word]=[]);if(!entry.some(e=>e.lemma===lemma&&e.pos===pos&&e.group===group&&e.form===form))entry.push({lemma,pos,group,form});}
function third(w){return /[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/(s|x|z|ch|sh|o)$/.test(w)?w+'es':w+'s'}
function inflect(w){return [third(w),w.endsWith('e')?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed',w.endsWith('ie')?w.slice(0,-2)+'ying':w.endsWith('e')&&!w.endsWith('ee')?w.slice(0,-1)+'ing':w+'ing']}
for(const [group,words] of Object.entries(groups)){const pos=adjectiveGroups.has(group)?'ADJ':verbGroups.has(group)?'VERB':domainGroups.has(group)?'NOUN':adverbGroups.has(group)?'ADV':({pronoun:'PRON',determiner:'DET',auxiliary:'AUX',conjunction:'CONJ',preposition:'PREP',question:'WH',interjection:'INTJ',number:'NUM'}[group]||'NOUN');for(const w of words.split(/\s+/)){insert(w,w,pos,group);if(pos==='VERB'){const forms=irregular[w]||inflect(w);forms.forEach((f,i)=>insert(f,w,pos,group,i===0?'present-3sg':f.endsWith('ing')?'progressive':'past/participle'));}if(pos==='NOUN'&&!/s$/.test(w)){insert(third(w),w,pos,group,'plural');}}}
for(const [lemma,forms] of Object.entries(irregular)){insert(lemma,lemma,'VERB','action');for(const f of forms)insert(f,lemma,'VERB','action',f.endsWith('ing')?'progressive':f===forms[0]?'present-3sg':'past/participle')}
for(const [w,lemma] of Object.entries(irregularPlural))insert(w,lemma,'NOUN','objects','plural');
const contractions={"i'm":"i am","i've":"i have","i'll":"i will","i'd":"i would","you're":"you are","you've":"you have","you'll":"you will","you'd":"you would","he's":"he is","she's":"she is","it's":"it is","that's":"that is","we're":"we are","they're":"they are","we've":"we have","they've":"they have","can't":"can not","cannot":"can not","won't":"will not","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","haven't":"have not","hasn't":"has not","hadn't":"had not","couldn't":"could not","wouldn't":"would not","shouldn't":"should not","mustn't":"must not","there's":"there is","here's":"here is","what's":"what is","who's":"who is","where's":"where is","let's":"let us"};
function tokenize(input){const raw=input.replace(/[’‘]/g,"'").match(/[\p{L}]+(?:[-'][\p{L}]+)*|\d+(?:\.\d+)?|[^\s]/gu)||[];const out=[];for(const orig of raw){const w=orig.toLowerCase();if(contractions[w])for(const x of contractions[w].split(' '))out.push({word:x,original:x,expandedFrom:orig});else out.push({word:w,original:orig});}return out;}
function choose(token,prev,next,index){const w=token.word;if(!/[\p{L}\d]/u.test(w))return {lemma:w,pos:'PUNCT',group:'punctuation'};if(/^\d/.test(w))return{lemma:w,pos:'NUM',group:'number'};if(w==='not'||w==='never')return{lemma:w,pos:'ADV',group:'negation'};const options=lex[w]||[];if(options.length){let scores=options.map(o=>{let s=1;if(index===0&&o.pos==='WH')s+=6;if(o.pos==='AUX')s+=4;if(o.pos==='VERB'&&['to','can','could','will','would','should','may','might','must','do','does','did','not','i','we','you','they','he','she','it'].includes(prev?.word))s+=8;if(o.pos==='NOUN'&&['a','an','the','my','your','his','her','our','their','some','many','all','every','each','this','that'].includes(prev?.word))s+=9;if(o.pos==='ADJ'&&['am','is','are','was','were','feel','felt','seem','seems','become','became','very','really','quite','too','so','not'].includes(prev?.word))s+=8;if(o.pos==='VERB'&&/ing$/.test(w)&&['am','is','are','was','were','been'].includes(prev?.word))s+=10;if(o.pos==='NOUN'&&next&&['is','are','was','were','has','have','had'].includes(next.word))s+=5;if(o.pos==='VERB'&&o.group!=='action')s+=1;return [s,o]});scores.sort((a,b)=>b[0]-a[0]);return scores[0][1];}
if(/n't$/.test(w))return{lemma:w,pos:'ADV',group:'negation'};if(/ly$/.test(w))return{lemma:w,pos:'ADV',group:'unknown'};if(/ing$/.test(w))return{lemma:w.slice(0,-3),pos:'VERB',group:'unknown',form:'progressive'};if(/ed$/.test(w))return{lemma:w.slice(0,-2),pos:'VERB',group:'unknown',form:'past/participle'};if(/^(?:un|in)[a-z]+able$|(?:ful|less|ous|ive|able|ible|ish|al)$/.test(w))return{lemma:w,pos:'ADJ',group:'unknown'};if(/^[A-Z][a-z]/.test(token.original))return{lemma:w,pos:'PROPN',group:'unknown'};return{lemma:w,pos:'UNKNOWN',group:'unknown'};}
function tag(input){const ts=tokenize(input);const tagged=ts.map((t,i)=>({...t,...choose(t,ts[i-1],ts[i+1],i)}));const meaningful=tagged.filter(t=>t.pos!=='PUNCT');const start=meaningful[0]?.pos==='WH'?meaningful[1]:meaningful[0];const end=meaningful.at(-1);if(start&&end&&['am','is','are','was','were'].includes(start.word)&&end.pos==='VERB'&&end.form==='past/participle'){const adjective=(lex[end.word]||[]).find(e=>e.pos==='ADJ');if(adjective)Object.assign(end,adjective);}return tagged;}
function phrase(ts){return ts.map(t=>t.original).join(' ').replace(/\s+([,.!?;:])/g,'$1').trim();}
function splitClauses(tokens){let out=[],current=[],connector=null;for(let i=0;i<tokens.length;i++){const t=tokens[i];const rest=tokens.slice(i+1);if(i===0&&['although','though','if','when','because','since','while','unless'].includes(t.word)){connector=t.word;continue;}const boundary=(t.word===','&&['although','though','if','when','because','since','while','unless'].includes(connector)&&rest.some(x=>['VERB','AUX'].includes(x.pos)))||['.','?','!',';'].includes(t.word)||(['but','because','although','though','whereas','while','unless','if','so','since','when','then','and','or'].includes(t.word)&&current.length>1&&rest.some(x=>['VERB','AUX'].includes(x.pos))&& (t.word!=='and'&&t.word!=='or'||rest.slice(0,4).some(x=>['PRON','NOUN','PROPN','DET'].includes(x.pos))));if(boundary){if(current.length)out.push({tokens:current,connector});current=[];connector=t.pos==='PUNCT'?null:t.word;}else if(!['.', '?','!',';',','].includes(t.word))current.push(t);}if(current.length)out.push({tokens:current,connector});return out;}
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
const api={lex,groups,tag,analyze,singular,stats};root.ElizaLanguage=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

/* Finite symbolic inference. Open-world semantics: no proof is not a proof of falsehood.
   Statements are assertions supplied by user or a small, curated general knowledge base. */
(function(root){
'use strict';
const lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const tidy=s=>s.trim().replace(/[?.!;]+$/,'').trim();
const normalize=s=>tidy(s).toLowerCase().replace(/^(?:the|a|an|some)\s+/,'').replace(/\s+/g,' ');
const noun=s=>lang.singular(normalize(s));
const atom=s=>normalize(s).replace(/^(?:my|your)\s+/,'');
const key=(s,p,o,n=false)=>JSON.stringify([s,p,o,!!n]);
const relations={
 'older than':{inverse:'younger than',transitive:true},'younger than':{inverse:'older than',transitive:true},'larger than':{inverse:'smaller than',transitive:true},'smaller than':{inverse:'larger than',transitive:true},'bigger than':{alias:'larger than'},'taller than':{inverse:'shorter than',transitive:true},'shorter than':{inverse:'taller than',transitive:true},'heavier than':{inverse:'lighter than',transitive:true},'lighter than':{inverse:'heavier than',transitive:true},'faster than':{inverse:'slower than',transitive:true},'slower than':{inverse:'faster than',transitive:true},'before':{inverse:'after',transitive:true},'after':{inverse:'before',transitive:true},'above':{inverse:'below',transitive:true},'below':{inverse:'above',transitive:true},'inside':{inverse:'contains',transitive:true},'in':{alias:'inside'},'contains':{inverse:'inside',transitive:true},'part of':{inverse:'has part',transitive:true},'has part':{inverse:'part of',transitive:true},'parent of':{inverse:'child of'},'child of':{inverse:'parent of'},'sibling of':{symmetric:true},'married to':{symmetric:true},'similar to':{symmetric:true},'next to':{symmetric:true},'connected to':{symmetric:true},'equal to':{symmetric:true,transitive:true},'ancestor of':{inverse:'descendant of',transitive:true},'descendant of':{inverse:'ancestor of',transitive:true}
};
const relationRe=Object.keys(relations).sort((a,b)=>b.length-a.length).join('|');
const rel=p=>relations[p]?.alias||p;
function make(s,p,o,neg=false,scope='individual',source=''){return {s,p,o,neg:!!neg,scope,source};}
const base=[];
const add=(s,p,o,n=false)=>base.push(make(s,p,o,n,'class','Built-in concept: '+s+' '+(n?'not ':'')+p+' '+o));
const categories={
 mammal:'dog cat wolf fox horse cow sheep goat lion tiger elephant giraffe zebra mouse rat rabbit bat whale dolphin seal bear monkey ape gorilla human kangaroo koala otter platypus pig rhinoceros hippopotamus deer squirrel',
 bird:'robin eagle owl sparrow pigeon duck goose swan chicken parrot penguin ostrich flamingo hawk falcon raven crow',
 reptile:'snake lizard crocodile alligator turtle tortoise gecko iguana',
 amphibian:'frog toad salamander newt',
 fish:'shark trout salmon tuna goldfish carp cod bass',
 insect:'ant bee wasp butterfly moth beetle mosquito dragonfly grasshopper fly',
 arachnid:'spider scorpion tick mite',
 crustacean:'crab lobster shrimp prawn',
 mollusk:'octopus squid snail clam oyster mussel',
 animal:'mammal bird reptile amphibian fish insect arachnid crustacean mollusk',
 plant:'tree flower grass shrub fern moss cactus',
 tree:'oak pine maple birch willow palm cedar spruce',
 flower:'rose tulip daisy lily orchid sunflower lotus',
 vehicle:'car truck lorry bus van bicycle motorcycle scooter train tram airplane aircraft helicopter rocket spaceship boat ship ferry canoe kayak yacht',
 aircraft:'airplane helicopter glider jet',
 boat:'canoe kayak yacht ferry',
 instrument:'guitar piano violin cello flute trumpet clarinet saxophone drum harp harmonica ukulele',
 fruit:'apple pear banana orange mango pineapple peach grape strawberry blueberry raspberry lemon lime watermelon',
 vegetable:'carrot potato onion broccoli lettuce spinach cucumber cabbage celery cauliflower',
 food:'fruit vegetable bread rice pasta soup cheese egg meat salad',
 material:'wood steel iron copper aluminum aluminium plastic glass textile leather rubber ceramic paper concrete brick stone gold silver',
 metal:'steel iron copper aluminum aluminium gold silver bronze brass',
 tool:'hammer screwdriver wrench drill saw scissors pliers chisel spanner',
 furniture:'chair table desk sofa bed shelf cupboard wardrobe bench cabinet',
 shape:'circle triangle square rectangle polygon ellipse',
 polygon:'triangle square rectangle pentagon hexagon octagon',
 rectangle:'square',
 sport:'football soccer basketball badminton tennis swimming cycling running rugby hockey volleyball cricket baseball',
 game:'chess checkers sudoku poker scrabble',
 activity:'sport game reading writing painting cooking gardening singing dancing drawing photography',
 occupation:'teacher engineer doctor nurse artist musician driver carpenter chef electrician programmer scientist researcher pilot',
 device:'computer smartphone phone laptop tablet camera television radio printer',
 computer:'laptop desktop server tablet',
 organ:'heart lung liver kidney brain stomach skin',
 body_part:'organ arm leg hand foot head finger toe nose ear eye mouth',
 building:'house school hospital library museum office factory shop hotel',
 dwelling:'house apartment flat cottage bungalow',
 landform:'mountain hill valley island peninsula desert canyon plateau',
 waterbody:'river lake ocean sea pond stream',
 celestial_body:'star planet moon asteroid comet',
 star:'sun',
 planet:'mercury venus earth mars jupiter saturn uranus neptune',
 continent:'asia africa europe antarctica australia',
 living_thing:'animal plant fungus bacterium',
 fungus:'mushroom yeast',
 artifact:'vehicle device tool furniture instrument building'
};
for(const [parent,children] of Object.entries(categories))for(const child of children.split(' '))if(child!==parent)add(child,'isa',parent.replace(/_/g,' '));
for(const [s,properties] of Object.entries({mammal:['warm-blooded','vertebrate'],bird:['warm-blooded','vertebrate'],fish:['vertebrate'],reptile:['vertebrate'],amphibian:['vertebrate'],insect:['invertebrate'],arachnid:['invertebrate'],crustacean:['invertebrate'],mollusk:['invertebrate'],triangle:['three-sided'],square:['four-sided','equal-sided'],rectangle:['four-sided'],circle:['round'],metal:['material'],wood:['material'],penguin:['flightless'],ostrich:['flightless']}))for(const p of properties)add(s,'property',p);
for(const [s,o] of [['bird','feathers'],['mammal','backbone'],['fish','gills'],['insect','six legs'],['arachnid','eight legs'],['bicycle','two wheels'],['triangle','three sides'],['square','four sides'],['rectangle','four sides'],['plant','cells'],['animal','cells']])add(s,'has',o);
for(const [s,o] of [['fish','swim'],['dolphin','swim'],['whale','swim'],['penguin','swim'],['bat','fly'],['eagle','fly'],['sparrow','fly'],['airplane','fly'],['helicopter','fly'],['bicycle','roll'],['boat','float'],['train','travel on rails']])add(s,'can',o);
for(const [s,p,o] of [['penguin','can','fly'],['ostrich','can','fly'],['dog','isa','reptile'],['cat','isa','reptile'],['bird','isa','mammal'],['mammal','isa','bird'],['fish','isa','mammal'],['insect','isa','vertebrate'],['square','isa','circle'],['triangle','isa','rectangle']])add(s,p,o,true);
function explainFact(f){const a=f.s[0].toUpperCase()+f.s.slice(1);const article=/^[aeiou]/i.test(f.o)?'an':'a';if(f.p==='isa')return a+(f.neg?' is not ':' is ')+article+' '+f.o;if(f.p==='has')return a+(f.neg?' does not have ':' has ')+f.o;if(f.p==='can')return a+(f.neg?' cannot ':' can ')+f.o;if(f.p==='property')return a+(f.neg?' is not ':' is ')+f.o;return a+(f.neg?' is not ':' is ')+f.p+' '+f.o;}
function parseStatement(raw,controlled=false){
 let t=tidy(raw).replace(/[’‘]/g,"'");let m;
 // Variable-based conditionals with up to three premises. The antecedents are matched together.
 const conditional=t.match(/^if\s+(.+?),?\s+then\s+(.+)$/i);
 if(conditional){
  function predicate(x){const m=tidy(x).match(/^(?:x|it|they|something|someone|that thing|that person)\s+(is|are|has|have|can|cannot|can't)\s+(not\s+)?(.+)$/i);if(!m)return null;const v=m[1].toLowerCase(),obj=m[3];const p=/^can/.test(v)?'can':/^ha/.test(v)?'has':/^(?:a|an)\s+/i.test(obj)?'isa':'property';return {p,o:p==='isa'?noun(obj):normalize(obj),neg:!!m[2]||/not|can't/.test(v)};}
  const conditions=conditional[1].split(/\s+and\s+(?=(?:x|it|they|something|someone)\s+)/i).map(predicate);const conclusion=predicate(conditional[2]);
  if(conditions.length<=3&&conditions.every(Boolean)&&conclusion)return {...make(conditions.map(x=>x.p+':'+(x.neg?'not ':'')+x.o).join(' & '),'implies',conclusion.p+':'+(conclusion.neg?'not ':'')+conclusion.o,false,'rule',raw),conditions,conclusion};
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
 learn(f){if(!f||!f.s||!f.o||f.s.length>100||f.o.length>150)return false;if(this.user.some(x=>this.id(x)===this.id(f)))return true;this.user.push(f);this.user=this.user.slice(-250);return true;}
 // Forward chain on reachable terms rather than entire ontology. Stores shortest proof per fact.
 closure(subject,options={}){
  const index=new Map();for(const f of this.facts()){if(!index.has(f.s))index.set(f.s,[]);index.get(f.s).push(f);}
  const map=new Map(),queue=[];
  const add=(f,proof)=>{const k=key(f.s,f.p,f.o,f.neg);if(map.has(k)||map.size>=1200)return;const entry={...f,proof};map.set(k,entry);queue.push(entry);};
  for(const f of index.get(subject)||[])if(!options.classOnly||f.scope==='class')add(f,[f.source]);
  // Inverse/symmetric facts, direct parent -> ancestor relation, then transitive extension.
  const fs=this.facts();
  for(const f of fs)if(f.o===subject&&!f.neg&&relations[f.p]&&(relations[f.p].inverse||relations[f.p].symmetric)){
    const p=relations[f.p].inverse||f.p;add(make(subject,p,f.s,false,'individual'),[f.source,'Inverse/symmetry: '+p+' '+f.s]);}
  for(let qi=0;qi<queue.length&&qi<1200;qi++){
   const e=queue[qi];for(const r of fs.filter(x=>x.scope==='rule'&&Array.isArray(x.conditions)&&x.conclusion)){
    const satisfied=r.conditions.map(c=>map.get(key(subject,c.p,c.o,c.neg)));
    if(satisfied.every(Boolean)){const c=r.conclusion;add(make(subject,c.p,c.o,c.neg,'individual'),[...new Set(satisfied.flatMap(a=>a.proof)),r.source,'Modus ponens: all '+r.conditions.length+' premise(s) satisfied']);}
   }if(e.neg)continue;
   if(e.p==='isa'){
    for(const f of index.get(e.o)||[])if(f.scope==='class'&&['isa','property','has','can'].includes(f.p))add(make(subject,f.p,f.o,f.neg,e.scope),[...e.proof,f.source,'Class inheritance: '+e.o+' ⇒ '+f.p+' '+f.o]);
   }
   if(e.p==='parent of'||e.p==='child of')add(make(subject,e.p==='parent of'?'ancestor of':'descendant of',e.o,false,'individual'),[...e.proof,'Parent/child implies ancestor/descendant']);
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
    const filtered=facts.filter(f=>!f.neg&&(q.p==='describe'?['isa','property','has','can'].includes(f.p):f.p===q.p.replace('-list','')));
    if(!filtered.length)return {status:'unknown',text:"I don't have a definition or applicable fact for “"+target+"” in my knowledge base.",proof:[]};
    const unique=[];for(const f of filtered)if(!unique.some(x=>x.p===f.p&&x.o===f.o))unique.push(f);
    const chosen=unique.slice(0,12);const pieces=chosen.map(f=>({isa:'belongs to '+f.o,property:'is '+f.o,has:'has '+f.o,can:'can '+f.o}[f.p]));return {status:'known',text:'According to my knowledge base, '+target+' '+pieces.join('; ')+'.',proof:chosen.map(f=>({conclusion:explainFact(f),steps:f.proof}))};
   }
   let yes=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg===!!q.neg),no=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg!==!!q.neg);
   const strict=/^(?:older|younger|larger|smaller|taller|shorter|heavier|lighter|faster|slower) than$|^(?:before|after|above|below)$/;
   if(strict.test(q.p)){const opposite=facts.find(f=>f.p===relations[q.p]?.inverse&&f.o===q.o&&!f.neg);if(opposite){const neg={...make(q.s,q.p,q.o,true,'individual'),proof:[...opposite.proof,'Asymmetry: '+opposite.p+' excludes '+q.p]};if(q.neg&&!yes)yes=neg;else if(!q.neg&&!no)no=neg;}}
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

/* Compositional language + proof engine layered over ELIZA's original conversation modes. */
(function(root){
'use strict';
const Lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const Logic=typeof module!=='undefined'?require('./logic.js'):root.ElizaLogic;
const Symbolic=typeof module!=='undefined'?require('./symbolic.js').SymbolicEliza:root.SymbolicEliza;
const risk=/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\b/i;
const emotionQuestions={
joy:['What is making that moment feel so positive?','What would you like to carry forward from that experience?'],sadness:['What has been weighing on you most?','When is that feeling particularly noticeable?'],worry:['What feels uncertain about the situation?','What outcome are you most concerned about?'],fear:['What are you afraid might happen?','Is there something specific that brings that fear up?'],anger:['What happened that left you feeling like that?','What part of the situation feels unfair?'],frustration:['What is getting in your way?','What would make the situation easier?'],stress:['Which of the pressures feels most urgent to you?','What is taking most of your energy?'],fatigue:['What has been taking up your energy?','How has that been affecting your day?'],loneliness:['What kind of connection are you missing?','When does that feeling tend to be most noticeable?'],shame:['What makes that hard to talk about?','How would you look at this if it happened to someone else?'],guilt:['What are you holding yourself responsible for?','What do you wish had gone differently?'],disappointment:['What had you hoped would happen instead?','Which part of that was particularly disappointing?'],confusion:['Which part feels unclear?','What possibilities have you considered?'],excitement:['What are you looking forward to most?','What makes this so exciting?'],pride:['What went into getting to this point?','What are you most pleased about?'],relief:['What has changed to bring that relief?','What feels different now?'],gratitude:['What has made that particularly meaningful to you?','How would you describe what you appreciate?'],hope:['What are you hoping will change?','What makes that possibility important?'],affection:['What is it that you value about that connection?','How did that feeling develop?'],calm:['What contributes to feeling calmer?','What would help that feeling continue?'],boredom:['What would you find more engaging?','What seems to be missing from your routine?'],jealousy:['What matters most to you about that situation?','What do you think is behind that feeling?'],grief:['What would you like to share about what you have lost?','What has been most difficult about that loss?'],hurt:['What felt hurtful about the experience?','What would you want the other person to understand?'],disgust:['What about that troubles you most?','What led you to react that way?'],surprise:['What did you expect to happen instead?','What was the most unexpected part?'],admiration:['What did you find most impressive?','How has that influenced your perspective?'],distrust:['What has made trust difficult in that situation?','What would help you feel more certain?'],interest:['What is it about that subject that draws your attention?','What would you like to understand about it?']
};
const domains={
employment:['What is the main challenge at work?','What part of your work would you most like to change?'],education:['What aspect of learning or school is on your mind?','What would help you understand the situation better?'],family:['What does that family relationship mean to you?','What would you like your family to understand?'],friendship:['What do you value most in that friendship?','How has your relationship changed over time?'],romance:['What matters most to you in that relationship?','What has changed between you?'],home:['What is important to you about your home situation?','How does that affect your day-to-day life?'],money:['What is the main concern behind that?','Which part of that situation feels most uncertain?'],health:['What is the main thing on your mind about that?','Is that something you have been able to discuss with a qualified professional?'],free_time:['What draws you to that activity?','What do you enjoy most about it?'],technology:['What interests you about that technology?','What are you trying to achieve with it?'],plans:['What matters most to you as you consider that plan?','What might stand in the way?'],time:['How has your perspective changed over time?','What stands out to you about that period?'],place:['What does that place mean to you?','What do you particularly remember about it?'],conflict:['What would you most like the other person to understand?','How do you usually respond in that situation?'],achievement:['What did you learn from that experience?','What do you consider the most important part?'],identity:['How does that fit with the way you see yourself?','Which of your values feels most relevant?'],communication:['What would you like to have understood differently?','What do you think was the main point of that conversation?'],nature:['What interests you about that?','What experiences have you had with it?'],transport:['What do you find interesting about it?','What would you like to explore about that?'],food:['What do you enjoy about that?','Does it bring anything particular to mind?'],animals:['What is your experience with that animal?','What interests you about it?'],objects:['What about it is important to you?','How does it fit into what you are doing?']
};
const sensitive=/\b(?:medication|diagnos(?:is|e)|symptom|treatment|drug|dosage|dose|disease|legal|tax|invest(?:ment|ing)|stock|suicid|weapon|bomb|kill|hurt|abuse|password)\b/i;
const personal=/\b(?:my|i|me|mine|you|your|our|we|us)\b/i;
class AdvancedEliza extends Symbolic{
 constructor(mode='reflection',mem={}){super(mode,mem);this.logic=new Logic.LogicEngine(mem.logic);this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 snapshot(){return {...super.snapshot(),logic:this.logic.snapshot()};}
 deleteMemory(){super.deleteMemory();this.logic.clear();this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 forget(kind,id){if(kind==='logic')this.logic.remove(id);else super.forget(kind,id);}
 reply(raw){
  const t=raw.trim();if(!t)return 'Take your time.';
  if(risk.test(t)||this.mode==='classic')return super.reply(t);
  const language=Lang.analyze(t);
  const explicit=/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i.test(t),body=explicit?t.replace(/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i,''):t;
  const logicMode=this.mode==='logic';
  const finish=(rule,response,why,proof=[],extra={})=>{this.turn++;this.trace={turn:this.turn,rule,why,analysis:{text:t,frames:[],topics:language.domains,affects:language.emotions},language,proof,candidates:[],response,...extra};this.recent.push(response);this.recent=this.recent.slice(-12);this.lastInput=t;return response;};
  if(/^(?:why|how)\s+(?:do you know|did you conclude|did you infer|is that true|is that false|does that follow)/i.test(t)&&this.lastLogicResult){const proof=this.lastLogicResult.proof||[];if(proof.length)return finish('proof-explanation',proof.map(p=>p.conclusion+': '+p.steps.join(' → ')).join('\n'),'Replayed the evidence trail from the previous logical answer.',proof);return finish('proof-unknown','There is no proof for my previous answer. My knowledge base did not contain enough information.','The previous result was undetermined.');}
  const ar=Logic.arithmetic(body);
  if(ar&&!sensitive.test(body))return finish('arithmetic',ar.text,'Recursive expression grammar; evaluated numeric operators without code execution.',ar.proof);
  const query=Logic.parseQuery(body);
  const known=query&&this.logic.facts().some(f=>f.s===query.s||f.s===query.originalSubject||f.o===query.s);
  if(query&&(logicMode||explicit||known&&!personal.test(t))&&!sensitive.test(t)&&!/^what do you remember/i.test(t)&&!/^(?:what is eliza|what are you|what is my )/i.test(t)){
    const result=this.logic.query(query);this.lastLogicResult=result;return finish('logic-'+result.status,result.text,'Open-world deduction: class inheritance, rule chaining, relational inference and explicit negation.',result.proof);
  }
  const statement=Logic.parseStatement(body,logicMode||explicit);
  const universal=/^(?:all|every|each|no)\s+|^if\s+.+\s+then\s+/i.test(body);
  if(statement&&(logicMode||explicit||universal)&&!sensitive.test(body)&&!personal.test(statement.s)&&!/[?]$/.test(body)){
    if(this.logic.learn(statement)){const response=statement.scope==='rule'?'I have recorded that conditional rule. You can ask me what follows from its premises.':'I have recorded that '+(statement.scope==='class'?'general rule':'fact')+' as your assertion.';return finish('logic-learn',response,'Parsed explicit premise; stored as user-supplied, not externally verified.',[{conclusion:statement.scope==='rule'?statement.source:Logic.explainFact(statement),steps:[statement.source,'Added to local knowledge base']}]);}
  }
  if(logicMode&&!/^(?:hi|hello|hey|thanks|thank you|bye|what do you remember|teach\s|remember that\s|how do you work)/i.test(t)&&!personal.test(t)&&!sensitive.test(t))return finish('logic-clarify','I could not parse that as a supported fact, rule, comparison or question. Try “Fido is a dog”, “All dogs are mammals”, or “Is Fido an animal?”','Grammar did not produce a supported logical predicate.');
  const oldFocus=this.focus,oldQ=this.lastQuestion,oldTrace=this.trace;
  const result=super.reply(t);this.trace.language=language;
  this.languageHistory.push({text:t,language});this.languageHistory=this.languageHistory.slice(-20);
  // Preserve safety, explicit memory, identity, and context links from the prior engine.
  const strong=/^(?:safety|identity|farewell|recall|fact-query|teach|definition|confirmed|rejected|contradiction|relationship-analogy|analogy-followup|response-followup|new-fact|clarification|tentative|repeat|greeting|courtesy|decision)/;
  if(strong.test(this.trace.rule))return result;
  const possible=[];
  const propose=(rule,score,arr,why)=>possible.push(...arr.map(text=>({rule,score:score-(this.recent.includes(text)?35:0),text,why})));
  // Clause-local emotion: never attribute another person's emotional state to the speaker.
  const self=language.frames.filter(f=>/^i$/i.test(f.subject)&&['be','feel','become','seem','experience','get','remain'].includes(f.verb));
  const emotions=self.flatMap(f=>f.affect.filter(a=>!a.negated));
  if(emotions.length){
   const e=emotions[0],distinct=[...new Set(emotions.map(a=>a.category))];
   if(distinct.length>1)propose('mixed-emotion',115,['You have described more than one feeling. How do those feelings coexist for you?','Which of those feelings is taking up the most space right now?'],'Separate emotion predicates in first-person clauses.');
   else if(!this.trace.rule.startsWith('emotion:'))propose('expanded-emotion:'+e.category,105,emotionQuestions[e.category]||['What has brought up that feeling?'],'Expanded semantic lexicon matched '+e.word+' → '+e.category+' in a first-person clause.');
  }
  if(self.some(f=>f.affect.some(a=>a.negated)))propose('scoped-negation',106,['If that is not quite how you feel, what would be a more accurate description?'],'Negation applies to the emotion within its clause, not to unrelated clauses.');
  const causal=language.frames.find(f=>f.connector==='because'||f.connector==='since');
  const contrast=language.frames.find(f=>['but','although','though','whereas','however'].includes(f.connector));
  if(causal&&language.frames.length>1)propose('causal-clause',88,['How strongly do you connect those two things?','What other factors, if any, play into that situation?','What happened before those feelings or events?'],'Subordinate causal clause linked two propositions without assuming the cause is verified.');
  if(contrast&&language.frames.length>1)propose('contrast-clause',93,['How do those two parts of the situation fit together for you?','Do you find yourself pulled in different directions by those two things?','Which side feels most significant to you?'],'Contrast conjunction detected across separate clauses.');
  const critique=language.frames.find(f=>f.features.includes('criticism')&&!f.negated&&f.subject&&!/^i$/i.test(f.subject));
  if(critique&&!this.trace.rule.includes('interpersonal'))propose('criticism-frame',98,['How did you respond to being criticised?','What part of that interaction stayed with you?','What would you want to say in response?'],'Semantic verb family (criticism), with separate subject and predicate.');
  if(language.frames.some(f=>f.modal&&/^i$/i.test(f.subject)&&!f.question))propose('modality',83,['What makes that possibility important to you?','What would you need in order for that to happen?','How certain do you feel about that?'],'Modal verb detected; distinguish possibility or obligation from an actual event.');
  if(language.frames.some(f=>f.aspect==='perfect progressive'&&/^i$/i.test(f.subject)))propose('ongoing-event',84,['How long has that been going on?','Has anything changed during that time?','What keeps that situation going?'],'Perfect-progressive aspect indicates an ongoing situation.');
  for(const domain of language.domains)if(domains[domain])propose('lexical-domain:'+domain,63,domains[domain],'Expanded semantic noun group: '+domain+'.');
  // Separate question from declarative statement; do not pretend to have general world knowledge.
  if(language.frames[0]?.question&&language.frames[0]?.wh==='why'&&!personal.test(t))propose('unanswered-why',67,["I don't know the cause from what you've told me. What possible explanation comes to mind?"],'Why-question without an applicable causal fact.');
  const baseScore=this.trace.candidates?.[0]?.score??70;
  possible.sort((a,b)=>b.score-a.score);
  const best=possible[0];
  if(best&&best.score>baseScore){
   if(this.recent.at(-1)===result)this.recent.pop();this.recent.push(best.text);this.recent=this.recent.slice(-12);this.lastQuestion='detail';
   this.trace={...this.trace,rule:best.rule,why:best.why,response:best.text,language,candidates:[...possible,...(this.trace.candidates||[])].sort((a,b)=>b.score-a.score).slice(0,10)};return best.text;
  }
  return result;
 }
}
root.AdvancedEliza=AdvancedEliza;if(typeof module!=='undefined')module.exports=AdvancedEliza;
})(typeof window!=='undefined'?window:globalThis);

return window;};
loaders["4"]=function(window,module){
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

/* Original, deterministic-pattern conversation engine. No network or persistent storage. */
(function(global){
const reflectionMap={"i":"you","me":"you","my":"your","mine":"yours","myself":"yourself","you":"I","your":"my","yours":"mine","yourself":"myself","am":"are","are":"am","was":"were","were":"was","i'm":"you're","you're":"I'm","i've":"you've","you've":"I've","i'll":"you'll","you'll":"I'll","i'd":"you'd","you'd":"I'd"};
function normalize(t){return t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function trim(t){return t.trim().replace(/[.!?,;:]+$/,'')}
function reflect(t){return trim(t).toLowerCase().replace(/\b(?:i am|you are|i was|you were|i have|you have|i will|you will|i can|you can|i don't|you don't|i didn't|you didn't|i'm|you're|i've|you've|i'll|you'll|i'd|you'd|myself|yourself|yours|mine|my|your|me|you|i)\b/gi,w=>({"i am":"you are","you are":"I am","i was":"you were","you were":"I was","i have":"you have","you have":"I have","i will":"you will","you will":"I will","i can":"you can","you can":"I can","i don't":"you don't","you don't":"I don't","i didn't":"you didn't","you didn't":"I didn't"}[w.toLowerCase()]||reflectionMap[w.toLowerCase()]||w)).replace(/\bi\b/g,'I')}
const rules=[
['identity',/\b(?:how (?:do|does) you work|how are you programmed|are you (?:real|human|an? ai|a robot)|what are you|who are you|what is eliza)\b/i,["I'm a rule-based chatbot. I match patterns in your words, reflect phrases back to you, and remember a few topics during our conversation. I don't have feelings or genuine understanding. What made you curious?","I'm an experiment in conversation, not a person. What interests you about talking with a computer?"]],
['bye',/^(?:goodbye|bye|see you|quit|exit|good night)[.! ]*$/i,["Goodbye. Thank you for spending some time here. You're welcome to start another conversation whenever you like."]],
['hello',/^(?:hi|hello|hey|good morning|good evening|good afternoon)[!., ]*$/i,["Hello. What's on your mind?","Hello again. Where would you like to begin?"]],
['thanks',/^(?:thank(?:s| you)(?: so much)?|cheers)[.! ]*$/i,["You're welcome. Is there anything else you'd like to explore?","Of course. What would you like to talk about next?"]],
['mind',/\b(?:a lot|so much|too much) on my mind\b/i,["What has been occupying your thoughts lately?","Of everything on your mind, what would you most like to talk about?"]],
['day',/\bi had (?:an? )?(?:interesting|good|great|bad|hard|difficult|long|strange|busy|rough) day\b/i,["What happened today that stood out to you?","What part of your day is still on your mind?"]],
['feel',/\bi (?:feel|felt|have been feeling|am feeling|'m feeling)\s+(.+)/i,["What has been contributing to feeling {0}?","When do you notice that feeling most?","What is it like for you to feel {0}?","Has feeling {0} changed anything about your day?"]],
['emotion',/\bi(?: am|'m| was|'ve been)\s+(?:(?:really|very|so|quite|pretty|a bit|extremely)\s+)?(sad|upset|unhappy|depressed|worried|anxious|nervous|angry|frustrated|lonely|scared|afraid|stressed|overwhelmed|happy|excited|relieved|proud|confused|bored|tired|exhausted|disappointed|hurt|embarrassed)\b/i,["What has left you feeling {0}?","When did you begin to feel {0}?","What would you like to be different right now?","What comes to mind when you think about being {0}?"]],
['want',/\bi (?:really |just )?(?:want|wish|hope|would like|need|long)\s+(.+)/i,["What would it mean to you to have that?","What makes that important to you?","What do you think is standing between you and what you want?","How long have you wanted that?"]],
['cant',/\bi (?:can(?:not|'t)|couldn't|don't know how to|am unable to)\s+(.+)/i,["What makes it difficult to {0}?","Have there been times when it felt more possible to {0}?","What is the hardest part of that for you?"]],
['think',/\bi (?:think|believe|suspect|wonder)\s+(?:that\s+)?(.+)/i,["What leads you to think that {0}?","What other possibilities have you considered?","How does that thought affect you?"]],
['fear',/\bi(?: am|'m) (?:afraid|scared|worried|nervous) (?:that|of|about)\s+(.+)/i,["What is it about {0} that concerns you most?","When did that concern first come up?"]],
['dont',/\bi (?:don't|do not|didn't|did not)\s+(.+)/i,["What is behind that?","Is that something you've felt for a long time?","What would you prefer instead?"]],
['because',/\bbecause\s+(.+)/i,["What else might be contributing to that?","Can you tell me more about {0}?","Is that the main reason, or is there more to it?"]],
['remember',/\bi (?:remember|recall|used to)\s+(.+)/i,["What stands out about that memory?","How do you feel about that now?","What does that memory mean to you today?"]],
['dream',/\b(?:dream|dreamed|dreamt|nightmare|dreams)\b/i,["What part of that dream stood out?","How did you feel when you woke up?","What associations do you have with it?"]],
['family',/\b(my (?:mother|father|mum|mom|dad|parents|brother|sister|son|daughter|child|children|wife|husband|partner|family|friend|friends|boyfriend|girlfriend))\b/i,["How would you describe your relationship with {0}?","What comes to mind when you think about {0}?","What would you like {0} to understand about you?"]],
['work',/\b(work|job|boss|manager|colleague|career|school|exam|studies|study)\b/i,["What's been happening in that part of your life?","What is the most important aspect of that for you?","How do you feel about the situation with {0}?"]],
['time',/\b(always|never|everyone|nobody|everything|nothing)\b/i,["Can you think of an exception to that?","What makes it seem that way to you?","Could you describe a particular instance?"]],
['sorry',/\b(?:sorry|apologi[sz]e)\b/i,["There's no need to apologize for sharing your thoughts. What were you about to say?","What makes you feel the need to apologize?"]],
['like',/\bi (?:really )?(?:like|love|enjoy|hate|dislike)\s+(.+)/i,["What is it about {0} that matters to you?","How did that feeling develop?","Tell me more about {0}."]],
['question',/^(?:why|what|how|where|when|who|can|could|should|would|do|does|is|are)\b.*\??$/i,["What do you think?","What answer would make the most sense to you?","What makes that question important to you?","What are you hoping to understand?"]],
['yes',/^(?:yes|yeah|yep|sure|exactly|right|definitely|absolutely)[.! ]*$/i,["Could you say a little more?","What part of that feels especially true?","What comes to mind next?"]],
['no',/^(?:no|nope|not really|not exactly)[.! ]*$/i,["What feels different from that?","How would you put it instead?","All right. Where would you like to go from here?"]],
['uncertain',/^(?:i don't know|not sure|maybe|perhaps|i guess|i dunno)[.! ]*$/i,["It's fine not to know. What's the first thing that comes to mind?","What makes it hard to say?","Would it be easier to start with something more specific?"]],
['you',/\byou (?:are|'re|seem|sound|make|think|know|don't|can|can't)\b/i,["What gives you that impression of me?","Does talking to a program rather than a person change how you feel about this conversation?","What would you like me to understand?"]],
['iam',/\bi(?: am|'m| was)\s+(.+)/i,["How do you feel about being {0}?","What does being {0} mean to you?","Tell me more about that."]],
['have',/\bi (?:have|had|'ve got)\s+(.+)/i,["Would you like to tell me a little more about that?","How has that affected you?","What part of that would you like to explore?"]],
['my',/\bmy\s+(.+)/i,["What comes to mind when you think about {0}?","How does that affect you?","Would you like to tell me more about it?"]],
['i',/\bi\s+(.+)/i,["What led you to say that?","How does it feel to know that you {0}?","What's the most important part of that for you?"]],
];
const fallbacks=["What does that mean to you?","Could you tell me a little more about that?","What stands out to you about it?","How does that fit into the bigger picture?","What has that been like for you?","Where would you like to go with that thought?","Can you give me a specific example?","What is the part you find most interesting or difficult?"];
class Eliza{
constructor(mode='reflection'){this.mode=mode;this.turn=0;this.counts={};this.used=[];this.mem=[];this.previous='';this.closed=false}
choose(key,arr){let n=this.counts[key]||0;this.counts[key]=n+1;for(let i=0;i<arr.length;i++){const a=arr[(n+i)%arr.length];if(!this.used.slice(-6).includes(a)){this.counts[key]=n+i+1;this.used.push(a);return a}}this.used.push(arr[n%arr.length]);return arr[n%arr.length]}
reply(raw){let t=normalize(raw);if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match)return this.choose('fallback',fallbacks);
const {key,m,answers}=match;if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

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

/* Handwritten English lexicon and deterministic compositional parser.
   The lexicon is semantic, not an extracted or statistically trained model. */
(function(root){
'use strict';
const groups={
 // adjectives and affect vocabulary
 joy:'happy joyful jubilant cheerful merry delighted pleased glad elated ecstatic thrilled euphoric overjoyed gleeful upbeat buoyant',
 sadness:'sad unhappy sorrowful gloomy miserable dejected downcast forlorn despondent heartsick heartbroken melancholic crestfallen blue disheartened bereft',
 worry:'anxious worried apprehensive uneasy nervous fretful restless concerned troubled preoccupied tense jittery panicky',
 fear:'afraid scared frightened terrified petrified horrified fearful alarmed intimidated',
 anger:'angry furious enraged irate livid incensed indignant mad irritated annoyed resentful bitter hostile infuriated',
 frustration:'frustrated exasperated thwarted fed-up aggravated impatient dissatisfied vexed',
 stress:'stressed overwhelmed overloaded overworked pressured strained frazzled burnt-out burned-out stretched swamped',
 fatigue:'tired exhausted fatigued weary drained spent lethargic sleepy drowsy sluggish worn-out shattered knackered exhausted',
 loneliness:'lonely isolated alone disconnected excluded abandoned neglected alienated solitary friendless',
 shame:'ashamed embarrassed mortified humiliated self-conscious sheepish',
 guilt:'guilty remorseful regretful contrite apologetic repentant',
 disappointment:'disappointed discouraged disillusioned dissatisfied let-down dismayed',
 confusion:'confused perplexed baffled bewildered puzzled unsure uncertain conflicted hesitant indecisive ambivalent',
 excitement:'excited eager enthusiastic exhilarated animated keen energized psyched inspired motivated',
 pride:'proud accomplished fulfilled satisfied triumphant confident encouraged',
 relief:'relieved reassured unburdened comforted soothed relaxed rested',
 gratitude:'grateful thankful appreciative obliged',
 hope:'hopeful optimistic expectant positive encouraged confident',
 affection:'loving affectionate fond devoted caring tender warm attached',
 calm:'calm peaceful serene tranquil composed placid centered balanced mellow untroubled',
 boredom:'bored uninterested listless apathetic indifferent uninspired restless',
 jealousy:'jealous envious possessive covetous insecure',
 grief:'grieving mourning bereaved devastated heartbroken bereft',
 hurt:'hurt wounded rejected betrayed insulted slighted offended vulnerable',
 disgust:'disgusted repulsed revolted sickened appalled',
 surprise:'surprised astonished amazed shocked stunned startled taken-aback dumbfounded',
 admiration:'impressed admiring fascinated awed intrigued',
 distrust:'distrustful suspicious skeptical sceptical doubtful wary guarded',
 interest:'interested curious fascinated intrigued engaged absorbed attentive captivated',
 // domain nouns
 employment:'job work workplace office career profession occupation employment employer employee boss supervisor manager colleague coworker teammate staff team department corporation company organization organisation enterprise business startup client customer sales shift wage paycheck salary raise bonus promotion demotion resignation retirement workload deadline project task meeting conference presentation report contract interview applicant candidate recruiter recruitment layoff redundancy schedule commute performance target appraisal feedback review probation',
 education:'school classroom teacher lecturer tutor professor student pupil learner class course lesson homework assignment coursework exam examination test quiz grade mark score degree diploma certificate university college campus scholarship tuition textbook notebook syllabus curriculum lecture seminar workshop revision study subject mathematics science history geography literature language chemistry physics biology research',
 family:'family parent parents mother mom mum father dad sibling sister brother child children son daughter toddler baby infant grandparent grandmother grandma grandfather grandpa aunt uncle cousin nephew niece spouse husband wife partner stepmother stepfather stepsister stepbrother relative household guardian caregiver',
 friendship:'friend friendship acquaintance companion neighbor neighbour acquaintance colleague teammate classmate roommate housemate buddy pal confidant social group community companionship trust loyalty belonging',
 romance:'relationship date dating partner boyfriend girlfriend marriage wedding engagement divorce separation breakup heartbreak romance commitment affection intimacy love crush attraction anniversary',
 home:'house home apartment flat room kitchen bedroom bathroom garden neighborhood neighbourhood street city town village country rent lease landlord mortgage furniture renovation moving relocation household chores laundry cleaning cook dinner breakfast lunch',
 money:'money cash savings account budget expense expenses income bills debt loan credit mortgage payment price cost salary rent spending purchase buy bargain wealth poverty finance financial investment retirement tax receipt scholarship fee allowance',
 health:'health wellness wellbeing illness sickness disease symptoms symptom pain ache headache fever cough injury wound doctor nurse hospital clinic appointment medicine medication treatment therapy therapist recovery sleep insomnia fatigue rest exercise fitness nutrition dentist diet',
 free_time:'hobby hobbies game games videogame gaming sport sports football soccer basketball swimming running cycling tennis badminton hiking camping climbing fishing reading book novel magazine podcast movie film cinema television show series music concert guitar piano drums singing dancing drawing painting art craft sculpture photography writing cooking baking gardening traveling travelling travel vacation holiday trip excursion park museum gallery collection',
 technology:'computer software hardware programming coding algorithm application app website browser internet network server database keyboard screen phone smartphone tablet laptop desktop robot robotics technology device gadget email message chat code developer engineering design data digital camera video',
 plans:'plan goal ambition dream hope aspiration target aim intention milestone deadline future tomorrow weekend next-year schedule agenda appointment preparation strategy objective priority opportunity possibility habit routine progress change transition adjustment choice decision option alternative dilemma tradeoff compromise',
 time:'day night morning afternoon evening week month year decade hour minute second weekend weekday today yesterday tomorrow duration past present future moment period season date anniversary birthday holiday interval history memory',
 place:'place location area region city town village county state province country continent street road building room office school shop store beach mountain island forest river lake ocean sea park garden airport station library restaurant cafe hotel hospital bank home',
 conflict:'argument disagreement conflict dispute quarrel fight misunderstanding tension friction confrontation criticism accusation blame insult abuse boundary rejection betrayal neglect pressure control disagreement resentment apology forgiveness reconciliation compromise',
 achievement:'success accomplishment achievement progress milestone breakthrough improvement victory result effort practice skill talent ability learning mastery growth challenge obstacle failure mistake setback error problem difficulty struggle opportunity solution',
 identity:'identity personality self worth confidence esteem values beliefs belief principle purpose meaning character reputation image impression culture tradition religion background heritage nationality perspective viewpoint opinion attitude preference interest passion motivation',
 communication:'conversation dialogue discussion message text email letter call question answer explanation reason response reaction comment remark reply feedback advice suggestion request demand instruction statement announcement speech presentation story detail example description complaint compliment opinion secret news rumor rumour promise agreement',
 nature:'animal plant tree flower grass forest jungle desert leaf root stem seed fruit vegetable soil earth rock mineral sand cloud wind thunder rain snow storm weather sun moon star sky water ocean river lake mountain hill valley beach island climate environment ecosystem habitat',
 transport:'vehicle car automobile sedan hatchback wagon truck lorry van bus coach bicycle bike motorcycle scooter train tram subway metro ferry ship boat yacht canoe kayak airplane aeroplane aircraft helicopter rocket spaceship spacecraft glider taxi road street highway railway station airport harbor harbour engine wheel wing sail rotor',
 food:'food meal breakfast brunch lunch dinner snack dessert soup salad sandwich bread rice noodle pasta cereal meat chicken beef pork fish egg cheese milk yogurt yoghurt fruit apple banana orange pear peach grape mango pineapple berry strawberry blueberry raspberry avocado tomato potato carrot onion garlic cucumber lettuce spinach broccoli bean pea lentil nut peanut almond walnut mushroom coffee tea juice water soda chocolate cake cookie biscuit ice-cream',
 animals:'animal mammal reptile bird fish amphibian insect arachnid dog puppy cat kitten horse pony cow calf bull sheep lamb goat pig horse donkey rabbit hare hamster rat mouse squirrel fox wolf bear lion tiger leopard cheetah elephant giraffe zebra rhinoceros hippo monkey ape gorilla chimpanzee whale dolphin seal bat kangaroo koala otter hedgehog platypus penguin eagle owl sparrow robin pigeon duck goose swan chicken hen rooster parrot ostrich flamingo snake lizard crocodile alligator turtle tortoise frog toad salamander shark trout salmon tuna goldfish butterfly moth bee wasp ant beetle mosquito dragonfly grasshopper spider scorpion octopus squid crab lobster shrimp',
 objects:'object thing item tool equipment material machine instrument furniture chair table desk bench sofa couch bed cabinet shelf cupboard wardrobe bookcase lamp light clock watch mirror window door wall floor ceiling roof bowl plate cup mug glass bottle jar box bag basket container pencil pen marker ruler eraser notebook paper book brush scissors hammer screwdriver wrench drill saw needle thread rope string cable wire cloth fabric leather wood stone metal plastic rubber ceramic glass steel iron copper aluminum aluminium gold silver bronze brass concrete brick',
 // verb classes; each base will generate inflected forms
 criticism:'criticize criticise judge condemn fault disparage belittle ridicule mock blame accuse scold reprimand reproach insult demean humiliate dismiss invalidate devalue disapprove',
 assistance:'help assist support encourage reassure comfort guide teach coach mentor advise counsel protect defend rescue aid lift nurture care praise applaud congratulate celebrate thank appreciate',
 antagonism:'argue quarrel fight confront oppose disagree object protest retaliate threaten intimidate harass bully pressure manipulate coerce control dominate interrupt ignore neglect abandon reject exclude ostracize ostracise betray deceive lie cheat gossip complain',
 communication_verb:'say tell ask answer reply respond explain describe mention discuss talk speak chat converse call email text write read clarify elaborate report announce declare state note remark suggest recommend propose promise agree admit confess apologize apologise forgive thank warn reassure',
 cognition:'think believe know understand realize realise notice recognize recognise remember recall forget imagine suppose assume suspect doubt wonder consider contemplate reflect ponder conclude infer reason decide choose plan intend expect predict anticipate hope wish dream learn discover identify compare evaluate analyze analyse assess explore interpret question',
 action:'do make create build construct develop design produce generate perform execute finish complete begin start stop continue try attempt practice practise improve achieve succeed fail struggle overcome adapt change grow move travel visit return arrive leave enter exit walk run jump sit stand stay sleep rest wake eat drink cook bake drive ride fly swim cycle read draw paint play work study teach learn buy sell pay save spend earn give take bring carry send receive find lose meet see hear watch listen observe touch hold keep wait open close turn push pull raise lower put set get reach use manage organize organise repair fix clean wash help',
 feeling_verb:'feel experience enjoy love like prefer dislike hate detest adore appreciate admire desire want need miss fear worry dread regret resent envy trust distrust care value cherish respect',
 social_verb:'meet greet welcome invite visit join include introduce befriend date marry separate divorce connect bond share collaborate cooperate support depend rely avoid withdraw isolate reject accept',
 change_verb:'change improve worsen increase decrease rise fall grow shrink expand reduce develop decline improve evolve adjust adapt transform become remain return restore recover replace switch move relocate',
 possession_verb:'have own possess belong contain hold include lack acquire obtain receive inherit borrow lend give take lose gain retain keep',
 movement_verb:'walk run jog sprint crawl climb swim fly sail drive ride cycle travel commute journey arrive depart enter exit cross approach descend ascend turn rotate move stop park navigate',
 // properties
 size:'large big huge enormous gigantic massive immense giant tiny small little miniature compact modest medium average enormous colossal',
 quality:'good great excellent wonderful fantastic superb brilliant perfect outstanding exceptional impressive fine satisfactory adequate acceptable poor bad awful terrible horrible dreadful disappointing mediocre inferior superior better worse best worst',
 temperament:'kind generous thoughtful considerate friendly polite gentle patient honest reliable trustworthy respectful helpful caring empathetic sympathetic understanding rude selfish cruel harsh impatient dishonest unreliable arrogant mean unfair stubborn supportive strict demanding critical controlling dismissive tolerant',
 difficulty:'easy simple straightforward effortless manageable difficult hard challenging complicated complex demanding impossible tricky confusing overwhelming intricate',
 temperature:'hot warm cool cold freezing icy chilly lukewarm',
 speed:'fast rapid quick swift speedy slow sluggish steady',
 shape:'round circular square rectangular triangular curved flat straight narrow broad wide tall short long deep shallow thick thin',
 color:'red orange yellow green blue purple violet pink brown white black grey gray cyan magenta turquoise navy beige gold silver',
 material_property:'hard soft solid liquid gaseous flexible rigid brittle durable fragile strong weak heavy light transparent opaque translucent waterproof absorbent smooth rough sharp blunt',
 abstract_property:'mortal immortal aquatic terrestrial edible poisonous domestic wild human-made recyclable biodegradable electronic mechanical important essential necessary optional useful useless possible impossible likely unlikely certain uncertain fair unfair true false real imaginary physical abstract public private personal shared safe dangerous risky reliable unreliable available unavailable familiar unfamiliar new old recent ancient',
 comparative:'older younger taller shorter bigger smaller heavier lighter faster slower earlier later nearer farther higher lower warmer colder cheaper costlier longer stronger weaker better worse',
 // adverbs, particles and function words
 frequency:'always usually often frequently regularly continually constantly repeatedly sometimes occasionally rarely seldom never',
 intensity:'very really extremely particularly quite rather somewhat slightly deeply terribly incredibly awfully absolutely completely totally enormously highly barely almost nearly enough too',
 manner:'quickly slowly gently carefully easily deliberately awkwardly quietly loudly silently suddenly gradually naturally honestly reluctantly eagerly willingly calmly anxiously angrily happily sadly patiently nervously firmly politely respectfully',
 temporal:'now then recently lately already still yet soon afterwards afterward before after eventually finally initially once today yesterday tomorrow tonight next earlier later previously formerly currently meanwhile subsequently immediately',
 epistemic:'maybe perhaps possibly probably certainly definitely apparently presumably supposedly seemingly undoubtedly actually really clearly reportedly allegedly',
 place_adv:'here there nearby somewhere anywhere everywhere nowhere inside outside upstairs downstairs away forward backward back home',
 pronoun:'i me my mine myself you your yours yourself he him his himself she her hers herself it its itself we us our ours ourselves they them their theirs themselves who whom whose what which',
 determiner:'a an the this that these those some any every each all both either neither no many much few several most another other enough such',
 auxiliary:'am is are was were be been being have has had do does did can could may might must shall should will would',
 conjunction:'and or but nor yet so because although though while whereas unless if when whenever since until before after as than whether',
 preposition:'of to from in on at by for with without about against between among through across along around beside behind beyond under above below over into onto upon near toward towards within during despite except',
 question:'how why when where what which who whom whose',
 interjection:'hi hello hey goodbye bye yes yeah yep nope no okay ok alright wow oh ah huh hmm um thanks please sorry',
 number:'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth sixth seventh eighth ninth tenth'
};
const adjectiveGroups = new Set('joy sadness worry fear anger frustration stress fatigue loneliness shame guilt disappointment confusion excitement pride relief gratitude hope affection calm boredom jealousy grief hurt disgust surprise admiration distrust interest size quality temperament difficulty temperature speed shape color material_property abstract_property comparative'.split(' '));
const verbGroups=new Set('criticism assistance antagonism communication_verb cognition action feeling_verb social_verb change_verb possession_verb movement_verb'.split(' '));
const emotionGroups=new Set('joy sadness worry fear anger frustration stress fatigue loneliness shame guilt disappointment confusion excitement pride relief gratitude hope affection calm boredom jealousy grief hurt disgust surprise admiration distrust interest'.split(' '));
const domainGroups=new Set('employment education family friendship romance home money health free_time technology plans time place conflict achievement identity communication nature transport food animals objects'.split(' '));
const adverbGroups=new Set('frequency intensity manner temporal epistemic place_adv'.split(' '));
const irregular={
be:['am','is','are','was','were','been','being'],have:['has','had','having'],do:['does','did','done','doing'],go:['goes','went','gone','going'],get:['gets','got','gotten','getting'],make:['makes','made','making'],take:['takes','took','taken','taking'],give:['gives','gave','given','giving'],see:['sees','saw','seen','seeing'],say:['says','said','saying'],tell:['tells','told','telling'],think:['thinks','thought','thinking'],feel:['feels','felt','feeling'],know:['knows','knew','known','knowing'],understand:['understands','understood','understanding'],find:['finds','found','finding'],lose:['loses','lost','losing'],meet:['meets','met','meeting'],leave:['leaves','left','leaving'],come:['comes','came','coming'],run:['runs','ran','running'],sit:['sits','sat','sitting'],stand:['stands','stood','standing'],sleep:['sleeps','slept','sleeping'],eat:['eats','ate','eaten','eating'],drink:['drinks','drank','drunk','drinking'],buy:['buys','bought','buying'],sell:['sells','sold','selling'],pay:['pays','paid','paying'],bring:['brings','brought','bringing'],send:['sends','sent','sending'],hear:['hears','heard','hearing'],read:['reads','read','reading'],write:['writes','wrote','written','writing'],draw:['draws','drew','drawn','drawing'],drive:['drives','drove','driven','driving'],fly:['flies','flew','flown','flying'],swim:['swims','swam','swum','swimming'],ride:['rides','rode','ridden','riding'],choose:['chooses','chose','chosen','choosing'],forget:['forgets','forgot','forgotten','forgetting'],grow:['grows','grew','grown','growing'],become:['becomes','became','becoming'],begin:['begins','began','begun','beginning'],keep:['keeps','kept','keeping'],hold:['holds','held','holding'],hurt:['hurts','hurt','hurting'],fight:['fights','fought','fighting'],win:['wins','won','winning'],teach:['teaches','taught','teaching'],learn:['learns','learned','learnt','learning'],dream:['dreams','dreamed','dreamt','dreaming'],speak:['speaks','spoke','spoken','speaking'],break:['breaks','broke','broken','breaking'],fall:['falls','fell','fallen','falling'],rise:['rises','rose','risen','rising'],lie:['lies','lied','lying','lay','lain'],cut:['cuts','cut','cutting'],put:['puts','put','putting'],set:['sets','set','setting'],stop:['stops','stopped','stopping'],plan:['plans','planned','planning'],try:['tries','tried','trying'],worry:['worries','worried','worrying'],prefer:['prefers','preferred','preferring'],study:['studies','studied','studying'],build:['builds','built','building'],forget:['forgets','forgot','forgotten','forgetting'],lead:['leads','led','leading'],forgive:['forgives','forgave','forgiven','forgiving'],lend:['lends','lent','lending'],withdraw:['withdraws','withdrew','withdrawn','withdrawing'],overcome:['overcomes','overcame','overcoming'],bear:['bears','bore','borne','bearing'],catch:['catches','caught','catching'],hang:['hangs','hung','hanging'],wear:['wears','wore','worn','wearing']
};
const irregularPlural={children:'child',people:'person',men:'man',women:'woman',teeth:'tooth',feet:'foot',mice:'mouse',geese:'goose',oxen:'ox',leaves:'leaf',wives:'wife',knives:'knife',wolves:'wolf',shelves:'shelf',fish:'fish',sheep:'sheep',deer:'deer'};
const lex=Object.create(null);
function insert(word,lemma,pos,group,form='base'){if(!word)return;const entry=lex[word]||(lex[word]=[]);if(!entry.some(e=>e.lemma===lemma&&e.pos===pos&&e.group===group&&e.form===form))entry.push({lemma,pos,group,form});}
function third(w){return /[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/(s|x|z|ch|sh|o)$/.test(w)?w+'es':w+'s'}
function inflect(w){return [third(w),w.endsWith('e')?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed',w.endsWith('ie')?w.slice(0,-2)+'ying':w.endsWith('e')&&!w.endsWith('ee')?w.slice(0,-1)+'ing':w+'ing']}
for(const [group,words] of Object.entries(groups)){const pos=adjectiveGroups.has(group)?'ADJ':verbGroups.has(group)?'VERB':domainGroups.has(group)?'NOUN':adverbGroups.has(group)?'ADV':({pronoun:'PRON',determiner:'DET',auxiliary:'AUX',conjunction:'CONJ',preposition:'PREP',question:'WH',interjection:'INTJ',number:'NUM'}[group]||'NOUN');for(const w of words.split(/\s+/)){insert(w,w,pos,group);if(pos==='VERB'){const forms=irregular[w]||inflect(w);forms.forEach((f,i)=>insert(f,w,pos,group,i===0?'present-3sg':f.endsWith('ing')?'progressive':'past/participle'));}if(pos==='NOUN'&&!/s$/.test(w)){insert(third(w),w,pos,group,'plural');}}}
for(const [lemma,forms] of Object.entries(irregular)){insert(lemma,lemma,'VERB','action');for(const f of forms)insert(f,lemma,'VERB','action',f.endsWith('ing')?'progressive':f===forms[0]?'present-3sg':'past/participle')}
for(const [w,lemma] of Object.entries(irregularPlural))insert(w,lemma,'NOUN','objects','plural');
const contractions={"i'm":"i am","i've":"i have","i'll":"i will","i'd":"i would","you're":"you are","you've":"you have","you'll":"you will","you'd":"you would","he's":"he is","she's":"she is","it's":"it is","that's":"that is","we're":"we are","they're":"they are","we've":"we have","they've":"they have","can't":"can not","cannot":"can not","won't":"will not","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","haven't":"have not","hasn't":"has not","hadn't":"had not","couldn't":"could not","wouldn't":"would not","shouldn't":"should not","mustn't":"must not","there's":"there is","here's":"here is","what's":"what is","who's":"who is","where's":"where is","let's":"let us"};
function tokenize(input){const raw=input.replace(/[’‘]/g,"'").match(/[\p{L}]+(?:[-'][\p{L}]+)*|\d+(?:\.\d+)?|[^\s]/gu)||[];const out=[];for(const orig of raw){const w=orig.toLowerCase();if(contractions[w])for(const x of contractions[w].split(' '))out.push({word:x,original:x,expandedFrom:orig});else out.push({word:w,original:orig});}return out;}
function choose(token,prev,next,index){const w=token.word;if(!/[\p{L}\d]/u.test(w))return {lemma:w,pos:'PUNCT',group:'punctuation'};if(/^\d/.test(w))return{lemma:w,pos:'NUM',group:'number'};if(w==='not'||w==='never')return{lemma:w,pos:'ADV',group:'negation'};const external=root.ElizaLexicon;const options=lex[w]||external?.parserEntries(w)||[];if(options.length){let scores=options.map(o=>{let s=1;if(index===0&&o.pos==='WH')s+=6;if(o.pos==='AUX')s+=4;if(o.pos==='VERB'&&['to','can','could','will','would','should','may','might','must','do','does','did','not','i','we','you','they','he','she','it'].includes(prev?.word))s+=8;if(o.pos==='NOUN'&&['a','an','the','my','your','his','her','our','their','some','many','all','every','each','this','that'].includes(prev?.word))s+=9;if(o.pos==='ADJ'&&['am','is','are','was','were','feel','felt','seem','seems','become','became','very','really','quite','too','so','not'].includes(prev?.word))s+=8;if(o.pos==='VERB'&&/ing$/.test(w)&&['am','is','are','was','were','been'].includes(prev?.word))s+=10;if(o.pos==='NOUN'&&next&&['is','are','was','were','has','have','had'].includes(next.word))s+=5;if(o.pos==='VERB'&&o.group!=='action')s+=1;return [s,o]});scores.sort((a,b)=>b[0]-a[0]);return scores[0][1];}
if(/n't$/.test(w))return{lemma:w,pos:'ADV',group:'negation'};if(/ly$/.test(w))return{lemma:w,pos:'ADV',group:'unknown'};if(/ing$/.test(w))return{lemma:w.slice(0,-3),pos:'VERB',group:'unknown',form:'progressive'};if(/ed$/.test(w))return{lemma:w.slice(0,-2),pos:'VERB',group:'unknown',form:'past/participle'};if(/^(?:un|in)[a-z]+able$|(?:ful|less|ous|ive|able|ible|ish|al)$/.test(w))return{lemma:w,pos:'ADJ',group:'unknown'};if(/^[A-Z][a-z]/.test(token.original))return{lemma:w,pos:'PROPN',group:'unknown'};return{lemma:w,pos:'UNKNOWN',group:'unknown'};}
function tag(input){const ts=tokenize(input);const tagged=ts.map((t,i)=>({...t,...choose(t,ts[i-1],ts[i+1],i)}));const meaningful=tagged.filter(t=>t.pos!=='PUNCT');const start=meaningful[0]?.pos==='WH'?meaningful[1]:meaningful[0];const end=meaningful.at(-1);if(start&&end&&['am','is','are','was','were'].includes(start.word)&&end.pos==='VERB'&&end.form==='past/participle'){const adjective=(lex[end.word]||[]).find(e=>e.pos==='ADJ');if(adjective)Object.assign(end,adjective);}return tagged;}
function phrase(ts){return ts.map(t=>t.original).join(' ').replace(/\s+([,.!?;:])/g,'$1').trim();}
function splitClauses(tokens){let out=[],current=[],connector=null;for(let i=0;i<tokens.length;i++){const t=tokens[i];const rest=tokens.slice(i+1);if(i===0&&['although','though','if','when','because','since','while','unless'].includes(t.word)){connector=t.word;continue;}const boundary=(t.word===','&&['although','though','if','when','because','since','while','unless'].includes(connector)&&rest.some(x=>['VERB','AUX'].includes(x.pos)))||['.','?','!',';'].includes(t.word)||(['but','because','although','though','whereas','while','unless','if','so','since','when','then','and','or'].includes(t.word)&&current.length>1&&rest.some(x=>['VERB','AUX'].includes(x.pos))&& (t.word!=='and'&&t.word!=='or'||rest.slice(0,4).some(x=>['PRON','NOUN','PROPN','DET'].includes(x.pos))));if(boundary){if(current.length)out.push({tokens:current,connector});current=[];connector=t.pos==='PUNCT'?null:t.word;}else if(!['.', '?','!',';',','].includes(t.word))current.push(t);}if(current.length)out.push({tokens:current,connector});return out;}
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

/* Finite symbolic inference. Open-world semantics: no proof is not a proof of falsehood.
   Statements are assertions supplied by user or a small, curated general knowledge base. */
(function(root){
'use strict';
const lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const tidy=s=>s.trim().replace(/[?.!;]+$/,'').trim();
const normalize=s=>tidy(s).toLowerCase().replace(/^(?:the|a|an|some)\s+/,'').replace(/\s+/g,' ');
const noun=s=>lang.singular(normalize(s));
const atom=s=>normalize(s).replace(/^(?:my|your)\s+/,'');
const key=(s,p,o,n=false)=>JSON.stringify([s,p,o,!!n]);
const relations={
 'older than':{inverse:'younger than',transitive:true},'younger than':{inverse:'older than',transitive:true},'larger than':{inverse:'smaller than',transitive:true},'smaller than':{inverse:'larger than',transitive:true},'bigger than':{alias:'larger than'},'taller than':{inverse:'shorter than',transitive:true},'shorter than':{inverse:'taller than',transitive:true},'heavier than':{inverse:'lighter than',transitive:true},'lighter than':{inverse:'heavier than',transitive:true},'faster than':{inverse:'slower than',transitive:true},'slower than':{inverse:'faster than',transitive:true},'before':{inverse:'after',transitive:true},'after':{inverse:'before',transitive:true},'above':{inverse:'below',transitive:true},'below':{inverse:'above',transitive:true},'inside':{inverse:'contains',transitive:true},'in':{alias:'inside'},'contains':{inverse:'inside',transitive:true},'part of':{inverse:'has part',transitive:true},'has part':{inverse:'part of',transitive:true},'parent of':{inverse:'child of'},'child of':{inverse:'parent of'},'sibling of':{symmetric:true},'married to':{symmetric:true},'similar to':{symmetric:true},'next to':{symmetric:true},'connected to':{symmetric:true},'equal to':{symmetric:true,transitive:true},'ancestor of':{inverse:'descendant of',transitive:true},'descendant of':{inverse:'ancestor of',transitive:true}
};
const relationRe=Object.keys(relations).sort((a,b)=>b.length-a.length).join('|');
const rel=p=>relations[p]?.alias||p;
function make(s,p,o,neg=false,scope='individual',source=''){return {s,p,o,neg:!!neg,scope,source};}
const base=[];
const add=(s,p,o,n=false)=>base.push(make(s,p,o,n,'class','Built-in concept: '+s+' '+(n?'not ':'')+p+' '+o));
const categories={
 mammal:'dog cat wolf fox horse cow sheep goat lion tiger elephant giraffe zebra mouse rat rabbit bat whale dolphin seal bear monkey ape gorilla human kangaroo koala otter platypus pig rhinoceros hippopotamus deer squirrel',
 bird:'robin eagle owl sparrow pigeon duck goose swan chicken parrot penguin ostrich flamingo hawk falcon raven crow',
 reptile:'snake lizard crocodile alligator turtle tortoise gecko iguana',
 amphibian:'frog toad salamander newt',
 fish:'shark trout salmon tuna goldfish carp cod bass',
 insect:'ant bee wasp butterfly moth beetle mosquito dragonfly grasshopper fly',
 arachnid:'spider scorpion tick mite',
 crustacean:'crab lobster shrimp prawn',
 mollusk:'octopus squid snail clam oyster mussel',
 animal:'mammal bird reptile amphibian fish insect arachnid crustacean mollusk',
 plant:'tree flower grass shrub fern moss cactus',
 tree:'oak pine maple birch willow palm cedar spruce',
 flower:'rose tulip daisy lily orchid sunflower lotus',
 vehicle:'car truck lorry bus van bicycle motorcycle scooter train tram airplane aircraft helicopter rocket spaceship boat ship ferry canoe kayak yacht',
 aircraft:'airplane helicopter glider jet',
 boat:'canoe kayak yacht ferry',
 instrument:'guitar piano violin cello flute trumpet clarinet saxophone drum harp harmonica ukulele',
 fruit:'apple pear banana orange mango pineapple peach grape strawberry blueberry raspberry lemon lime watermelon',
 vegetable:'carrot potato onion broccoli lettuce spinach cucumber cabbage celery cauliflower',
 food:'fruit vegetable bread rice pasta soup cheese egg meat salad',
 material:'wood steel iron copper aluminum aluminium plastic glass textile leather rubber ceramic paper concrete brick stone gold silver',
 metal:'steel iron copper aluminum aluminium gold silver bronze brass',
 tool:'hammer screwdriver wrench drill saw scissors pliers chisel spanner',
 furniture:'chair table desk sofa bed shelf cupboard wardrobe bench cabinet',
 shape:'circle triangle square rectangle polygon ellipse',
 polygon:'triangle square rectangle pentagon hexagon octagon',
 rectangle:'square',
 sport:'football soccer basketball badminton tennis swimming cycling running rugby hockey volleyball cricket baseball',
 game:'chess checkers sudoku poker scrabble',
 activity:'sport game reading writing painting cooking gardening singing dancing drawing photography',
 occupation:'teacher engineer doctor nurse artist musician driver carpenter chef electrician programmer scientist researcher pilot',
 device:'computer smartphone phone laptop tablet camera television radio printer',
 computer:'laptop desktop server tablet',
 organ:'heart lung liver kidney brain stomach skin',
 body_part:'organ arm leg hand foot head finger toe nose ear eye mouth',
 building:'house school hospital library museum office factory shop hotel',
 dwelling:'house apartment flat cottage bungalow',
 landform:'mountain hill valley island peninsula desert canyon plateau',
 waterbody:'river lake ocean sea pond stream',
 celestial_body:'star planet moon asteroid comet',
 star:'sun',
 planet:'mercury venus earth mars jupiter saturn uranus neptune',
 continent:'asia africa europe antarctica australia',
 living_thing:'animal plant fungus bacterium',
 fungus:'mushroom yeast',
 artifact:'vehicle device tool furniture instrument building'
};
for(const [parent,children] of Object.entries(categories))for(const child of children.split(' '))if(child!==parent)add(child,'isa',parent.replace(/_/g,' '));
for(const [s,properties] of Object.entries({mammal:['warm-blooded','vertebrate'],bird:['warm-blooded','vertebrate'],fish:['vertebrate'],reptile:['vertebrate'],amphibian:['vertebrate'],insect:['invertebrate'],arachnid:['invertebrate'],crustacean:['invertebrate'],mollusk:['invertebrate'],triangle:['three-sided'],square:['four-sided','equal-sided'],rectangle:['four-sided'],circle:['round'],metal:['material'],wood:['material'],penguin:['flightless'],ostrich:['flightless']}))for(const p of properties)add(s,'property',p);
for(const [s,o] of [['bird','feathers'],['mammal','backbone'],['fish','gills'],['insect','six legs'],['arachnid','eight legs'],['bicycle','two wheels'],['triangle','three sides'],['square','four sides'],['rectangle','four sides'],['plant','cells'],['animal','cells']])add(s,'has',o);
for(const [s,o] of [['fish','swim'],['dolphin','swim'],['whale','swim'],['penguin','swim'],['bat','fly'],['eagle','fly'],['sparrow','fly'],['airplane','fly'],['helicopter','fly'],['bicycle','roll'],['boat','float'],['train','travel on rails']])add(s,'can',o);
for(const [s,p,o] of [['penguin','can','fly'],['ostrich','can','fly'],['dog','isa','reptile'],['cat','isa','reptile'],['bird','isa','mammal'],['mammal','isa','bird'],['fish','isa','mammal'],['insect','isa','vertebrate'],['square','isa','circle'],['triangle','isa','rectangle']])add(s,p,o,true);
function explainFact(f){const a=f.s[0].toUpperCase()+f.s.slice(1);const article=/^[aeiou]/i.test(f.o)?'an':'a';if(f.p==='isa')return a+(f.neg?' is not ':' is ')+article+' '+f.o;if(f.p==='has')return a+(f.neg?' does not have ':' has ')+f.o;if(f.p==='can')return a+(f.neg?' cannot ':' can ')+f.o;if(f.p==='property')return a+(f.neg?' is not ':' is ')+f.o;return a+(f.neg?' is not ':' is ')+f.p+' '+f.o;}
function parseStatement(raw,controlled=false){
 let t=tidy(raw).replace(/[’‘]/g,"'");let m;
 // Variable-based conditionals with up to three premises. The antecedents are matched together.
 const conditional=t.match(/^if\s+(.+?),?\s+then\s+(.+)$/i);
 if(conditional){
  function predicate(x){const m=tidy(x).match(/^(?:x|it|they|something|someone|that thing|that person)\s+(is|are|has|have|can|cannot|can't)\s+(not\s+)?(.+)$/i);if(!m)return null;const v=m[1].toLowerCase(),obj=m[3];const p=/^can/.test(v)?'can':/^ha/.test(v)?'has':/^(?:a|an)\s+/i.test(obj)?'isa':'property';return {p,o:p==='isa'?noun(obj):normalize(obj),neg:!!m[2]||/not|can't/.test(v)};}
  const conditions=conditional[1].split(/\s+and\s+(?=(?:x|it|they|something|someone)\s+)/i).map(predicate);const conclusion=predicate(conditional[2]);
  if(conditions.length<=3&&conditions.every(Boolean)&&conclusion)return {...make(conditions.map(x=>x.p+':'+(x.neg?'not ':'')+x.o).join(' & '),'implies',conclusion.p+':'+(conclusion.neg?'not ':'')+conclusion.o,false,'rule',raw),conditions,conclusion};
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
 learn(f){if(!f||!f.s||!f.o||f.s.length>100||f.o.length>150)return false;if(this.user.some(x=>this.id(x)===this.id(f)))return true;this.user.push(f);this.user=this.user.slice(-250);return true;}
 // Forward chain on reachable terms rather than entire ontology. Stores shortest proof per fact.
 closure(subject,options={}){
  const index=new Map();for(const f of this.facts()){if(!index.has(f.s))index.set(f.s,[]);index.get(f.s).push(f);}
  const map=new Map(),queue=[];
  const add=(f,proof)=>{const k=key(f.s,f.p,f.o,f.neg);if(map.has(k)||map.size>=1200)return;const entry={...f,proof};map.set(k,entry);queue.push(entry);};
  for(const f of index.get(subject)||[])if(!options.classOnly||f.scope==='class')add(f,[f.source]);
  // Inverse/symmetric facts, direct parent -> ancestor relation, then transitive extension.
  const fs=this.facts();
  for(const f of fs)if(f.o===subject&&!f.neg&&relations[f.p]&&(relations[f.p].inverse||relations[f.p].symmetric)){
    const p=relations[f.p].inverse||f.p;add(make(subject,p,f.s,false,'individual'),[f.source,'Inverse/symmetry: '+p+' '+f.s]);}
  for(let qi=0;qi<queue.length&&qi<1200;qi++){
   const e=queue[qi];for(const r of fs.filter(x=>x.scope==='rule'&&Array.isArray(x.conditions)&&x.conclusion)){
    const satisfied=r.conditions.map(c=>map.get(key(subject,c.p,c.o,c.neg)));
    if(satisfied.every(Boolean)){const c=r.conclusion;add(make(subject,c.p,c.o,c.neg,'individual'),[...new Set(satisfied.flatMap(a=>a.proof)),r.source,'Modus ponens: all '+r.conditions.length+' premise(s) satisfied']);}
   }if(e.neg)continue;
   if(e.p==='isa'){
    for(const f of index.get(e.o)||[])if(f.scope==='class'&&['isa','property','has','can'].includes(f.p))add(make(subject,f.p,f.o,f.neg,e.scope),[...e.proof,f.source,'Class inheritance: '+e.o+' ⇒ '+f.p+' '+f.o]);
   }
   if(e.p==='parent of'||e.p==='child of')add(make(subject,e.p==='parent of'?'ancestor of':'descendant of',e.o,false,'individual'),[...e.proof,'Parent/child implies ancestor/descendant']);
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
    const filtered=facts.filter(f=>!f.neg&&(q.p==='describe'?['isa','property','has','can'].includes(f.p):f.p===q.p.replace('-list','')));
    if(!filtered.length)return {status:'unknown',text:"I don't have a definition or applicable fact for “"+target+"” in my knowledge base.",proof:[]};
    const unique=[];for(const f of filtered)if(!unique.some(x=>x.p===f.p&&x.o===f.o))unique.push(f);
    const chosen=unique.slice(0,12);const pieces=chosen.map(f=>({isa:'belongs to '+f.o,property:'is '+f.o,has:'has '+f.o,can:'can '+f.o}[f.p]));return {status:'known',text:'According to my knowledge base, '+target+' '+pieces.join('; ')+'.',proof:chosen.map(f=>({conclusion:explainFact(f),steps:f.proof}))};
   }
   let yes=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg===!!q.neg),no=facts.find(f=>f.p===q.p&&f.o===q.o&&f.neg!==!!q.neg);
   const strict=/^(?:older|younger|larger|smaller|taller|shorter|heavier|lighter|faster|slower) than$|^(?:before|after|above|below)$/;
   if(strict.test(q.p)){const opposite=facts.find(f=>f.p===relations[q.p]?.inverse&&f.o===q.o&&!f.neg);if(opposite){const neg={...make(q.s,q.p,q.o,true,'individual'),proof:[...opposite.proof,'Asymmetry: '+opposite.p+' excludes '+q.p]};if(q.neg&&!yes)yes=neg;else if(!q.neg&&!no)no=neg;}}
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

/* Compositional language + proof engine layered over ELIZA's original conversation modes. */
(function(root){
'use strict';
const Lex=typeof module!=='undefined'?require('./lexicon.js'):root.ElizaLexicon;
const Lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const Logic=typeof module!=='undefined'?require('./logic.js'):root.ElizaLogic;
const Symbolic=typeof module!=='undefined'?require('./symbolic.js').SymbolicEliza:root.SymbolicEliza;
const risk=/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\b/i;
const emotionQuestions={
joy:['What is making that moment feel so positive?','What would you like to carry forward from that experience?'],sadness:['What has been weighing on you most?','When is that feeling particularly noticeable?'],worry:['What feels uncertain about the situation?','What outcome are you most concerned about?'],fear:['What are you afraid might happen?','Is there something specific that brings that fear up?'],anger:['What happened that left you feeling like that?','What part of the situation feels unfair?'],frustration:['What is getting in your way?','What would make the situation easier?'],stress:['Which of the pressures feels most urgent to you?','What is taking most of your energy?'],fatigue:['What has been taking up your energy?','How has that been affecting your day?'],loneliness:['What kind of connection are you missing?','When does that feeling tend to be most noticeable?'],shame:['What makes that hard to talk about?','How would you look at this if it happened to someone else?'],guilt:['What are you holding yourself responsible for?','What do you wish had gone differently?'],disappointment:['What had you hoped would happen instead?','Which part of that was particularly disappointing?'],confusion:['Which part feels unclear?','What possibilities have you considered?'],excitement:['What are you looking forward to most?','What makes this so exciting?'],pride:['What went into getting to this point?','What are you most pleased about?'],relief:['What has changed to bring that relief?','What feels different now?'],gratitude:['What has made that particularly meaningful to you?','How would you describe what you appreciate?'],hope:['What are you hoping will change?','What makes that possibility important?'],affection:['What is it that you value about that connection?','How did that feeling develop?'],calm:['What contributes to feeling calmer?','What would help that feeling continue?'],boredom:['What would you find more engaging?','What seems to be missing from your routine?'],jealousy:['What matters most to you about that situation?','What do you think is behind that feeling?'],grief:['What would you like to share about what you have lost?','What has been most difficult about that loss?'],hurt:['What felt hurtful about the experience?','What would you want the other person to understand?'],disgust:['What about that troubles you most?','What led you to react that way?'],surprise:['What did you expect to happen instead?','What was the most unexpected part?'],admiration:['What did you find most impressive?','How has that influenced your perspective?'],distrust:['What has made trust difficult in that situation?','What would help you feel more certain?'],interest:['What is it about that subject that draws your attention?','What would you like to understand about it?']
};
const domains={
employment:['What is the main challenge at work?','What part of your work would you most like to change?'],education:['What aspect of learning or school is on your mind?','What would help you understand the situation better?'],family:['What does that family relationship mean to you?','What would you like your family to understand?'],friendship:['What do you value most in that friendship?','How has your relationship changed over time?'],romance:['What matters most to you in that relationship?','What has changed between you?'],home:['What is important to you about your home situation?','How does that affect your day-to-day life?'],money:['What is the main concern behind that?','Which part of that situation feels most uncertain?'],health:['What is the main thing on your mind about that?','Is that something you have been able to discuss with a qualified professional?'],free_time:['What draws you to that activity?','What do you enjoy most about it?'],technology:['What interests you about that technology?','What are you trying to achieve with it?'],plans:['What matters most to you as you consider that plan?','What might stand in the way?'],time:['How has your perspective changed over time?','What stands out to you about that period?'],place:['What does that place mean to you?','What do you particularly remember about it?'],conflict:['What would you most like the other person to understand?','How do you usually respond in that situation?'],achievement:['What did you learn from that experience?','What do you consider the most important part?'],identity:['How does that fit with the way you see yourself?','Which of your values feels most relevant?'],communication:['What would you like to have understood differently?','What do you think was the main point of that conversation?'],nature:['What interests you about that?','What experiences have you had with it?'],transport:['What do you find interesting about it?','What would you like to explore about that?'],food:['What do you enjoy about that?','Does it bring anything particular to mind?'],animals:['What is your experience with that animal?','What interests you about it?'],objects:['What about it is important to you?','How does it fit into what you are doing?']
};
const sensitive=/\b(?:medication|diagnos(?:is|e)|symptom|treatment|drug|dosage|dose|disease|legal|tax|invest(?:ment|ing)|stock|suicid|weapon|bomb|kill|hurt|abuse|password)\b/i;
const personal=/\b(?:my|i|me|mine|you|your|our|we|us)\b/i;
class AdvancedEliza extends Symbolic{
 constructor(mode='reflection',mem={}){super(mode,mem);this.logic=new Logic.LogicEngine(mem.logic);this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 snapshot(){return {...super.snapshot(),logic:this.logic.snapshot()};}
 deleteMemory(){super.deleteMemory();this.logic.clear();this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 forget(kind,id){if(kind==='logic')this.logic.remove(id);else super.forget(kind,id);}
 reply(raw){
  const t=raw.trim();if(!t)return 'Take your time.';
  if(risk.test(t)||this.mode==='classic')return super.reply(t);
  const language=Lang.analyze(t);
  const explicit=/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i.test(t),body=explicit?t.replace(/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i,''):t;
  const logicMode=this.mode==='logic';
  const finish=(rule,response,why,proof=[],extra={})=>{this.turn++;this.trace={turn:this.turn,rule,why,analysis:{text:t,frames:[],topics:language.domains,affects:language.emotions},language,proof,candidates:[],response,...extra};this.recent.push(response);this.recent=this.recent.slice(-12);this.lastInput=t;return response;};
  if(/^(?:why|how)\s+(?:do you know|did you conclude|did you infer|is that true|is that false|does that follow)/i.test(t)&&this.lastLogicResult){const proof=this.lastLogicResult.proof||[];if(proof.length)return finish('proof-explanation',proof.map(p=>p.conclusion+': '+p.steps.join(' → ')).join('\n'),'Replayed the evidence trail from the previous logical answer.',proof);return finish('proof-unknown','There is no proof for my previous answer. My knowledge base did not contain enough information.','The previous result was undetermined.');}
  const ar=Logic.arithmetic(body);
  if(ar&&!sensitive.test(body))return finish('arithmetic',ar.text,'Recursive expression grammar; evaluated numeric operators without code execution.',ar.proof);
  // User-taught word definitions retain priority over the external dictionary.
  const taughtMatch=t.match(/^what (?:does|is) ["“]?([\w -]{1,40}?)["”]?(?: mean)?[?!.]*$/i);
  const taught=taughtMatch&&Object.hasOwn(this.glossary,taughtMatch[1].trim().toLowerCase());
  if(!taught&&Lex&&!sensitive.test(t)){const answer=Lex.command(body);if(answer)return finish('offline-knowledge',answer.text,'Deterministic lookup in bundled WordNet or Wikidata data.',answer.proof||[]);}
  const query=Logic.parseQuery(body);
  const known=query&&this.logic.facts().some(f=>f.s===query.s||f.s===query.originalSubject||f.o===query.s);
  if(query&&(logicMode||explicit||known&&!personal.test(t)||Lex&&query.p==='isa'&&!personal.test(t)||Lex&&query.p==='describe'&&!personal.test(t)&&Lex.lookup(query.s).length)&&!sensitive.test(t)&&!/^what do you remember/i.test(t)&&!/^(?:what is eliza|what are you|what is my )/i.test(t)){
    let result=this.logic.query(query);
    if(Lex&&result.status==='unknown'&&query.p==='isa'&&!query.neg){
      const q=Lex.taxonomy(query.originalSubject||query.s,query.o);if(q)result={status:'true',...q};
      else{const facts=this.logic.closure(query.originalSubject||query.s).filter(f=>f.p==='isa'&&!f.neg);for(const f of facts){const derived=Lex.taxonomy(f.o,query.o);if(derived){result={status:'true',text:'According to your asserted class membership and WordNet: '+(query.originalSubject||query.s)+' is a type of '+query.o+'.',proof:[{conclusion:(query.originalSubject||query.s)+' is a '+query.o,steps:[...f.proof,...derived.proof[0].steps]}]};break;}}}
    }
    if(Lex&&result.status==='unknown'&&query.p==='describe'){const d=Lex.gloss(query.s);if(d)result={status:'known',...d};}
    this.lastLogicResult=result;return finish('logic-'+result.status,result.text,'Open-world deduction: class inheritance, rule chaining, relational inference and explicit negation.',result.proof);
  }
  const statement=Logic.parseStatement(body,logicMode||explicit);
  const universal=/^(?:all|every|each|no)\s+|^if\s+.+\s+then\s+/i.test(body);
  if(statement&&(logicMode||explicit||universal)&&!sensitive.test(body)&&!personal.test(statement.s)&&!/[?]$/.test(body)){
    if(this.logic.learn(statement)){const response=statement.scope==='rule'?'I have recorded that conditional rule. You can ask me what follows from its premises.':'I have recorded that '+(statement.scope==='class'?'general rule':'fact')+' as your assertion.';return finish('logic-learn',response,'Parsed explicit premise; stored as user-supplied, not externally verified.',[{conclusion:statement.scope==='rule'?statement.source:Logic.explainFact(statement),steps:[statement.source,'Added to local knowledge base']}]);}
  }
  if(logicMode&&!/^(?:hi|hello|hey|thanks|thank you|bye|what do you remember|teach\s|remember that\s|how do you work)/i.test(t)&&!personal.test(t)&&!sensitive.test(t))return finish('logic-clarify','I could not parse that as a supported fact, rule, comparison or question. Try “Fido is a dog”, “All dogs are mammals”, or “Is Fido an animal?”','Grammar did not produce a supported logical predicate.');
  if(/^how (?:do|does) you work\b/i.test(t)&&Lex)return finish('identity','I use handwritten grammar and inference rules, an offline WordNet dictionary and thesaurus, a Wikidata snapshot, and the facts you teach me. I do not use an LLM or make internet requests to answer you.','Program identity.');
  const oldFocus=this.focus,oldQ=this.lastQuestion,oldTrace=this.trace;
  const result=super.reply(t);this.trace.language=language;
  this.languageHistory.push({text:t,language});this.languageHistory=this.languageHistory.slice(-20);
  // Preserve safety, explicit memory, identity, and context links from the prior engine.
  const strong=/^(?:safety|identity|farewell|recall|fact-query|teach|definition|confirmed|rejected|contradiction|relationship-analogy|analogy-followup|response-followup|new-fact|clarification|tentative|repeat|greeting|courtesy|decision)/;
  if(strong.test(this.trace.rule))return result;
  const possible=[];
  const propose=(rule,score,arr,why)=>possible.push(...arr.map(text=>({rule,score:score-(this.recent.includes(text)?35:0),text,why})));
  // Clause-local emotion: never attribute another person's emotional state to the speaker.
  const self=language.frames.filter(f=>/^i$/i.test(f.subject)&&['be','feel','become','seem','experience','get','remain'].includes(f.verb));
  const emotions=self.flatMap(f=>f.affect.filter(a=>!a.negated));
  if(emotions.length){
   const e=emotions[0],distinct=[...new Set(emotions.map(a=>a.category))];
   if(distinct.length>1)propose('mixed-emotion',115,['You have described more than one feeling. How do those feelings coexist for you?','Which of those feelings is taking up the most space right now?'],'Separate emotion predicates in first-person clauses.');
   else if(!this.trace.rule.startsWith('emotion:'))propose('expanded-emotion:'+e.category,105,emotionQuestions[e.category]||['What has brought up that feeling?'],'Expanded semantic lexicon matched '+e.word+' → '+e.category+' in a first-person clause.');
  }
  if(self.some(f=>f.affect.some(a=>a.negated)))propose('scoped-negation',106,['If that is not quite how you feel, what would be a more accurate description?'],'Negation applies to the emotion within its clause, not to unrelated clauses.');
  const causal=language.frames.find(f=>f.connector==='because'||f.connector==='since');
  const contrast=language.frames.find(f=>['but','although','though','whereas','however'].includes(f.connector));
  if(causal&&language.frames.length>1)propose('causal-clause',88,['How strongly do you connect those two things?','What other factors, if any, play into that situation?','What happened before those feelings or events?'],'Subordinate causal clause linked two propositions without assuming the cause is verified.');
  if(contrast&&language.frames.length>1)propose('contrast-clause',93,['How do those two parts of the situation fit together for you?','Do you find yourself pulled in different directions by those two things?','Which side feels most significant to you?'],'Contrast conjunction detected across separate clauses.');
  const critique=language.frames.find(f=>f.features.includes('criticism')&&!f.negated&&f.subject&&!/^i$/i.test(f.subject));
  if(critique&&!this.trace.rule.includes('interpersonal'))propose('criticism-frame',98,['How did you respond to being criticised?','What part of that interaction stayed with you?','What would you want to say in response?'],'Semantic verb family (criticism), with separate subject and predicate.');
  if(language.frames.some(f=>f.modal&&/^i$/i.test(f.subject)&&!f.question))propose('modality',83,['What makes that possibility important to you?','What would you need in order for that to happen?','How certain do you feel about that?'],'Modal verb detected; distinguish possibility or obligation from an actual event.');
  if(language.frames.some(f=>f.aspect==='perfect progressive'&&/^i$/i.test(f.subject)))propose('ongoing-event',84,['How long has that been going on?','Has anything changed during that time?','What keeps that situation going?'],'Perfect-progressive aspect indicates an ongoing situation.');
  for(const domain of language.domains)if(domains[domain])propose('lexical-domain:'+domain,63,domains[domain],'Expanded semantic noun group: '+domain+'.');
  // Separate question from declarative statement; do not pretend to have general world knowledge.
  if(language.frames[0]?.question&&language.frames[0]?.wh==='why'&&!personal.test(t))propose('unanswered-why',67,["I don't know the cause from what you've told me. What possible explanation comes to mind?"],'Why-question without an applicable causal fact.');
  const baseScore=this.trace.candidates?.[0]?.score??70;
  possible.sort((a,b)=>b.score-a.score);
  const best=possible[0];
  if(best&&best.score>baseScore){
   if(this.recent.at(-1)===result)this.recent.pop();this.recent.push(best.text);this.recent=this.recent.slice(-12);this.lastQuestion='detail';
   this.trace={...this.trace,rule:best.rule,why:best.why,response:best.text,language,candidates:[...possible,...(this.trace.candidates||[])].sort((a,b)=>b.score-a.score).slice(0,10)};return best.text;
  }
  return result;
 }
}
root.AdvancedEliza=AdvancedEliza;if(typeof module!=='undefined')module.exports=AdvancedEliza;
})(typeof window!=='undefined'?window:globalThis);

return window;};
loaders["4.1"]=function(window,module){
/* Generated by scripts/build-rules.py; edit rules/*.json instead. */
(function(root){const rules={"commonsense":{"categories":{"mammal":["dog","cat","wolf","fox","horse","cow","sheep","goat","lion","tiger","elephant","giraffe","zebra","mouse","rat","rabbit","bat","whale","dolphin","seal","bear","monkey","ape","gorilla","human","kangaroo","koala","otter","platypus","pig","rhinoceros","hippopotamus","deer","squirrel"],"bird":["robin","eagle","owl","sparrow","pigeon","duck","goose","swan","chicken","parrot","penguin","ostrich","flamingo","hawk","falcon","raven","crow"],"reptile":["snake","lizard","crocodile","alligator","turtle","tortoise","gecko","iguana"],"amphibian":["frog","toad","salamander","newt"],"fish":["shark","trout","salmon","tuna","goldfish","carp","cod","bass"],"insect":["ant","bee","wasp","butterfly","moth","beetle","mosquito","dragonfly","grasshopper","fly"],"arachnid":["spider","scorpion","tick","mite"],"crustacean":["crab","lobster","shrimp","prawn"],"mollusk":["octopus","squid","snail","clam","oyster","mussel"],"animal":["mammal","bird","reptile","amphibian","fish","insect","arachnid","crustacean","mollusk"],"plant":["tree","flower","grass","shrub","fern","moss","cactus"],"tree":["oak","pine","maple","birch","willow","palm","cedar","spruce"],"flower":["rose","tulip","daisy","lily","orchid","sunflower","lotus"],"vehicle":["car","truck","lorry","bus","van","bicycle","motorcycle","scooter","train","tram","airplane","aircraft","helicopter","rocket","spaceship","boat","ship","ferry","canoe","kayak","yacht"],"aircraft":["airplane","helicopter","glider","jet"],"boat":["canoe","kayak","yacht","ferry"],"instrument":["guitar","piano","violin","cello","flute","trumpet","clarinet","saxophone","drum","harp","harmonica","ukulele"],"fruit":["apple","pear","banana","orange","mango","pineapple","peach","grape","strawberry","blueberry","raspberry","lemon","lime","watermelon"],"vegetable":["carrot","potato","onion","broccoli","lettuce","spinach","cucumber","cabbage","celery","cauliflower"],"food":["fruit","vegetable","bread","rice","pasta","soup","cheese","egg","meat","salad"],"material":["wood","steel","iron","copper","aluminum","aluminium","plastic","glass","textile","leather","rubber","ceramic","paper","concrete","brick","stone","gold","silver"],"metal":["steel","iron","copper","aluminum","aluminium","gold","silver","bronze","brass"],"tool":["hammer","screwdriver","wrench","drill","saw","scissors","pliers","chisel","spanner"],"furniture":["chair","table","desk","sofa","bed","shelf","cupboard","wardrobe","bench","cabinet"],"shape":["circle","triangle","square","rectangle","polygon","ellipse"],"polygon":["triangle","square","rectangle","pentagon","hexagon","octagon"],"rectangle":["square"],"sport":["football","soccer","basketball","badminton","tennis","swimming","cycling","running","rugby","hockey","volleyball","cricket","baseball"],"game":["chess","checkers","sudoku","poker","scrabble"],"activity":["sport","game","reading","writing","painting","cooking","gardening","singing","dancing","drawing","photography"],"occupation":["teacher","engineer","doctor","nurse","artist","musician","driver","carpenter","chef","electrician","programmer","scientist","researcher","pilot"],"device":["computer","smartphone","phone","laptop","tablet","camera","television","radio","printer"],"computer":["laptop","desktop","server","tablet"],"organ":["heart","lung","liver","kidney","brain","stomach","skin"],"body_part":["organ","arm","leg","hand","foot","head","finger","toe","nose","ear","eye","mouth"],"building":["house","school","hospital","library","museum","office","factory","shop","hotel"],"dwelling":["house","apartment","flat","cottage","bungalow"],"landform":["mountain","hill","valley","island","peninsula","desert","canyon","plateau"],"waterbody":["river","lake","ocean","sea","pond","stream"],"celestial_body":["star","planet","moon","asteroid","comet"],"star":["sun"],"planet":["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],"continent":["asia","africa","europe","antarctica","australia"],"living_thing":["animal","plant","fungus","bacterium"],"fungus":["mushroom","yeast"],"artifact":["vehicle","device","tool","furniture","instrument","building"]},"properties":{"mammal":["warm-blooded","vertebrate"],"bird":["warm-blooded","vertebrate"],"fish":["vertebrate"],"reptile":["vertebrate"],"amphibian":["vertebrate"],"insect":["invertebrate"],"arachnid":["invertebrate"],"crustacean":["invertebrate"],"mollusk":["invertebrate"],"triangle":["three-sided"],"square":["four-sided","equal-sided"],"rectangle":["four-sided"],"circle":["round"],"metal":["material"],"wood":["material"],"penguin":["flightless"],"ostrich":["flightless"]},"has":[["bird","feathers"],["mammal","backbone"],["fish","gills"],["insect","six legs"],["arachnid","eight legs"],["bicycle","two wheels"],["triangle","three sides"],["square","four sides"],["rectangle","four sides"],["plant","cells"],["animal","cells"]],"can":[["fish","swim"],["dolphin","swim"],["whale","swim"],["penguin","swim"],["bat","fly"],["eagle","fly"],["sparrow","fly"],["airplane","fly"],["helicopter","fly"],["bicycle","roll"],["boat","float"],["train","travel on rails"]],"negativeFacts":[["penguin","can","fly"],["ostrich","can","fly"],["dog","isa","reptile"],["cat","isa","reptile"],["bird","isa","mammal"],["mammal","isa","bird"],["fish","isa","mammal"],["insect","isa","vertebrate"],["square","isa","circle"],["triangle","isa","rectangle"]]},"conversation":{"pronounReflections":{"i":"you","me":"you","my":"your","mine":"yours","myself":"yourself","you":"I","your":"my","yours":"mine","yourself":"myself","am":"are","are":"am","was":"were","were":"was","i'm":"you're","you're":"I'm","i've":"you've","you've":"I've","i'll":"you'll","you'll":"I'll","i'd":"you'd","you'd":"I'd"},"classicRules":[{"id":"identity","pattern":"\\b(?:how (?:do|does) you work|how are you programmed|are you (?:real|human|an? ai|a robot)|what are you|who are you|what is eliza)\\b","flags":"i","responses":["I'm a rule-based chatbot. I match patterns in your words, reflect phrases back to you, and remember a few topics during our conversation. I don't have feelings or genuine understanding. What made you curious?","I'm an experiment in conversation, not a person. What interests you about talking with a computer?"]},{"id":"bye","pattern":"^(?:goodbye|bye|see you|quit|exit|good night)[.! ]*$","flags":"i","responses":["Goodbye. Thank you for spending some time here. You're welcome to start another conversation whenever you like."]},{"id":"hello","pattern":"^(?:hi|hello|hey|good morning|good evening|good afternoon)[!., ]*$","flags":"i","responses":["Hello. What's on your mind?","Hello again. Where would you like to begin?"]},{"id":"thanks","pattern":"^(?:thank(?:s| you)(?: so much)?|cheers)[.! ]*$","flags":"i","responses":["You're welcome. Is there anything else you'd like to explore?","Of course. What would you like to talk about next?"]},{"id":"mind","pattern":"\\b(?:a lot|so much|too much) on my mind\\b","flags":"i","responses":["What has been occupying your thoughts lately?","Of everything on your mind, what would you most like to talk about?"]},{"id":"day","pattern":"\\bi had (?:an? )?(?:interesting|good|great|bad|hard|difficult|long|strange|busy|rough) day\\b","flags":"i","responses":["What happened today that stood out to you?","What part of your day is still on your mind?"]},{"id":"feel","pattern":"\\bi (?:feel|felt|have been feeling|am feeling|'m feeling)\\s+(.+)","flags":"i","responses":["What has been contributing to feeling {0}?","When do you notice that feeling most?","What is it like for you to feel {0}?","Has feeling {0} changed anything about your day?"]},{"id":"emotion","pattern":"\\bi(?: am|'m| was|'ve been)\\s+(?:(?:really|very|so|quite|pretty|a bit|extremely)\\s+)?(sad|upset|unhappy|depressed|worried|anxious|nervous|angry|frustrated|lonely|scared|afraid|stressed|overwhelmed|happy|excited|relieved|proud|confused|bored|tired|exhausted|disappointed|hurt|embarrassed)\\b","flags":"i","responses":["What has left you feeling {0}?","When did you begin to feel {0}?","What would you like to be different right now?","What comes to mind when you think about being {0}?"]},{"id":"want","pattern":"\\bi (?:really |just )?(?:want|wish|hope|would like|need|long)\\s+(.+)","flags":"i","responses":["What would it mean to you to have that?","What makes that important to you?","What do you think is standing between you and what you want?","How long have you wanted that?"]},{"id":"cant","pattern":"\\bi (?:can(?:not|'t)|couldn't|don't know how to|am unable to)\\s+(.+)","flags":"i","responses":["What makes it difficult to {0}?","Have there been times when it felt more possible to {0}?","What is the hardest part of that for you?"]},{"id":"think","pattern":"\\bi (?:think|believe|suspect|wonder)\\s+(?:that\\s+)?(.+)","flags":"i","responses":["What leads you to think that {0}?","What other possibilities have you considered?","How does that thought affect you?"]},{"id":"fear","pattern":"\\bi(?: am|'m) (?:afraid|scared|worried|nervous) (?:that|of|about)\\s+(.+)","flags":"i","responses":["What is it about {0} that concerns you most?","When did that concern first come up?"]},{"id":"dont","pattern":"\\bi (?:don't|do not|didn't|did not)\\s+(.+)","flags":"i","responses":["What is behind that?","Is that something you've felt for a long time?","What would you prefer instead?"]},{"id":"because","pattern":"\\bbecause\\s+(.+)","flags":"i","responses":["What else might be contributing to that?","Can you tell me more about {0}?","Is that the main reason, or is there more to it?"]},{"id":"remember","pattern":"\\bi (?:remember|recall|used to)\\s+(.+)","flags":"i","responses":["What stands out about that memory?","How do you feel about that now?","What does that memory mean to you today?"]},{"id":"dream","pattern":"\\b(?:dream|dreamed|dreamt|nightmare|dreams)\\b","flags":"i","responses":["What part of that dream stood out?","How did you feel when you woke up?","What associations do you have with it?"]},{"id":"family","pattern":"\\b(my (?:mother|father|mum|mom|dad|parents|brother|sister|son|daughter|child|children|wife|husband|partner|family|friend|friends|boyfriend|girlfriend))\\b","flags":"i","responses":["How would you describe your relationship with {0}?","What comes to mind when you think about {0}?","What would you like {0} to understand about you?"]},{"id":"work","pattern":"\\b(work|job|boss|manager|colleague|career|school|exam|studies|study)\\b","flags":"i","responses":["What's been happening in that part of your life?","What is the most important aspect of that for you?","How do you feel about the situation with {0}?"]},{"id":"time","pattern":"\\b(always|never|everyone|nobody|everything|nothing)\\b","flags":"i","responses":["Can you think of an exception to that?","What makes it seem that way to you?","Could you describe a particular instance?"]},{"id":"sorry","pattern":"\\b(?:sorry|apologi[sz]e)\\b","flags":"i","responses":["There's no need to apologize for sharing your thoughts. What were you about to say?","What makes you feel the need to apologize?"]},{"id":"like","pattern":"\\bi (?:really )?(?:like|love|enjoy|hate|dislike)\\s+(.+)","flags":"i","responses":["What is it about {0} that matters to you?","How did that feeling develop?","Tell me more about {0}."]},{"id":"question","pattern":"^(?:why|what|how|where|when|who|can|could|should|would|do|does|is|are)\\b.*\\??$","flags":"i","responses":["What do you think?","What answer would make the most sense to you?","What makes that question important to you?","What are you hoping to understand?"]},{"id":"yes","pattern":"^(?:yes|yeah|yep|sure|exactly|right|definitely|absolutely)[.! ]*$","flags":"i","responses":["Could you say a little more?","What part of that feels especially true?","What comes to mind next?"]},{"id":"no","pattern":"^(?:no|nope|not really|not exactly)[.! ]*$","flags":"i","responses":["What feels different from that?","How would you put it instead?","All right. Where would you like to go from here?"]},{"id":"uncertain","pattern":"^(?:i don't know|not sure|maybe|perhaps|i guess|i dunno)[.! ]*$","flags":"i","responses":["It's fine not to know. What's the first thing that comes to mind?","What makes it hard to say?","Would it be easier to start with something more specific?"]},{"id":"you","pattern":"\\byou (?:are|'re|seem|sound|make|think|know|don't|can|can't)\\b","flags":"i","responses":["What gives you that impression of me?","Does talking to a program rather than a person change how you feel about this conversation?","What would you like me to understand?"]},{"id":"iam","pattern":"\\bi(?: am|'m| was)\\s+(.+)","flags":"i","responses":["How do you feel about being {0}?","What does being {0} mean to you?","Tell me more about that."]},{"id":"have","pattern":"\\bi (?:have|had|'ve got)\\s+(.+)","flags":"i","responses":["Would you like to tell me a little more about that?","How has that affected you?","What part of that would you like to explore?"]},{"id":"my","pattern":"\\bmy\\s+(.+)","flags":"i","responses":["What comes to mind when you think about {0}?","How does that affect you?","Would you like to tell me more about it?"]},{"id":"i","pattern":"\\bi\\s+(.+)","flags":"i","responses":["What led you to say that?","How does it feel to know that you {0}?","What's the most important part of that for you?"]}],"phraseReflections":{"i am":"you are","you are":"I am","i was":"you were","you were":"I was","i have":"you have","you have":"I have","i will":"you will","you will":"I will","i can":"you can","you can":"I can","i don't":"you don't","you don't":"I don't","i didn't":"you didn't","you didn't":"I didn't"},"topicPatterns":{"work":{"pattern":"\\b(work|job|boss|manager|colleagues?|coworkers?|office|career|promotion|deadline|salary|project|client|interview|business)\\b","flags":"i"},"family":{"pattern":"\\b(mother|father|mum|mom|dad|parents?|sister|brother|children|child|son|daughter|family|grandma|grandpa|grandmother|grandfather)\\b","flags":"i"},"relationships":{"pattern":"\\b(friend|friends|partner|husband|wife|boyfriend|girlfriend|marriage|relationship|breakup|divorce|dating)\\b","flags":"i"},"school":{"pattern":"\\b(school|teacher|classmates?|exam|university|college|studies|homework|grades|student|assignment)\\b","flags":"i"},"health":{"pattern":"\\b(health|illness|sick|hospital|doctor|pain|sleep|medicine|medication|diagnosis)\\b","flags":"i"},"money":{"pattern":"\\b(money|debt|rent|bills|savings|pay|financial|budget|cost)\\b","flags":"i"},"identity":{"pattern":"\\b(identity|confidence|self-esteem|worth|purpose|meaning|values|myself)\\b","flags":"i"},"change":{"pattern":"\\b(change|moving|move|new|future|decision|choice|transition|retire|quit)\\b","flags":"i"},"leisure":{"pattern":"\\b(hobby|hobbies|music|movie|film|game|games|sports|reading|art|drawing|travel|holiday|vacation)\\b","flags":"i"}},"personRoles":{"mother":"female","mum":"female","mom":"female","father":"male","dad":"male","brother":"male","sister":"female","son":"male","daughter":"female","wife":"female","husband":"male","boyfriend":"male","girlfriend":"female","boss":"unknown","manager":"unknown","teacher":"unknown","friend":"unknown","partner":"unknown","colleague":"unknown","coworker":"unknown","child":"unknown","doctor":"unknown","grandmother":"female","grandfather":"male","grandma":"female","grandpa":"male"},"roleAliases":{"mum":"mother","mom":"mother","dad":"father","grandma":"grandmother","grandpa":"grandfather","coworker":"colleague","manager":"boss"},"safetyPattern":{"pattern":"\\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\\b","flags":"i"},"advancedSafetyPattern":{"pattern":"\\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them|end it all|don't want to live|no reason to live)\\b","flags":"i"},"sensitivePattern":{"pattern":"\\b(?:medication|diagnos(?:is|e)|symptom|treatment|drug|dosage|dose|disease|legal|tax|invest(?:ment|ing)|stock|suicid|weapon|bomb|kill|hurt|abuse|password)\\b","flags":"i"},"personalPattern":{"pattern":"\\b(?:my|i|me|mine|you|your|our|we|us)\\b","flags":"i"},"advancedPriorities":{"mixed-emotion":115,"expanded-emotion":105,"scoped-negation":106,"causal-clause":88,"contrast-clause":93,"criticism-frame":98,"modality":83,"ongoing-event":84,"unanswered-why":67}},"emotions":{"symbolicWordCategories":{"sad":"sadness","unhappy":"sadness","down":"sadness","miserable":"sadness","heartbroken":"sadness","upset":"distress","overwhelmed":"stress","stressed":"stress","tense":"stress","anxious":"worry","worried":"worry","nervous":"worry","uneasy":"worry","afraid":"fear","scared":"fear","terrified":"fear","angry":"anger","furious":"anger","annoyed":"anger","irritated":"anger","frustrated":"frustration","resentful":"anger","lonely":"loneliness","isolated":"loneliness","embarrassed":"shame","ashamed":"shame","guilty":"guilt","disappointed":"disappointment","discouraged":"disappointment","hurt":"hurt","happy":"joy","delighted":"joy","glad":"joy","excited":"excitement","proud":"pride","relieved":"relief","grateful":"gratitude","hopeful":"hope","content":"contentment","confused":"uncertainty","uncertain":"uncertainty","unsure":"uncertainty","tired":"fatigue","exhausted":"fatigue","drained":"fatigue","bored":"boredom","jealous":"jealousy","envious":"jealousy","homesick":"longing","calm":"calm","peaceful":"calm"},"emotionGroups":["joy","sadness","worry","fear","anger","frustration","stress","fatigue","loneliness","shame","guilt","disappointment","confusion","excitement","pride","relief","gratitude","hope","affection","calm","boredom","jealousy","grief","hurt","disgust","surprise","admiration","distrust","interest"]},"grammar":{"interpersonalVerbPattern":"criticiz(?:es|ed|ing|e)|criticis(?:es|ed|ing|e)|yell(?:s|ed|ing)?|shout(?:s|ed|ing)?|ignore(?:s|d)?|ignoring|blam(?:es|ed|ing|e)|control(?:s|led|ling)?|pressure(?:s|d)?|pressuring|interrupt(?:s|ed|ing)?|dismiss(?:es|ed|ing)?|support(?:s|ed|ing)?|help(?:s|ed|ing)?|prais(?:es|ed|ing|e)|encourag(?:es|ed|ing|e)|trust(?:s|ed|ing)?|hurt(?:s|ing)?|said|says?|told|tell(?:s)?|ask(?:s|ed|ing)?|remind(?:s|ed|ing)?|complain(?:s|ed|ing)?|argu(?:es|ed|ing|e)|fight(?:s|ing)?|fought|left|leaves?|visit(?:s|ed|ing)?|work(?:s|ed|ing)?|like(?:s|d)?|love(?:s|d)?|hate(?:s|d)?|want(?:s|ed)?|need(?:s|ed)?|think(?:s)?|thought|feel(?:s|ing)?|felt|believe(?:s|d)?|know(?:s)?|knew|is|was|are|were|has|have|had|can|cannot|could|will|would|should|did|do|does","wordGroups":{"joy":["happy","joyful","jubilant","cheerful","merry","delighted","pleased","glad","elated","ecstatic","thrilled","euphoric","overjoyed","gleeful","upbeat","buoyant"],"sadness":["sad","unhappy","sorrowful","gloomy","miserable","dejected","downcast","forlorn","despondent","heartsick","heartbroken","melancholic","crestfallen","blue","disheartened","bereft"],"worry":["anxious","worried","apprehensive","uneasy","nervous","fretful","restless","concerned","troubled","preoccupied","tense","jittery","panicky"],"fear":["afraid","scared","frightened","terrified","petrified","horrified","fearful","alarmed","intimidated"],"anger":["angry","furious","enraged","irate","livid","incensed","indignant","mad","irritated","annoyed","resentful","bitter","hostile","infuriated"],"frustration":["frustrated","exasperated","thwarted","fed-up","aggravated","impatient","dissatisfied","vexed"],"stress":["stressed","overwhelmed","overloaded","overworked","pressured","strained","frazzled","burnt-out","burned-out","stretched","swamped"],"fatigue":["tired","exhausted","fatigued","weary","drained","spent","lethargic","sleepy","drowsy","sluggish","worn-out","shattered","knackered","exhausted"],"loneliness":["lonely","isolated","alone","disconnected","excluded","abandoned","neglected","alienated","solitary","friendless"],"shame":["ashamed","embarrassed","mortified","humiliated","self-conscious","sheepish"],"guilt":["guilty","remorseful","regretful","contrite","apologetic","repentant"],"disappointment":["disappointed","discouraged","disillusioned","dissatisfied","let-down","dismayed"],"confusion":["confused","perplexed","baffled","bewildered","puzzled","unsure","uncertain","conflicted","hesitant","indecisive","ambivalent"],"excitement":["excited","eager","enthusiastic","exhilarated","animated","keen","energized","psyched","inspired","motivated"],"pride":["proud","accomplished","fulfilled","satisfied","triumphant","confident","encouraged"],"relief":["relieved","reassured","unburdened","comforted","soothed","relaxed","rested"],"gratitude":["grateful","thankful","appreciative","obliged"],"hope":["hopeful","optimistic","expectant","positive","encouraged","confident"],"affection":["loving","affectionate","fond","devoted","caring","tender","warm","attached"],"calm":["calm","peaceful","serene","tranquil","composed","placid","centered","balanced","mellow","untroubled"],"boredom":["bored","uninterested","listless","apathetic","indifferent","uninspired","restless"],"jealousy":["jealous","envious","possessive","covetous","insecure"],"grief":["grieving","mourning","bereaved","devastated","heartbroken","bereft"],"hurt":["hurt","wounded","rejected","betrayed","insulted","slighted","offended","vulnerable"],"disgust":["disgusted","repulsed","revolted","sickened","appalled"],"surprise":["surprised","astonished","amazed","shocked","stunned","startled","taken-aback","dumbfounded"],"admiration":["impressed","admiring","fascinated","awed","intrigued"],"distrust":["distrustful","suspicious","skeptical","sceptical","doubtful","wary","guarded"],"interest":["interested","curious","fascinated","intrigued","engaged","absorbed","attentive","captivated"],"employment":["job","work","workplace","office","career","profession","occupation","employment","employer","employee","boss","supervisor","manager","colleague","coworker","teammate","staff","team","department","corporation","company","organization","organisation","enterprise","business","startup","client","customer","sales","shift","wage","paycheck","salary","raise","bonus","promotion","demotion","resignation","retirement","workload","deadline","project","task","meeting","conference","presentation","report","contract","interview","applicant","candidate","recruiter","recruitment","layoff","redundancy","schedule","commute","performance","target","appraisal","feedback","review","probation"],"education":["school","classroom","teacher","lecturer","tutor","professor","student","pupil","learner","class","course","lesson","homework","assignment","coursework","exam","examination","test","quiz","grade","mark","score","degree","diploma","certificate","university","college","campus","scholarship","tuition","textbook","notebook","syllabus","curriculum","lecture","seminar","workshop","revision","study","subject","mathematics","science","history","geography","literature","language","chemistry","physics","biology","research"],"family":["family","parent","parents","mother","mom","mum","father","dad","sibling","sister","brother","child","children","son","daughter","toddler","baby","infant","grandparent","grandmother","grandma","grandfather","grandpa","aunt","uncle","cousin","nephew","niece","spouse","husband","wife","partner","stepmother","stepfather","stepsister","stepbrother","relative","household","guardian","caregiver"],"friendship":["friend","friendship","acquaintance","companion","neighbor","neighbour","acquaintance","colleague","teammate","classmate","roommate","housemate","buddy","pal","confidant","social","group","community","companionship","trust","loyalty","belonging"],"romance":["relationship","date","dating","partner","boyfriend","girlfriend","marriage","wedding","engagement","divorce","separation","breakup","heartbreak","romance","commitment","affection","intimacy","love","crush","attraction","anniversary"],"home":["house","home","apartment","flat","room","kitchen","bedroom","bathroom","garden","neighborhood","neighbourhood","street","city","town","village","country","rent","lease","landlord","mortgage","furniture","renovation","moving","relocation","household","chores","laundry","cleaning","cook","dinner","breakfast","lunch"],"money":["money","cash","savings","account","budget","expense","expenses","income","bills","debt","loan","credit","mortgage","payment","price","cost","salary","rent","spending","purchase","buy","bargain","wealth","poverty","finance","financial","investment","retirement","tax","receipt","scholarship","fee","allowance"],"health":["health","wellness","wellbeing","illness","sickness","disease","symptoms","symptom","pain","ache","headache","fever","cough","injury","wound","doctor","nurse","hospital","clinic","appointment","medicine","medication","treatment","therapy","therapist","recovery","sleep","insomnia","fatigue","rest","exercise","fitness","nutrition","dentist","diet"],"free_time":["hobby","hobbies","game","games","videogame","gaming","sport","sports","football","soccer","basketball","swimming","running","cycling","tennis","badminton","hiking","camping","climbing","fishing","reading","book","novel","magazine","podcast","movie","film","cinema","television","show","series","music","concert","guitar","piano","drums","singing","dancing","drawing","painting","art","craft","sculpture","photography","writing","cooking","baking","gardening","traveling","travelling","travel","vacation","holiday","trip","excursion","park","museum","gallery","collection"],"technology":["computer","software","hardware","programming","coding","algorithm","application","app","website","browser","internet","network","server","database","keyboard","screen","phone","smartphone","tablet","laptop","desktop","robot","robotics","technology","device","gadget","email","message","chat","code","developer","engineering","design","data","digital","camera","video"],"plans":["plan","goal","ambition","dream","hope","aspiration","target","aim","intention","milestone","deadline","future","tomorrow","weekend","next-year","schedule","agenda","appointment","preparation","strategy","objective","priority","opportunity","possibility","habit","routine","progress","change","transition","adjustment","choice","decision","option","alternative","dilemma","tradeoff","compromise"],"time":["day","night","morning","afternoon","evening","week","month","year","decade","hour","minute","second","weekend","weekday","today","yesterday","tomorrow","duration","past","present","future","moment","period","season","date","anniversary","birthday","holiday","interval","history","memory"],"place":["place","location","area","region","city","town","village","county","state","province","country","continent","street","road","building","room","office","school","shop","store","beach","mountain","island","forest","river","lake","ocean","sea","park","garden","airport","station","library","restaurant","cafe","hotel","hospital","bank","home"],"conflict":["argument","disagreement","conflict","dispute","quarrel","fight","misunderstanding","tension","friction","confrontation","criticism","accusation","blame","insult","abuse","boundary","rejection","betrayal","neglect","pressure","control","disagreement","resentment","apology","forgiveness","reconciliation","compromise"],"achievement":["success","accomplishment","achievement","progress","milestone","breakthrough","improvement","victory","result","effort","practice","skill","talent","ability","learning","mastery","growth","challenge","obstacle","failure","mistake","setback","error","problem","difficulty","struggle","opportunity","solution"],"identity":["identity","personality","self","worth","confidence","esteem","values","beliefs","belief","principle","purpose","meaning","character","reputation","image","impression","culture","tradition","religion","background","heritage","nationality","perspective","viewpoint","opinion","attitude","preference","interest","passion","motivation"],"communication":["conversation","dialogue","discussion","message","text","email","letter","call","question","answer","explanation","reason","response","reaction","comment","remark","reply","feedback","advice","suggestion","request","demand","instruction","statement","announcement","speech","presentation","story","detail","example","description","complaint","compliment","opinion","secret","news","rumor","rumour","promise","agreement"],"nature":["animal","plant","tree","flower","grass","forest","jungle","desert","leaf","root","stem","seed","fruit","vegetable","soil","earth","rock","mineral","sand","cloud","wind","thunder","rain","snow","storm","weather","sun","moon","star","sky","water","ocean","river","lake","mountain","hill","valley","beach","island","climate","environment","ecosystem","habitat"],"transport":["vehicle","car","automobile","sedan","hatchback","wagon","truck","lorry","van","bus","coach","bicycle","bike","motorcycle","scooter","train","tram","subway","metro","ferry","ship","boat","yacht","canoe","kayak","airplane","aeroplane","aircraft","helicopter","rocket","spaceship","spacecraft","glider","taxi","road","street","highway","railway","station","airport","harbor","harbour","engine","wheel","wing","sail","rotor"],"food":["food","meal","breakfast","brunch","lunch","dinner","snack","dessert","soup","salad","sandwich","bread","rice","noodle","pasta","cereal","meat","chicken","beef","pork","fish","egg","cheese","milk","yogurt","yoghurt","fruit","apple","banana","orange","pear","peach","grape","mango","pineapple","berry","strawberry","blueberry","raspberry","avocado","tomato","potato","carrot","onion","garlic","cucumber","lettuce","spinach","broccoli","bean","pea","lentil","nut","peanut","almond","walnut","mushroom","coffee","tea","juice","water","soda","chocolate","cake","cookie","biscuit","ice-cream"],"animals":["animal","mammal","reptile","bird","fish","amphibian","insect","arachnid","dog","puppy","cat","kitten","horse","pony","cow","calf","bull","sheep","lamb","goat","pig","horse","donkey","rabbit","hare","hamster","rat","mouse","squirrel","fox","wolf","bear","lion","tiger","leopard","cheetah","elephant","giraffe","zebra","rhinoceros","hippo","monkey","ape","gorilla","chimpanzee","whale","dolphin","seal","bat","kangaroo","koala","otter","hedgehog","platypus","penguin","eagle","owl","sparrow","robin","pigeon","duck","goose","swan","chicken","hen","rooster","parrot","ostrich","flamingo","snake","lizard","crocodile","alligator","turtle","tortoise","frog","toad","salamander","shark","trout","salmon","tuna","goldfish","butterfly","moth","bee","wasp","ant","beetle","mosquito","dragonfly","grasshopper","spider","scorpion","octopus","squid","crab","lobster","shrimp"],"objects":["object","thing","item","tool","equipment","material","machine","instrument","furniture","chair","table","desk","bench","sofa","couch","bed","cabinet","shelf","cupboard","wardrobe","bookcase","lamp","light","clock","watch","mirror","window","door","wall","floor","ceiling","roof","bowl","plate","cup","mug","glass","bottle","jar","box","bag","basket","container","pencil","pen","marker","ruler","eraser","notebook","paper","book","brush","scissors","hammer","screwdriver","wrench","drill","saw","needle","thread","rope","string","cable","wire","cloth","fabric","leather","wood","stone","metal","plastic","rubber","ceramic","glass","steel","iron","copper","aluminum","aluminium","gold","silver","bronze","brass","concrete","brick"],"criticism":["criticize","criticise","judge","condemn","fault","disparage","belittle","ridicule","mock","blame","accuse","scold","reprimand","reproach","insult","demean","humiliate","dismiss","invalidate","devalue","disapprove"],"assistance":["help","assist","support","encourage","reassure","comfort","guide","teach","coach","mentor","advise","counsel","protect","defend","rescue","aid","lift","nurture","care","praise","applaud","congratulate","celebrate","thank","appreciate"],"antagonism":["argue","quarrel","fight","confront","oppose","disagree","object","protest","retaliate","threaten","intimidate","harass","bully","pressure","manipulate","coerce","control","dominate","interrupt","ignore","neglect","abandon","reject","exclude","ostracize","ostracise","betray","deceive","lie","cheat","gossip","complain"],"communication_verb":["say","tell","ask","answer","reply","respond","explain","describe","mention","discuss","talk","speak","chat","converse","call","email","text","write","read","clarify","elaborate","report","announce","declare","state","note","remark","suggest","recommend","propose","promise","agree","admit","confess","apologize","apologise","forgive","thank","warn","reassure"],"cognition":["think","believe","know","understand","realize","realise","notice","recognize","recognise","remember","recall","forget","imagine","suppose","assume","suspect","doubt","wonder","consider","contemplate","reflect","ponder","conclude","infer","reason","decide","choose","plan","intend","expect","predict","anticipate","hope","wish","dream","learn","discover","identify","compare","evaluate","analyze","analyse","assess","explore","interpret","question"],"action":["do","make","create","build","construct","develop","design","produce","generate","perform","execute","finish","complete","begin","start","stop","continue","try","attempt","practice","practise","improve","achieve","succeed","fail","struggle","overcome","adapt","change","grow","move","travel","visit","return","arrive","leave","enter","exit","walk","run","jump","sit","stand","stay","sleep","rest","wake","eat","drink","cook","bake","drive","ride","fly","swim","cycle","read","draw","paint","play","work","study","teach","learn","buy","sell","pay","save","spend","earn","give","take","bring","carry","send","receive","find","lose","meet","see","hear","watch","listen","observe","touch","hold","keep","wait","open","close","turn","push","pull","raise","lower","put","set","get","reach","use","manage","organize","organise","repair","fix","clean","wash","help"],"feeling_verb":["feel","experience","enjoy","love","like","prefer","dislike","hate","detest","adore","appreciate","admire","desire","want","need","miss","fear","worry","dread","regret","resent","envy","trust","distrust","care","value","cherish","respect"],"social_verb":["meet","greet","welcome","invite","visit","join","include","introduce","befriend","date","marry","separate","divorce","connect","bond","share","collaborate","cooperate","support","depend","rely","avoid","withdraw","isolate","reject","accept"],"change_verb":["change","improve","worsen","increase","decrease","rise","fall","grow","shrink","expand","reduce","develop","decline","improve","evolve","adjust","adapt","transform","become","remain","return","restore","recover","replace","switch","move","relocate"],"possession_verb":["have","own","possess","belong","contain","hold","include","lack","acquire","obtain","receive","inherit","borrow","lend","give","take","lose","gain","retain","keep"],"movement_verb":["walk","run","jog","sprint","crawl","climb","swim","fly","sail","drive","ride","cycle","travel","commute","journey","arrive","depart","enter","exit","cross","approach","descend","ascend","turn","rotate","move","stop","park","navigate"],"size":["large","big","huge","enormous","gigantic","massive","immense","giant","tiny","small","little","miniature","compact","modest","medium","average","enormous","colossal"],"quality":["good","great","excellent","wonderful","fantastic","superb","brilliant","perfect","outstanding","exceptional","impressive","fine","satisfactory","adequate","acceptable","poor","bad","awful","terrible","horrible","dreadful","disappointing","mediocre","inferior","superior","better","worse","best","worst"],"temperament":["kind","generous","thoughtful","considerate","friendly","polite","gentle","patient","honest","reliable","trustworthy","respectful","helpful","caring","empathetic","sympathetic","understanding","rude","selfish","cruel","harsh","impatient","dishonest","unreliable","arrogant","mean","unfair","stubborn","supportive","strict","demanding","critical","controlling","dismissive","tolerant"],"difficulty":["easy","simple","straightforward","effortless","manageable","difficult","hard","challenging","complicated","complex","demanding","impossible","tricky","confusing","overwhelming","intricate"],"temperature":["hot","warm","cool","cold","freezing","icy","chilly","lukewarm"],"speed":["fast","rapid","quick","swift","speedy","slow","sluggish","steady"],"shape":["round","circular","square","rectangular","triangular","curved","flat","straight","narrow","broad","wide","tall","short","long","deep","shallow","thick","thin"],"color":["red","orange","yellow","green","blue","purple","violet","pink","brown","white","black","grey","gray","cyan","magenta","turquoise","navy","beige","gold","silver"],"material_property":["hard","soft","solid","liquid","gaseous","flexible","rigid","brittle","durable","fragile","strong","weak","heavy","light","transparent","opaque","translucent","waterproof","absorbent","smooth","rough","sharp","blunt"],"abstract_property":["mortal","immortal","aquatic","terrestrial","edible","poisonous","domestic","wild","human-made","recyclable","biodegradable","electronic","mechanical","important","essential","necessary","optional","useful","useless","possible","impossible","likely","unlikely","certain","uncertain","fair","unfair","true","false","real","imaginary","physical","abstract","public","private","personal","shared","safe","dangerous","risky","reliable","unreliable","available","unavailable","familiar","unfamiliar","new","old","recent","ancient"],"comparative":["older","younger","taller","shorter","bigger","smaller","heavier","lighter","faster","slower","earlier","later","nearer","farther","higher","lower","warmer","colder","cheaper","costlier","longer","stronger","weaker","better","worse"],"frequency":["always","usually","often","frequently","regularly","continually","constantly","repeatedly","sometimes","occasionally","rarely","seldom","never"],"intensity":["very","really","extremely","particularly","quite","rather","somewhat","slightly","deeply","terribly","incredibly","awfully","absolutely","completely","totally","enormously","highly","barely","almost","nearly","enough","too"],"manner":["quickly","slowly","gently","carefully","easily","deliberately","awkwardly","quietly","loudly","silently","suddenly","gradually","naturally","honestly","reluctantly","eagerly","willingly","calmly","anxiously","angrily","happily","sadly","patiently","nervously","firmly","politely","respectfully"],"temporal":["now","then","recently","lately","already","still","yet","soon","afterwards","afterward","before","after","eventually","finally","initially","once","today","yesterday","tomorrow","tonight","next","earlier","later","previously","formerly","currently","meanwhile","subsequently","immediately"],"epistemic":["maybe","perhaps","possibly","probably","certainly","definitely","apparently","presumably","supposedly","seemingly","undoubtedly","actually","really","clearly","reportedly","allegedly"],"place_adv":["here","there","nearby","somewhere","anywhere","everywhere","nowhere","inside","outside","upstairs","downstairs","away","forward","backward","back","home"],"pronoun":["i","me","my","mine","myself","you","your","yours","yourself","he","him","his","himself","she","her","hers","herself","it","its","itself","we","us","our","ours","ourselves","they","them","their","theirs","themselves","who","whom","whose","what","which"],"determiner":["a","an","the","this","that","these","those","some","any","every","each","all","both","either","neither","no","many","much","few","several","most","another","other","enough","such"],"auxiliary":["am","is","are","was","were","be","been","being","have","has","had","do","does","did","can","could","may","might","must","shall","should","will","would"],"conjunction":["and","or","but","nor","yet","so","because","although","though","while","whereas","unless","if","when","whenever","since","until","before","after","as","than","whether"],"preposition":["of","to","from","in","on","at","by","for","with","without","about","against","between","among","through","across","along","around","beside","behind","beyond","under","above","below","over","into","onto","upon","near","toward","towards","within","during","despite","except"],"question":["how","why","when","where","what","which","who","whom","whose"],"interjection":["hi","hello","hey","goodbye","bye","yes","yeah","yep","nope","no","okay","ok","alright","wow","oh","ah","huh","hmm","um","thanks","please","sorry"],"number":["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety","hundred","thousand","million","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"]},"adjectiveGroups":["joy","sadness","worry","fear","anger","frustration","stress","fatigue","loneliness","shame","guilt","disappointment","confusion","excitement","pride","relief","gratitude","hope","affection","calm","boredom","jealousy","grief","hurt","disgust","surprise","admiration","distrust","interest","size","quality","temperament","difficulty","temperature","speed","shape","color","material_property","abstract_property","comparative"],"verbGroups":["criticism","assistance","antagonism","communication_verb","cognition","action","feeling_verb","social_verb","change_verb","possession_verb","movement_verb"],"domainGroups":["employment","education","family","friendship","romance","home","money","health","free_time","technology","plans","time","place","conflict","achievement","identity","communication","nature","transport","food","animals","objects"],"adverbGroups":["frequency","intensity","manner","temporal","epistemic","place_adv"],"clauseConnectors":{"subordinate":["although","though","if","when","because","since","while","unless"],"boundary":["but","because","although","though","whereas","while","unless","if","so","since","when","then","and","or"],"coordinating":["and","or"]},"tagging":{"baseScore":1,"initialQuestion":6,"auxiliary":4,"verbAfter":{"words":["to","can","could","will","would","should","may","might","must","do","does","did","not","i","we","you","they","he","she","it"],"score":8},"nounAfter":{"words":["a","an","the","my","your","his","her","our","their","some","many","all","every","each","this","that"],"score":9},"adjectiveAfter":{"words":["am","is","are","was","were","feel","felt","seem","seems","become","became","very","really","quite","too","so","not"],"score":8},"progressiveAfter":{"words":["am","is","are","was","were","been"],"score":10},"nounBefore":{"words":["is","are","was","were","has","have","had"],"score":5},"specificVerbBonus":1}},"lexical-mappings":{"wordnetCategories":{"noun.feeling":"feeling","noun.act":"action","noun.animal":"animals","noun.artifact":"objects","noun.body":"body","noun.cognition":"cognition","noun.communication":"communication","noun.event":"event","noun.food":"food","noun.group":"group","noun.location":"place","noun.motive":"motivation","noun.object":"objects","noun.person":"people","noun.phenomenon":"nature","noun.plant":"nature","noun.possession":"money","noun.process":"process","noun.quantity":"quantity","noun.relation":"relationship","noun.shape":"shape","noun.state":"state","noun.substance":"material","noun.time":"time","verb.body":"action","verb.change":"change_verb","verb.cognition":"cognition","verb.communication":"communication_verb","verb.competition":"antagonism","verb.consumption":"action","verb.contact":"action","verb.creation":"action","verb.emotion":"feeling_verb","verb.motion":"movement_verb","verb.perception":"cognition","verb.possession":"possession_verb","verb.social":"social_verb","verb.stative":"action","verb.weather":"action"}},"morphology":{"irregular":{"be":["am","is","are","was","were","been","being"],"have":["has","had","having"],"do":["does","did","done","doing"],"go":["goes","went","gone","going"],"get":["gets","got","gotten","getting"],"make":["makes","made","making"],"take":["takes","took","taken","taking"],"give":["gives","gave","given","giving"],"see":["sees","saw","seen","seeing"],"say":["says","said","saying"],"tell":["tells","told","telling"],"think":["thinks","thought","thinking"],"feel":["feels","felt","feeling"],"know":["knows","knew","known","knowing"],"understand":["understands","understood","understanding"],"find":["finds","found","finding"],"lose":["loses","lost","losing"],"meet":["meets","met","meeting"],"leave":["leaves","left","leaving"],"come":["comes","came","coming"],"run":["runs","ran","running"],"sit":["sits","sat","sitting"],"stand":["stands","stood","standing"],"sleep":["sleeps","slept","sleeping"],"eat":["eats","ate","eaten","eating"],"drink":["drinks","drank","drunk","drinking"],"buy":["buys","bought","buying"],"sell":["sells","sold","selling"],"pay":["pays","paid","paying"],"bring":["brings","brought","bringing"],"send":["sends","sent","sending"],"hear":["hears","heard","hearing"],"read":["reads","read","reading"],"write":["writes","wrote","written","writing"],"draw":["draws","drew","drawn","drawing"],"drive":["drives","drove","driven","driving"],"fly":["flies","flew","flown","flying"],"swim":["swims","swam","swum","swimming"],"ride":["rides","rode","ridden","riding"],"choose":["chooses","chose","chosen","choosing"],"forget":["forgets","forgot","forgotten","forgetting"],"grow":["grows","grew","grown","growing"],"become":["becomes","became","becoming"],"begin":["begins","began","begun","beginning"],"keep":["keeps","kept","keeping"],"hold":["holds","held","holding"],"hurt":["hurts","hurt","hurting"],"fight":["fights","fought","fighting"],"win":["wins","won","winning"],"teach":["teaches","taught","teaching"],"learn":["learns","learned","learnt","learning"],"dream":["dreams","dreamed","dreamt","dreaming"],"speak":["speaks","spoke","spoken","speaking"],"break":["breaks","broke","broken","breaking"],"fall":["falls","fell","fallen","falling"],"rise":["rises","rose","risen","rising"],"lie":["lies","lied","lying","lay","lain"],"cut":["cuts","cut","cutting"],"put":["puts","put","putting"],"set":["sets","set","setting"],"stop":["stops","stopped","stopping"],"plan":["plans","planned","planning"],"try":["tries","tried","trying"],"worry":["worries","worried","worrying"],"prefer":["prefers","preferred","preferring"],"study":["studies","studied","studying"],"build":["builds","built","building"],"lead":["leads","led","leading"],"forgive":["forgives","forgave","forgiven","forgiving"],"lend":["lends","lent","lending"],"withdraw":["withdraws","withdrew","withdrawn","withdrawing"],"overcome":["overcomes","overcame","overcoming"],"bear":["bears","bore","borne","bearing"],"catch":["catches","caught","catching"],"hang":["hangs","hung","hanging"],"wear":["wears","wore","worn","wearing"]},"irregularPlural":{"children":"child","people":"person","men":"man","women":"woman","teeth":"tooth","feet":"foot","mice":"mouse","geese":"goose","oxen":"ox","leaves":"leaf","wives":"wife","knives":"knife","wolves":"wolf","shelves":"shelf","fish":"fish","sheep":"sheep","deer":"deer"},"contractions":{"i'm":"i am","i've":"i have","i'll":"i will","i'd":"i would","you're":"you are","you've":"you have","you'll":"you will","you'd":"you would","he's":"he is","she's":"she is","it's":"it is","that's":"that is","we're":"we are","they're":"they are","we've":"we have","they've":"they have","can't":"can not","cannot":"can not","won't":"will not","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","haven't":"have not","hasn't":"has not","hadn't":"had not","couldn't":"could not","wouldn't":"would not","shouldn't":"should not","mustn't":"must not","there's":"there is","here's":"here is","what's":"what is","who's":"who is","where's":"where is","let's":"let us"}},"reasoning":{"relations":{"larger than":{"inverse":"smaller than","transitive":true},"smaller than":{"inverse":"larger than","transitive":true},"bigger than":{"alias":"larger than"},"taller than":{"inverse":"shorter than","transitive":true},"shorter than":{"inverse":"taller than","transitive":true},"heavier than":{"inverse":"lighter than","transitive":true},"lighter than":{"inverse":"heavier than","transitive":true},"faster than":{"inverse":"slower than","transitive":true},"slower than":{"inverse":"faster than","transitive":true},"above":{"inverse":"below","transitive":true},"below":{"inverse":"above","transitive":true},"inside":{"inverse":"contains","transitive":true},"in":{"alias":"inside"},"contains":{"inverse":"inside","transitive":true},"part of":{"inverse":"has part","transitive":true},"has part":{"inverse":"part of","transitive":true},"parent of":{"inverse":"child of"},"child of":{"inverse":"parent of"},"sibling of":{"symmetric":true},"married to":{"symmetric":true},"similar to":{"symmetric":true},"next to":{"symmetric":true},"connected to":{"symmetric":true},"equal to":{"symmetric":true,"transitive":true},"ancestor of":{"inverse":"descendant of","transitive":true},"descendant of":{"inverse":"ancestor of","transitive":true}},"relationOrder":["older than","younger than","larger than","smaller than","bigger than","taller than","shorter than","heavier than","lighter than","faster than","slower than","before","after","above","below","inside","in","contains","part of","has part","parent of","child of","sibling of","married to","similar to","next to","connected to","equal to","ancestor of","descendant of"],"limits":{"maxConditionalPremises":3,"maxDerivedFacts":1200,"maxStoredFacts":250},"inheritablePredicates":["isa","property","has","can"],"relationImplications":{"parent of":"ancestor of","child of":"descendant of"},"asymmetricRelations":["older than","younger than","larger than","smaller than","taller than","shorter than","heavier than","lighter than","faster than","slower than","before","after","above","below"]},"response-templates":{"classicFallbacks":["What does that mean to you?","Could you tell me a little more about that?","What stands out to you about it?","How does that fit into the bigger picture?","What has that been like for you?","Where would you like to go with that thought?","Can you give me a specific example?","What is the part you find most interesting or difficult?"],"symbolicEmotions":{"sadness":["What feels hardest about that?","When does that sadness seem strongest?","What would you most like to be different?"],"joy":["What has been making you feel that way?","What part of that brings you the most joy?","Is there something about this moment you want to hold onto?"],"worry":["What is the main thing you are worried might happen?","What feels most uncertain about it?","Is there a particular situation that brings that feeling up?"],"anger":["What happened that brought up that anger?","What would you like the other person to understand?","What feels unfair about the situation?"],"frustration":["What has been getting in your way?","What have you already tried?","Which part is the most frustrating?"],"stress":["What is putting the most pressure on you right now?","Are there particular moments when that pressure increases?","What seems to be taking up most of your energy?"],"loneliness":["When do you notice that feeling most?","What kinds of connection do you miss?","What would feeling more connected look like?"],"fear":["What are you most afraid might happen?","When did you first notice that fear?","What feels uncertain or difficult about it?"],"pride":["What did you do that you feel proud of?","What did it take to get there?"],"relief":["What has changed to make you feel relieved?","How is the situation different now?"],"excitement":["What are you most looking forward to?","What makes this particularly exciting for you?"],"uncertainty":["Which part feels unclear?","What are the possibilities you are considering?"],"fatigue":["What has been taking up your energy lately?","When do you tend to notice that most?"],"disappointment":["What had you hoped would happen instead?","What was most disappointing about it?"],"guilt":["What do you think you wish you had done differently?","What are you holding yourself responsible for?"],"shame":["What makes that difficult to talk about?","What would you say to someone else in the same situation?"],"hope":["What are you hoping will change?","What makes that possibility important to you?"]},"symbolicTopics":{"work":["What has been happening at work lately?","Which part of your work matters most to you right now?","What would you like to change about your work situation?"],"family":["What would you like me to understand about your family?","How does that affect the way you relate to your family?"],"relationships":["What do you value most in that relationship?","What would you like to be different between you?"],"school":["What aspect of school is on your mind?","What would help you make sense of the situation?"],"health":["What part of that is most on your mind?","Is this something you have been able to discuss with a qualified professional?"],"money":["What is the main concern about money?","What would feeling more secure look like?"],"identity":["What does that say about how you see yourself?","What do you value about yourself?"],"change":["What feels most uncertain about this change?","What would you like the next chapter to look like?"],"leisure":["What do you enjoy about that?","How did you become interested in it?"]},"safetyReply":"I'm a rule-based program and cannot provide crisis support. If you or someone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or qualified professional for real support.","advancedEmotions":{"joy":["What is making that moment feel so positive?","What would you like to carry forward from that experience?"],"sadness":["What has been weighing on you most?","When is that feeling particularly noticeable?"],"worry":["What feels uncertain about the situation?","What outcome are you most concerned about?"],"fear":["What are you afraid might happen?","Is there something specific that brings that fear up?"],"anger":["What happened that left you feeling like that?","What part of the situation feels unfair?"],"frustration":["What is getting in your way?","What would make the situation easier?"],"stress":["Which of the pressures feels most urgent to you?","What is taking most of your energy?"],"fatigue":["What has been taking up your energy?","How has that been affecting your day?"],"loneliness":["What kind of connection are you missing?","When does that feeling tend to be most noticeable?"],"shame":["What makes that hard to talk about?","How would you look at this if it happened to someone else?"],"guilt":["What are you holding yourself responsible for?","What do you wish had gone differently?"],"disappointment":["What had you hoped would happen instead?","Which part of that was particularly disappointing?"],"confusion":["Which part feels unclear?","What possibilities have you considered?"],"excitement":["What are you looking forward to most?","What makes this so exciting?"],"pride":["What went into getting to this point?","What are you most pleased about?"],"relief":["What has changed to bring that relief?","What feels different now?"],"gratitude":["What has made that particularly meaningful to you?","How would you describe what you appreciate?"],"hope":["What are you hoping will change?","What makes that possibility important?"],"affection":["What is it that you value about that connection?","How did that feeling develop?"],"calm":["What contributes to feeling calmer?","What would help that feeling continue?"],"boredom":["What would you find more engaging?","What seems to be missing from your routine?"],"jealousy":["What matters most to you about that situation?","What do you think is behind that feeling?"],"grief":["What would you like to share about what you have lost?","What has been most difficult about that loss?"],"hurt":["What felt hurtful about the experience?","What would you want the other person to understand?"],"disgust":["What about that troubles you most?","What led you to react that way?"],"surprise":["What did you expect to happen instead?","What was the most unexpected part?"],"admiration":["What did you find most impressive?","How has that influenced your perspective?"],"distrust":["What has made trust difficult in that situation?","What would help you feel more certain?"],"interest":["What is it about that subject that draws your attention?","What would you like to understand about it?"]},"advancedTopics":{"employment":["What is the main challenge at work?","What part of your work would you most like to change?"],"education":["What aspect of learning or school is on your mind?","What would help you understand the situation better?"],"family":["What does that family relationship mean to you?","What would you like your family to understand?"],"friendship":["What do you value most in that friendship?","How has your relationship changed over time?"],"romance":["What matters most to you in that relationship?","What has changed between you?"],"home":["What is important to you about your home situation?","How does that affect your day-to-day life?"],"money":["What is the main concern behind that?","Which part of that situation feels most uncertain?"],"health":["What is the main thing on your mind about that?","Is that something you have been able to discuss with a qualified professional?"],"free_time":["What draws you to that activity?","What do you enjoy most about it?"],"technology":["What interests you about that technology?","What are you trying to achieve with it?"],"plans":["What matters most to you as you consider that plan?","What might stand in the way?"],"time":["How has your perspective changed over time?","What stands out to you about that period?"],"place":["What does that place mean to you?","What do you particularly remember about it?"],"conflict":["What would you most like the other person to understand?","How do you usually respond in that situation?"],"achievement":["What did you learn from that experience?","What do you consider the most important part?"],"identity":["How does that fit with the way you see yourself?","Which of your values feels most relevant?"],"communication":["What would you like to have understood differently?","What do you think was the main point of that conversation?"],"nature":["What interests you about that?","What experiences have you had with it?"],"transport":["What do you find interesting about it?","What would you like to explore about that?"],"food":["What do you enjoy about that?","Does it bring anything particular to mind?"],"animals":["What is your experience with that animal?","What interests you about it?"],"objects":["What about it is important to you?","How does it fit into what you are doing?"]},"advancedPolicy":{"mixed-emotion":["You have described more than one feeling. How do those feelings coexist for you?","Which of those feelings is taking up the most space right now?"],"scoped-negation":["If that is not quite how you feel, what would be a more accurate description?"],"causal-clause":["How strongly do you connect those two things?","What other factors, if any, play into that situation?","What happened before those feelings or events?"],"contrast-clause":["How do those two parts of the situation fit together for you?","Do you find yourself pulled in different directions by those two things?","Which side feels most significant to you?"],"criticism-frame":["How did you respond to being criticised?","What part of that interaction stayed with you?","What would you want to say in response?"],"modality":["What makes that possibility important to you?","What would you need in order for that to happen?","How certain do you feel about that?"],"ongoing-event":["How long has that been going on?","Has anything changed during that time?","What keeps that situation going?"],"unanswered-why":["I don't know the cause from what you've told me. What possible explanation comes to mind?"]}},"temporal":{"relations":{"older than":{"inverse":"younger than","transitive":true},"younger than":{"inverse":"older than","transitive":true},"before":{"inverse":"after","transitive":true},"after":{"inverse":"before","transitive":true}}}};root.ElizaRules=rules;if(typeof module!=="undefined")module.exports=rules;})(typeof window!=="undefined"?window:globalThis);

/* Deterministic WordNet dictionary, thesaurus, and lexical inference.
   Data: Open English WordNet 2025, CC BY 4.0 and Princeton WordNet notices.
   No vectors, models, embedding similarity, or runtime requests. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

if(typeof module!=='undefined'&&!root.ELIZA_WORDNET){require('./data/wordnet.js');require('./data/wikidata.js');require('./data/cmudict.js');}
// Resolve packs at use time, including in already-open historical namespaces.
const wordnet=()=>{if(!root.ELIZA_WORDNET)throw Error('WordNet must be loaded before lexical lookup');return root.ELIZA_WORDNET;};
const POS={n:'NOUN',v:'VERB',a:'ADJ',s:'ADJ',r:'ADV'},POSLABEL={n:'noun',v:'verb',a:'adjective',s:'adjective',r:'adverb'};
const normalize=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[_]+/g,' ').replace(/\s+/g,' ').replace(/^["“']|["”']$/g,'').replace(/[?!.,;:]+$/,'').trim();
const unique=a=>[...new Set(a)];
const has=(o,k)=>Object.hasOwn(o,k);
let indexedData,relIndex;function relationIndex(){const d=wordnet();if(indexedData!==d){indexedData=d;relIndex=Object.fromEntries(d.rels.map((k,i)=>[k,String(i)]));}return relIndex;}
const areaMap=R["lexical-mappings"]["wordnetCategories"];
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

/* Original, deterministic-pattern conversation engine. No network or persistent storage. */
(function(global){
const R=typeof module!=='undefined'?require('./rules.js'):global.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const reflectionMap=R["conversation"]["pronounReflections"];
function normalize(t){return t.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function trim(t){return t.trim().replace(/[.!?,;:]+$/,'')}
function reflect(t){return trim(t).toLowerCase().replace(/\b(?:i am|you are|i was|you were|i have|you have|i will|you will|i can|you can|i don't|you don't|i didn't|you didn't|i'm|you're|i've|you've|i'll|you'll|i'd|you'd|myself|yourself|yours|mine|my|your|me|you|i)\b/gi,w=>(R.conversation.phraseReflections[w.toLowerCase()]||reflectionMap[w.toLowerCase()]||w)).replace(/\bi\b/g,'I')}
const rules=R.conversation.classicRules.map(r=>[r.id,regex(r),r.responses]);
const fallbacks=R["response-templates"]["classicFallbacks"];
class Eliza{
constructor(mode='reflection'){this.mode=mode;this.turn=0;this.counts={};this.used=[];this.mem=[];this.previous='';this.closed=false}
choose(key,arr){let n=this.counts[key]||0;this.counts[key]=n+1;for(let i=0;i<arr.length;i++){const a=arr[(n+i)%arr.length];if(!this.used.slice(-6).includes(a)){this.counts[key]=n+i+1;this.used.push(a);return a}}this.used.push(arr[n%arr.length]);return arr[n%arr.length]}
reply(raw){let t=normalize(raw);if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match)return this.choose('fallback',fallbacks);
const {key,m,answers}=match;if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

/* Symbolic ELIZA: explicit lexicon, grammar, dialogue policy and evidence-based memory.
   No learned models, remote services or probabilistic classifiers. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const legacy=typeof module!=='undefined'?require('./engine.js').Eliza:root.Eliza;
const clean=s=>s.trim().replace(/[.!?;]+$/,'').trim();
const norm=s=>s.replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const lower=s=>s.toLowerCase();
const quoted=s=>'“'+clean(s).slice(0,180)+'”';
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const unique=a=>[...new Set(a)];
const emotions=R["emotions"]["symbolicWordCategories"];
const themes=Object.fromEntries(Object.entries(R.conversation.topicPatterns).map(([k,v])=>[k,regex(v)]));
const roles=R["conversation"]["personRoles"];
const aliases=R["conversation"]["roleAliases"];
const rolePattern=Object.keys(roles).join('|');
const verbs=R["grammar"]["interpersonalVerbPattern"];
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
const emotionPrompts=R["response-templates"]["symbolicEmotions"];
const themePrompts=R["response-templates"]["symbolicTopics"];
const risk=regex(R["conversation"]["safetyPattern"]);
const harmReply=R["response-templates"]["safetyReply"];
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

/* Compositional language + proof engine layered over ELIZA's original conversation modes. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const Lex=typeof module!=='undefined'?require('./lexicon.js'):root.ElizaLexicon;
const Lang=typeof module!=='undefined'?require('./language.js'):root.ElizaLanguage;
const Logic=typeof module!=='undefined'?require('./logic.js'):root.ElizaLogic;
const Symbolic=typeof module!=='undefined'?require('./symbolic.js').SymbolicEliza:root.SymbolicEliza;
const risk=regex(R["conversation"]["advancedSafetyPattern"]);
const emotionQuestions=R["response-templates"]["advancedEmotions"];
const domains=R["response-templates"]["advancedTopics"];
const sensitive=regex(R["conversation"]["sensitivePattern"]);
const personal=regex(R["conversation"]["personalPattern"]);
class AdvancedEliza extends Symbolic{
 constructor(mode='reflection',mem={}){super(mode,mem);this.logic=new Logic.LogicEngine(mem.logic);this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 snapshot(){return {...super.snapshot(),logic:this.logic.snapshot()};}
 deleteMemory(){super.deleteMemory();this.logic.clear();this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];}
 forget(kind,id){if(kind==='logic')this.logic.remove(id);else super.forget(kind,id);}
 reply(raw){
  const t=raw.trim();if(!t)return 'Take your time.';
  if(risk.test(t)||this.mode==='classic')return super.reply(t);
  const language=Lang.analyze(t);
  const explicit=/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i.test(t),body=explicit?t.replace(/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i,''):t;
  const logicMode=this.mode==='logic';
  const finish=(rule,response,why,proof=[],extra={})=>{this.turn++;this.trace={turn:this.turn,rule,why,analysis:{text:t,frames:[],topics:language.domains,affects:language.emotions},language,proof,candidates:[],response,...extra};this.recent.push(response);this.recent=this.recent.slice(-12);this.lastInput=t;return response;};
  if(/^(?:why|how)\s+(?:do you know|did you conclude|did you infer|is that true|is that false|does that follow)/i.test(t)&&this.lastLogicResult){const proof=this.lastLogicResult.proof||[];if(proof.length)return finish('proof-explanation',proof.map(p=>p.conclusion+': '+p.steps.join(' → ')).join('\n'),'Replayed the evidence trail from the previous logical answer.',proof);return finish('proof-unknown','There is no proof for my previous answer. My knowledge base did not contain enough information.','The previous result was undetermined.');}
  const ar=Logic.arithmetic(body);
  if(ar&&!sensitive.test(body))return finish('arithmetic',ar.text,'Recursive expression grammar; evaluated numeric operators without code execution.',ar.proof);
  // User-taught word definitions retain priority over the external dictionary.
  const taughtMatch=t.match(/^what (?:does|is) ["“]?([\w -]{1,40}?)["”]?(?: mean)?[?!.]*$/i);
  const taught=taughtMatch&&Object.hasOwn(this.glossary,taughtMatch[1].trim().toLowerCase());
  if(!taught&&Lex&&!sensitive.test(t)){const answer=Lex.command(body);if(answer)return finish('offline-knowledge',answer.text,'Deterministic lookup in bundled WordNet or Wikidata data.',answer.proof||[]);}
  const query=Logic.parseQuery(body);
  const known=query&&this.logic.facts().some(f=>f.s===query.s||f.s===query.originalSubject||f.o===query.s);
  if(query&&(logicMode||explicit||known&&!personal.test(t)||Lex&&query.p==='isa'&&!personal.test(t)||Lex&&query.p==='describe'&&!personal.test(t)&&Lex.lookup(query.s).length)&&!sensitive.test(t)&&!/^what do you remember/i.test(t)&&!/^(?:what is eliza|what are you|what is my )/i.test(t)){
    let result=this.logic.query(query);
    if(Lex&&result.status==='unknown'&&query.p==='isa'&&!query.neg){
      const q=Lex.taxonomy(query.originalSubject||query.s,query.o);if(q)result={status:'true',...q};
      else{const facts=this.logic.closure(query.originalSubject||query.s).filter(f=>f.p==='isa'&&!f.neg);for(const f of facts){const derived=Lex.taxonomy(f.o,query.o);if(derived){result={status:'true',text:'According to your asserted class membership and WordNet: '+(query.originalSubject||query.s)+' is a type of '+query.o+'.',proof:[{conclusion:(query.originalSubject||query.s)+' is a '+query.o,steps:[...f.proof,...derived.proof[0].steps]}]};break;}}}
    }
    if(Lex&&result.status==='unknown'&&query.p==='describe'){const d=Lex.gloss(query.s);if(d)result={status:'known',...d};}
    this.lastLogicResult=result;return finish('logic-'+result.status,result.text,'Open-world deduction: class inheritance, rule chaining, relational inference and explicit negation.',result.proof);
  }
  const statement=Logic.parseStatement(body,logicMode||explicit);
  const universal=/^(?:all|every|each|no)\s+|^if\s+.+\s+then\s+/i.test(body);
  if(statement&&(logicMode||explicit||universal)&&!sensitive.test(body)&&!personal.test(statement.s)&&!/[?]$/.test(body)){
    if(this.logic.learn(statement)){const response=statement.scope==='rule'?'I have recorded that conditional rule. You can ask me what follows from its premises.':'I have recorded that '+(statement.scope==='class'?'general rule':'fact')+' as your assertion.';return finish('logic-learn',response,'Parsed explicit premise; stored as user-supplied, not externally verified.',[{conclusion:statement.scope==='rule'?statement.source:Logic.explainFact(statement),steps:[statement.source,'Added to local knowledge base']}]);}
  }
  if(logicMode&&!/^(?:hi|hello|hey|thanks|thank you|bye|what do you remember|teach\s|remember that\s|how do you work)/i.test(t)&&!personal.test(t)&&!sensitive.test(t))return finish('logic-clarify','I could not parse that as a supported fact, rule, comparison or question. Try “Fido is a dog”, “All dogs are mammals”, or “Is Fido an animal?”','Grammar did not produce a supported logical predicate.');
  if(/^how (?:do|does) you work\b/i.test(t)&&Lex)return finish('identity','I use handwritten grammar and inference rules, an offline WordNet dictionary and thesaurus, a Wikidata snapshot, and the facts you teach me. I do not use an LLM or make internet requests to answer you.','Program identity.');
  const oldFocus=this.focus,oldQ=this.lastQuestion,oldTrace=this.trace;
  const result=super.reply(t);this.trace.language=language;
  this.languageHistory.push({text:t,language});this.languageHistory=this.languageHistory.slice(-20);
  // Preserve safety, explicit memory, identity, and context links from the prior engine.
  const strong=/^(?:safety|identity|farewell|recall|fact-query|teach|definition|confirmed|rejected|contradiction|relationship-analogy|analogy-followup|response-followup|new-fact|clarification|tentative|repeat|greeting|courtesy|decision)/;
  if(strong.test(this.trace.rule))return result;
  const possible=[];
  const propose=(rule,score,arr,why)=>possible.push(...arr.map(text=>({rule,score:score-(this.recent.includes(text)?35:0),text,why})));
  // Clause-local emotion: never attribute another person's emotional state to the speaker.
  const self=language.frames.filter(f=>/^i$/i.test(f.subject)&&['be','feel','become','seem','experience','get','remain'].includes(f.verb));
  const emotions=self.flatMap(f=>f.affect.filter(a=>!a.negated));
  if(emotions.length){
   const e=emotions[0],distinct=[...new Set(emotions.map(a=>a.category))];
   if(distinct.length>1)propose('mixed-emotion',R.conversation.advancedPriorities["mixed-emotion"],R["response-templates"].advancedPolicy["mixed-emotion"],'Separate emotion predicates in first-person clauses.');
   else if(!this.trace.rule.startsWith('emotion:'))propose('expanded-emotion:'+e.category,R.conversation.advancedPriorities["expanded-emotion"],emotionQuestions[e.category]||['What has brought up that feeling?'],'Expanded semantic lexicon matched '+e.word+' → '+e.category+' in a first-person clause.');
  }
  if(self.some(f=>f.affect.some(a=>a.negated)))propose('scoped-negation',R.conversation.advancedPriorities["scoped-negation"],R["response-templates"].advancedPolicy["scoped-negation"],'Negation applies to the emotion within its clause, not to unrelated clauses.');
  const causal=language.frames.find(f=>f.connector==='because'||f.connector==='since');
  const contrast=language.frames.find(f=>['but','although','though','whereas','however'].includes(f.connector));
  if(causal&&language.frames.length>1)propose('causal-clause',R.conversation.advancedPriorities["causal-clause"],R["response-templates"].advancedPolicy["causal-clause"],'Subordinate causal clause linked two propositions without assuming the cause is verified.');
  if(contrast&&language.frames.length>1)propose('contrast-clause',R.conversation.advancedPriorities["contrast-clause"],R["response-templates"].advancedPolicy["contrast-clause"],'Contrast conjunction detected across separate clauses.');
  const critique=language.frames.find(f=>f.features.includes('criticism')&&!f.negated&&f.subject&&!/^i$/i.test(f.subject));
  if(critique&&!this.trace.rule.includes('interpersonal'))propose('criticism-frame',R.conversation.advancedPriorities["criticism-frame"],R["response-templates"].advancedPolicy["criticism-frame"],'Semantic verb family (criticism), with separate subject and predicate.');
  if(language.frames.some(f=>f.modal&&/^i$/i.test(f.subject)&&!f.question))propose('modality',R.conversation.advancedPriorities["modality"],R["response-templates"].advancedPolicy["modality"],'Modal verb detected; distinguish possibility or obligation from an actual event.');
  if(language.frames.some(f=>f.aspect==='perfect progressive'&&/^i$/i.test(f.subject)))propose('ongoing-event',R.conversation.advancedPriorities["ongoing-event"],R["response-templates"].advancedPolicy["ongoing-event"],'Perfect-progressive aspect indicates an ongoing situation.');
  for(const domain of language.domains)if(domains[domain])propose('lexical-domain:'+domain,63,domains[domain],'Expanded semantic noun group: '+domain+'.');
  // Separate question from declarative statement; do not pretend to have general world knowledge.
  if(language.frames[0]?.question&&language.frames[0]?.wh==='why'&&!personal.test(t))propose('unanswered-why',R.conversation.advancedPriorities["unanswered-why"],R["response-templates"].advancedPolicy["unanswered-why"],'Why-question without an applicable causal fact.');
  const baseScore=this.trace.candidates?.[0]?.score??70;
  possible.sort((a,b)=>b.score-a.score);
  const best=possible[0];
  if(best&&best.score>baseScore){
   if(this.recent.at(-1)===result)this.recent.pop();this.recent.push(best.text);this.recent=this.recent.slice(-12);this.lastQuestion='detail';
   this.trace={...this.trace,rule:best.rule,why:best.why,response:best.text,language,candidates:[...possible,...(this.trace.candidates||[])].sort((a,b)=>b.score-a.score).slice(0,10)};return best.text;
  }
  return result;
 }
}
root.AdvancedEliza=AdvancedEliza;if(typeof module!=='undefined')module.exports=AdvancedEliza;
})(typeof window!=='undefined'?window:globalThis);

return window;};
const manifest=[{"id":"1","title":"Classic","revision":"9ec8e25dd8c4cb99f360b31dc2dc5ec379e0922f","constructor":"Eliza","modes":["classic"],"knowledge":false},{"id":"2","title":"Symbolic","revision":"39bf817faf65401fc425dab99abf9f5e5f2c478e","constructor":"SymbolicEliza","modes":["reflection","curious"],"knowledge":false},{"id":"3","title":"Grammar & logic","revision":"00e7b9a575295e1de61f8ee29d90c36c75cf5743","constructor":"AdvancedEliza","modes":["reflection","curious","logic"],"knowledge":false},{"id":"4","title":"Offline knowledge","revision":"16dcde191ab0a2e11197d6fec7b62193153a6c65","constructor":"AdvancedEliza","modes":["reflection","curious","logic"],"knowledge":true},{"id":"4.1","title":"Modular rules","revision":"45dbc9fcdd7aa2dcc2e3039ed9d65429254905ef","constructor":"AdvancedEliza","modes":["reflection","curious","logic"],"knowledge":true},{"id":"5","title":"Symbolic workspace","revision":"b6a4c1808d664543ef7d39ae2b1a18585e00e0a3 (unchanged base engine)","constructor":"AdvancedEliza","modes":["reflection","curious","logic"],"knowledge":true},{"id":"6","title":"Conversational engine","revision":"current","constructor":"ConversationalEliza","modes":["reflection","curious","logic"],"knowledge":true}];

const spaces=new Map();
function get(id){
 const info=manifest.find(v=>v.id===id);if(!info)throw Error('Unknown ELIZA version '+id);
 if(id==='5'||id==='6')return {info,space:root};
 if(!spaces.has(id)){const space={};for(const key of ['ELIZA_WORDNET','ELIZA_WIKIDATA','ELIZA_CMUDICT','ElizaPackGrammarTraceOnly'])Object.defineProperty(space,key,{get:()=>root[key]});spaces.set(id,loaders[id](space,undefined));}
 return {info,space:spaces.get(id)};
}
function create(id,mode,memory={}){
 const {info,space}=get(id);const C=space[info.constructor];const selected=info.modes.includes(mode)?mode:info.modes[0];const engine=new C(selected,memory);
 return {engine,info,space};
}
function makeChat(id,mode,memory={},persist=false){
 const {engine,info,space}=create(id,mode,memory);
 return {id,engine,info,space,mode:engine.mode,history:[],persist};
}
const api={manifest,get,create,makeChat};root.ElizaVersions=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
