/* Controlled semantic role grammar and compositional realization. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const cfg=R.semantics,clean=s=>s.trim().replace(/[.!?]+$/,'').trim(),norm=s=>clean(s).toLowerCase().replace(/^(a|an|the) /,'');
const forms=Object.entries(cfg.frames).flatMap(([lemma,f])=>f.forms.map(word=>({word,lemma,f})));
const cap=s=>s[0].toUpperCase()+s.slice(1),same=(a,b)=>norm(a||'')===norm(b||'');
function parse(raw,previous){let t=clean(raw),time=null;const tm=t.match(new RegExp(cfg.timePattern,'i'));if(tm){time=tm[1];t=t.slice(0,tm.index).trim();}
 if(/[?]$/.test(raw.trim())||/\b(?:not|never|may|might|could|should|would|will)\b/i.test(t))return null;
 const m=t.match(/^([A-Z][\w-]*(?: [A-Z][\w-]*)?)\s+(\w+)\s+(.+)$/);if(!m)return null;
 const v=forms.find(x=>x.word===m[2].toLowerCase());if(!v)return null;
 let agent=m[1],rest=m[3],recipient=null,theme=rest;
 if(v.f.roles.includes('recipient')){const to=rest.match(/^(.+?)\s+to\s+(.+)$/i);const dit=rest.match(/^([A-Z][\w-]*(?: [A-Z][\w-]*)?|him|her|them)\s+(.+)$/);if(to){theme=to[1];recipient=to[2];}else if(dit){recipient=dit[1];theme=dit[2];}else return null;}
 if(/^(he|she|they|it)$/i.test(agent)||/^(him|her|them|it)$/i.test(recipient||''))return null; // Avoid guessing pronoun gender or identity.
 if(!theme||theme.length>160||agent.length>80||recipient?.length>80)return null;
 return {verb:v.lemma,agent,theme,recipient,time,tense:v.word===v.f.past?'past':'present',source:raw};
}
function realize(e,voice='active'){const f=cfg.frames[e.verb];if(!f)return '';const time=e.time?' '+e.time:'';if(voice==='passive'){const plural=/^(?:many|several|two|three|these|those)\b/i.test(e.theme);return cap(e.theme)+' '+(e.tense==='past'?(plural?'were':'was'):(plural?'are':'is'))+' '+f.participle+(e.recipient?' to '+e.recipient:'')+' by '+e.agent+time+'.';}const verb=e.tense==='past'?f.past:f.forms[1]||e.verb;return e.agent+' '+verb+(e.recipient?' '+e.recipient:'')+' '+e.theme+time+'.';}
function ask(raw,events){const t=clean(raw);let m,role=null,verb=null,agent=null,recipient=null,theme=null;
 const last=events.at(-1);
 if(last&&/^(?:who received it|when did (?:that|it) happen|what was (?:given|sent|lent|shown))$/i.test(t)){const role=/^who/i.test(t)?'recipient':/^when/i.test(t)?'time':'theme';return {text:last[role]?last[role]+'.':'That role was not specified.',proof:[{conclusion:'Most recent stored event reference',steps:[last.source,'Resolved it/that to the latest event',role]}]};}
 if((m=t.match(/^what did (.+?) receive(?: from (.+))?$/i))){recipient=m[1];agent=m[2];role='theme';verb='give';}
 else if((m=t.match(/^(what|when|who) did (.+?) (\w+)(?: (.+))?$/i))){role=m[1].toLowerCase()==='when'?'time':m[1].toLowerCase()==='who'?'recipient':'theme';agent=m[2];verb=m[3].toLowerCase();if(m[4]){if(role==='theme')recipient=m[4];else theme=m[4];}}
 else if((m=t.match(/^who (\w+) (.+)$/i))){const v=forms.find(x=>x.word===m[1].toLowerCase());if(!v)return null;role='agent';verb=v.lemma;theme=m[2];}
 else return null;
 if(!cfg.frames[verb])return null;
 const found=events.filter(e=>e.verb===verb&&(!agent||same(e.agent,agent))&&(!recipient||same(e.recipient,recipient))&&(!theme||same(e.theme,theme)));
 if(!found.length)return null;const values=[...new Set(found.map(e=>e[role]).filter(Boolean))];return {text:values.length?values.join('; ')+'.':'That role was not specified in the recorded event.',proof:found.map(e=>({conclusion:role,steps:[e.source,'Semantic frame: '+e.verb,realize(e)]}))};
}
const api={parse,realize,ask};root.ElizaSemantics=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
