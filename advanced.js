/* Compositional language + proof engine layered over ELIZA's original conversation modes. */
(function(root){
'use strict';
const R=typeof module!=='undefined'?require('./rules.js'):root.ElizaRules;
const regex=x=>new RegExp(x.pattern,x.flags);

const Multi=typeof module!=='undefined'?require('./multilingual.js'):root.ElizaMultilingual;
const Cog=typeof module!=='undefined'?require('./cognition.js'):root.ElizaCognition;
const Ref=typeof module!=='undefined'?require('./reference.js'):root.ElizaReference;
const DL=typeof module!=='undefined'?require('./datalog.js'):root.ElizaDatalog;
const Sem=typeof module!=='undefined'?require('./semantics.js'):root.ElizaSemantics;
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
 constructor(mode='reflection',mem={}){super(mode,mem);this.logic=new Logic.LogicEngine(mem.logic);this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];this.hornFacts=Array.isArray(mem.hornFacts)?mem.hornFacts.slice(-250):[];this.hornRules=Array.isArray(mem.hornRules)?mem.hornRules.slice(-100):[];this.semanticEvents=Array.isArray(mem.semanticEvents)?mem.semanticEvents.slice(-R.semantics.maxEvents):[];this.cognition=new Cog.Cognition(mem.cognition);}
 snapshot(){return {...super.snapshot(),logic:this.logic.snapshot(),hornFacts:this.hornFacts,hornRules:this.hornRules,semanticEvents:this.semanticEvents,cognition:this.cognition.snapshot()};}
 deleteMemory(){super.deleteMemory();this.logic.clear();this.lastLogicResult=null;this.languageHistory=[];this.dialogue=[];this.hornFacts=[];this.hornRules=[];this.semanticEvents=[];this.cognition.clear();}
 forget(kind,id){if(kind==='logic')this.logic.remove(id);else if(kind==='horn-fact')this.hornFacts.splice(Number(id),1);else if(kind==='horn-rule')this.hornRules.splice(Number(id),1);else if(kind==='semantic-event')this.semanticEvents.splice(Number(id),1);else if(kind==='belief')this.cognition.beliefs.splice(Number(id),1);else if(kind==='goal')this.cognition.goals.splice(Number(id),1);else super.forget(kind,id);}
 // A turn trace is observational: no additional rule evaluations or response generation.
 reply(raw){
  const clock=()=>typeof performance!=='undefined'?performance.now():Date.now();
  const start=clock(),steps=[];
  const record=(stage,detail='')=>steps.push({stage,detail,elapsedMs:clock()-start});
  const memory=()=>({facts:this.facts,people:this.people,topics:this.topics,events:this.events,links:this.links,definitions:this.glossary,logic:this.logic.snapshot(),hornFacts:this.hornFacts,hornRules:this.hornRules,semanticEvents:this.semanticEvents,beliefs:this.cognition.beliefs,goals:this.cognition.goals,actions:this.cognition.actions});
  const state=()=>Object.fromEntries(Object.entries(memory()).map(([key,value])=>[key,{count:Object.keys(value||{}).length,contents:JSON.stringify(value)}]));
  const before=state();
  this.trace=null;
  record('Input received',this.mode+' mode');
  const response=this.processReply(raw,record);
  if(!this.trace)this.trace={turn:this.turn,rule:'empty-input',why:'No non-whitespace input.',response,candidates:[]};
  const after=state();
  const changes=Object.keys(before).filter(key=>before[key].contents!==after[key].contents).map(key=>({key,before:before[key].count,after:after[key].count}));
  if(changes.length)record('Memory updated',changes.map(x=>x.key+': '+x.before+' → '+x.after+(x.before===x.after?' (modified)':'')).join(', '));
  record('Response selected',this.trace.rule);
  this.trace={...this.trace,response,execution:{mode:this.mode,steps,changes,elapsedMs:clock()-start}};
  return response;
 }
 processReply(raw,record){
  const t=raw.trim();if(!t)return 'Take your time.';
  record('Safety / mode routing','Check fixed safeguards and classic mode');
  if(risk.test(t)||this.mode==='classic'){
   const response=super.reply(t);
   if(this.trace.rule==='classic-pattern')record('Classic pattern',this.legacy.trace?.rule||'classic-pattern');
   else record('Fixed safety response','Conversation rules bypassed');
   return response;
  }
  const language=Lang.analyze(t);
  record('Grammar analysis',language.tokens.length+' tokens · '+language.frames.length+' clause frames');
  const explicit=/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i.test(t),body=explicit?t.replace(/^(?:logic|reason|assume|assert|fact|teach fact)\s*[: ]\s*/i,''):t;
  const logicMode=this.mode==='logic';
  const finish=(rule,response,why,proof=[],extra={})=>{this.turn++;this.trace={turn:this.turn,rule,why,analysis:{text:t,frames:[],topics:language.domains,affects:language.emotions},language,proof,candidates:[],response,...extra};this.recent.push(response);this.recent=this.recent.slice(-12);this.lastInput=t;return response;};
  record('Previous proof check','Look for a request to explain the last deduction');
  if(/^(?:why|how)\s+(?:do you know|did you conclude|did you infer|is that true|is that false|does that follow)/i.test(t)&&this.lastLogicResult){const proof=this.lastLogicResult.proof||[];if(proof.length)return finish('proof-explanation',proof.map(p=>p.conclusion+': '+p.steps.join(' → ')).join('\n'),'Replayed the evidence trail from the previous logical answer.',proof);return finish('proof-unknown','There is no proof for my previous answer. My knowledge base did not contain enough information.','The previous result was undetermined.');}
  if(!sensitive.test(t)){
   record('Reference lookup','Multilingual / linguistic / ontology command checks');
   const ref=Multi.command(t)||Ref.command(t);if(ref)return finish('reference-knowledge',ref.text,'Offline linguistic or ontology index.',ref.proof);
   record('Symbolic commands','Planning, beliefs, constraints and other bounded algorithms');
   const cog=this.cognition.command(t,{logic:this.logic,lex:Lex,hornFacts:this.hornFacts,hornRules:this.hornRules});if(cog)return finish(cog.rule,cog.text,'Explicit bounded symbolic algorithm or local rule table.',cog.proof);
   record('Horn rule interpreter','Check explicit fact, rule or query syntax');
   try{
    let m;
    if((m=t.match(/^horn (fact|rule|query):\s*(.+)$/i))){
     const op=m[1].toLowerCase(),expr=m[2].replace(/[.?!]+$/,'');
     const db=new DL.Datalog(this.hornFacts,[...R.inference.rules,...this.hornRules],R.inference.limits);
     if(op==='fact'){const atom=DL.parseAtom(expr);if(db.add(atom)){this.hornFacts.push(atom);this.hornFacts=this.hornFacts.slice(-250);}return finish('horn-learn','Recorded '+expr+' as your assertion.','Validated ground predicate.');}
     if(op==='rule'){const rule=DL.parseRule(expr);db.rule(rule);this.hornRules.push(rule);this.hornRules=this.hornRules.slice(-100);return finish('horn-learn','Recorded the conditional rule.','Validated range-restricted Horn clause.');}
     const q=db.query(DL.parseAtom(expr)),proof=q.results.map(x=>({conclusion:x.atom.join(' '),steps:x.steps}));this.lastLogicResult={proof};
     return finish('horn-query',q.results.length?q.results.map(x=>x.atom[0]+'('+x.atom.slice(1).join(', ')+')').join('; ')+'.'+(q.truncated?' Search limit reached.':''):'Not derivable from the stored facts'+(q.truncated?' within the search limit.':'.'),'Bounded forward chaining with variable unification.',proof);
    }
   }catch(error){return finish('horn-invalid','Could not process that rule: '+error.message,'Rule validation rejected the expression.');}
   record('Semantic events','Check event frames and stored event queries');
   const inspect=t.match(/^semantic parse:\s*(.+)$/i);if(inspect){const e=Sem.parse(inspect[1]);return finish('semantic-parse',e?JSON.stringify(e,null,2):'No supported event frame found.','Controlled role grammar; not unrestricted parsing.');}
   let m=t.match(/^(?:paraphrase|passive):\s*(.+)$/i);
   if(m){const e=Sem.parse(m[1]);if(e)return finish('semantic-generate',Sem.realize(e,/^passive:/i.test(t)?'passive':'active'),'Compositional sentence generation from semantic roles.');}
   const ans=Sem.ask(t,this.semanticEvents);if(ans)return finish('semantic-answer',ans.text,'Query matched a stored event role.',ans.proof);
   const event=Sem.parse(t.replace(/^event:\s*/i,''));if(event&&(logicMode||/^event:/i.test(t))){this.semanticEvents.push(event);this.semanticEvents=this.semanticEvents.slice(-R.semantics.maxEvents);return finish('semantic-learn','Recorded the event: '+Sem.realize(event),'Stored agent, action, theme, recipient and time as an assertion.',[{conclusion:'Event',steps:[event.source,JSON.stringify(event)]}]);}
  }
  record('Arithmetic check','Try expression grammar');
  const ar=Logic.arithmetic(body);
  if(ar&&!sensitive.test(body))return finish('arithmetic',ar.text,'Recursive expression grammar; evaluated numeric operators without code execution.',ar.proof);
  // User-taught word definitions retain priority over the external dictionary.
  record('Dictionary / taught vocabulary','Check local lexical lookup and user definitions');
  const taughtMatch=t.match(/^what (?:does|is) ["“]?([\w -]{1,40}?)["”]?(?: mean)?[?!.]*$/i);
  const taught=taughtMatch&&Object.hasOwn(this.glossary,taughtMatch[1].trim().toLowerCase());
  if(!taught&&Lex&&!sensitive.test(t)){const answer=Lex.command(body);if(answer)return finish('offline-knowledge',answer.text,'Deterministic lookup in bundled WordNet or Wikidata data.',answer.proof||[]);}
  record('Logical query check','Parse predicates and check deduction eligibility');
  const query=Logic.parseQuery(body);
  const known=query&&this.logic.facts().some(f=>f.s===query.s||f.s===query.originalSubject||f.o===query.s);
  if(query&&(logicMode||explicit||known&&!personal.test(t)||Lex&&query.p==='isa'&&!personal.test(t)||Lex&&query.p==='describe'&&!personal.test(t)&&Lex.lookup(query.s).length)&&!sensitive.test(t)&&!/^what do you remember/i.test(t)&&!/^(?:what is eliza|what are you|what is my )/i.test(t)){
    record('Deduction',query.p+' · '+query.s+' · '+(query.o||''));
    let result=this.logic.query(query);
    if(Lex&&result.status==='unknown'&&query.p==='isa'&&!query.neg){
      const q=Lex.taxonomy(query.originalSubject||query.s,query.o);if(q)result={status:'true',...q};
      else{const facts=this.logic.closure(query.originalSubject||query.s).filter(f=>f.p==='isa'&&!f.neg);for(const f of facts){const derived=Lex.taxonomy(f.o,query.o);if(derived){result={status:'true',text:'According to your asserted class membership and WordNet: '+(query.originalSubject||query.s)+' is a type of '+query.o+'.',proof:[{conclusion:(query.originalSubject||query.s)+' is a '+query.o,steps:[...f.proof,...derived.proof[0].steps]}]};break;}}}
    }
    if(Lex&&result.status==='unknown'&&query.p==='describe'){const d=Lex.gloss(query.s);if(d)result={status:'known',...d};}
    this.lastLogicResult=result;return finish('logic-'+result.status,result.text,'Open-world deduction: class inheritance, rule chaining, relational inference and explicit negation.',result.proof);
  }
  record('Fact / rule check','Parse potentially teachable statements');
  const statement=Logic.parseStatement(body,logicMode||explicit);
  const universal=/^(?:all|every|each|no)\s+|^if\s+.+\s+then\s+/i.test(body);
  if(statement&&(logicMode||explicit||universal)&&!sensitive.test(body)&&!personal.test(statement.s)&&!/[?]$/.test(body)){
    if(this.logic.learn(statement)){const response=statement.scope==='rule'?'I have recorded that conditional rule. You can ask me what follows from its premises.':'I have recorded that '+(statement.scope==='class'?'general rule':'fact')+' as your assertion.';return finish('logic-learn',response,'Parsed explicit premise; stored as user-supplied, not externally verified.',[{conclusion:statement.scope==='rule'?statement.source:Logic.explainFact(statement),steps:[statement.source,'Added to local knowledge base']}]);}
  }
  if(logicMode&&!/^(?:hi|hello|hey|thanks|thank you|bye|what do you remember|teach\s|remember that\s|how do you work)/i.test(t)&&!personal.test(t)&&!sensitive.test(t))return finish('logic-clarify','I could not parse that as a supported fact, rule, comparison or question. Try “Fido is a dog”, “All dogs are mammals”, or “Is Fido an animal?”','Grammar did not produce a supported logical predicate.');
  if(/^how (?:do|does) you work\b/i.test(t)&&Lex)return finish('identity','I use handwritten grammar and inference rules, an offline WordNet dictionary and thesaurus, a Wikidata snapshot, and the facts you teach me. I do not use an LLM or make internet requests to answer you.','Program identity.');
  record('Conversation engine','Apply memory, context and dialogue rules');
  const result=super.reply(t);this.trace.language=language;
  this.languageHistory.push({text:t,language});this.languageHistory=this.languageHistory.slice(-20);
  // Preserve safety, explicit memory, identity, and context links from the prior engine.
  const strong=/^(?:safety|identity|farewell|recall|fact-query|teach|definition|confirmed|rejected|contradiction|relationship-analogy|analogy-followup|response-followup|new-fact|clarification|tentative|repeat|greeting|courtesy|decision)/;
  record('Base rule selected',this.trace.rule);
  if(strong.test(this.trace.rule)){record('Priority protection','Preserve explicit or context-sensitive result');return result;}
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
  record('Advanced candidate ranking',possible.length+' advanced candidates; base priority '+baseScore+(best?'; best advanced priority '+best.score:''));
  // Retain losing advanced candidates too; selection still uses the original strict comparison.
  const ranked=[...(this.trace.candidates||[]),...possible].sort((a,b)=>b.score-a.score);
  this.trace.candidates=ranked.slice(0,10).map(({rule,score,text,why})=>({rule,score,text,why}));

  if(best&&best.score>baseScore){
   if(this.recent.at(-1)===result)this.recent.pop();this.recent.push(best.text);this.recent=this.recent.slice(-12);this.lastQuestion='detail';
   this.trace={...this.trace,rule:best.rule,why:best.why,response:best.text,language,candidates:this.trace.candidates};return best.text;
  }
  return result;
 }
}
root.AdvancedEliza=AdvancedEliza;if(typeof module!=='undefined')module.exports=AdvancedEliza;
})(typeof window!=='undefined'?window:globalThis);

