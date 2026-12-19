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
