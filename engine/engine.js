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
reply(raw){let t=normalize(raw);this.trace={rule:'empty-input',normalized:t};if(!t)return 'Take your time.';this.turn++;
if(/\b(?:kill myself|end my life|take my own life|want to die|suicid(?:e|al)|hurt myself|self[- ]harm|kill someone|hurt someone|kill them)\b/i.test(t)){this.trace.rule='safety';return "I'm only a simple program, and I can't provide crisis support. If you or anyone else may be in immediate danger, please contact local emergency services now. If you can, reach out to a trusted person or a qualified professional for real support."}
if(this.closed){this.trace.rule='welcome-back';this.closed=false;return "Welcome back. What would you like to talk about?"}
if(t.toLowerCase()===this.previous){this.trace.rule='repeat';return this.choose('repeat',["You mentioned that just now. What would you like to add?","It sounds as if that's important to you. Can you say more?","What else comes to mind when you think about that?"])}this.previous=t.toLowerCase();
const parts=t.split(/(?<=[.!?])\s+|[;\n]+/).map(trim).filter(Boolean);let match=null;for(const [key,pattern,answers] of rules){for(const p of [...parts].reverse()){const m=p.match(pattern);if(m){match={key,m,answers,p};break}}if(match)break}
const memoryMatch=t.match(/\b(?:my (?:work|job|school|family|mother|father|mum|mom|dad|son|daughter|friend|partner|wife|husband|boss|child|children|exam|career)|i (?:feel|felt|want|need|wish|remember|think)\s+[^.!?;]{3,90})/i);
if(memoryMatch&&this.mode!=='classic'){let topic=trim(memoryMatch[0]);if(!this.mem.some(m=>m.topic.toLowerCase()===topic.toLowerCase()))this.mem.push({topic,turn:this.turn,used:false});if(this.mem.length>12)this.mem.shift()}
if(this.mode!=='classic'&&(!match||['i','my','yes','no','uncertain','question'].includes(match.key))&&this.turn%3===0){const memory=this.mem.find(m=>!m.used&&this.turn-m.turn>=2);if(memory){memory.used=true;this.trace.rule='memory-recall';return 'Earlier, you mentioned “'+memory.topic+'”. Does that connect with what we’re talking about now?'}}
if(!match){this.trace.rule='fallback';return this.choose('fallback',fallbacks);}
const {key,m,answers}=match;this.trace={rule:key,normalized:t,clause:match.p,capture:m[1]||'',reflected:reflect(m[1]||'that')};if(key==='bye')this.closed=true;if(this.mode==='classic'&&key==='feel')return this.choose('classicfeel',['What makes you feel that way?','Do you often feel {0}?','Tell me more about such feelings.']).replace('{0}',reflect(m[1]||''));let chosen=this.choose(key,answers);return chosen.replace(/\{0\}/g,reflect(m[1]||'that'))}
}
global.Eliza=Eliza;if(typeof module!=='undefined')module.exports={Eliza,reflect};
})(typeof window!=='undefined'?window:globalThis);

