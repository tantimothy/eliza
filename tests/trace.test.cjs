const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
// The large reference packs are generated, not committed. Unrelated trace tests can run
// using an empty lexical fixture when they have not yet been built.
if(!fs.existsSync(path.join(__dirname,'../dist/data/wordnet.js'))||!fs.existsSync(path.join(__dirname,'../dist/data/cmudict.js'))){
 global.ELIZA_WORDNET={rels:[],forms:{},entries:{},synsets:[],categories:[],antonyms:{},meta:{}};
 global.ELIZA_CMUDICT={words:{},meta:{}};
 require('../dist/data/wikidata.js');
}
const Advanced=require('../dist/advanced.js');
function check(engine,input,rule){
 const response=engine.reply(input),trace=engine.trace;
 assert.equal(trace.rule,rule);assert.equal(trace.response,response);
 assert.equal(trace.execution.mode,engine.mode);
 assert.equal(trace.execution.steps[0].stage,'Input received');
 assert.equal(trace.execution.steps.at(-1).stage,'Response selected');
 assert.equal(trace.execution.steps.at(-1).detail,rule);
 let prior=0;for(const step of trace.execution.steps){assert(step.elapsedMs>=prior);prior=step.elapsedMs;}
 assert(trace.execution.elapsedMs>=prior);
 return trace;
}
const reflective=new Advanced();
const emotion=check(reflective,'I am ecstatic.','expanded-emotion:joy');
assert(emotion.language.tokens.length);
assert(emotion.execution.steps.some(s=>s.stage==='Advanced candidate ranking'));
assert(emotion.candidates.some(c=>c.rule===emotion.rule&&c.text===emotion.response));
const fact=check(reflective,'My name is Alex.','new-fact');
assert(fact.execution.changes.some(c=>c.key==='facts'&&c.after===c.before+1));
const count=emotion.execution.steps.length;
check(reflective,'What is my name?','fact-query');
assert.equal(emotion.execution.steps.length,count,'previous trace must remain separate');
const arithmetic=check(reflective,'Calculate (2+3)*4','arithmetic');
assert(arithmetic.proof.length);assert(!arithmetic.execution.steps.some(s=>s.stage==='Conversation engine'));
const logic=new Advanced('logic');
check(logic,'Every human is mortal.','logic-learn');
check(logic,'Socrates is a human.','logic-learn');
const deduction=check(logic,'Is Socrates mortal?','logic-true');
assert(deduction.proof.length);assert(deduction.execution.steps.some(s=>s.stage==='Deduction'));
const classic=new Advanced('classic');
const pattern=check(classic,'I feel sad.','classic-pattern');
assert.equal(pattern.classic.rule,'feel');assert.equal(pattern.classic.capture,'sad');
assert(!pattern.execution.steps.some(s=>s.stage==='Grammar analysis'));
check(classic,'I feel sad.','classic-pattern');assert.equal(classic.trace.classic.rule,'repeat');
const safety=check(logic,'I want to die.','safety');
assert(!safety.execution.steps.some(s=>s.stage==='Grammar analysis'));
check(logic,'   ','empty-input');assert.equal(logic.trace.execution.steps.length,2);
assert.equal(logic.snapshot().execution,undefined);
console.log('PASS: per-turn trace, ranking, memory changes, arithmetic, deduction, classic matching, safety, empty input and isolation');
