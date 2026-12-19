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
