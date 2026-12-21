/* Local transcript exports. No engine calls, storage or network access. */
(function(root){
'use strict';
const copyTrace=trace=>trace==null?null:JSON.parse(JSON.stringify(trace));
function record(role,message,trace,mode,at=new Date().toISOString()){
 return {role,message,mode,at,trace:copyTrace(trace)};
}
function traceText(trace){
 if(!trace)return 'Execution trace: not recorded for this message.';
 const lines=['Execution trace:'];
 const rule=trace.classic?.rule?'classic · '+trace.classic.rule:trace.rule;
 if(rule)lines.push('  Selected rule: '+rule);
 if(trace.why)lines.push('  Reason: '+trace.why);
 const e=trace.execution;
 if(e){
  if(e.mode)lines.push('  Mode: '+e.mode);
  if(Number.isFinite(e.elapsedMs))lines.push('  Elapsed: '+e.elapsedMs+' ms');
  if(e.steps?.length){
   lines.push('  Execution path:');
   for(const [i,step] of e.steps.entries())lines.push('    '+(i+1)+'. '+step.stage+(Number.isFinite(step.elapsedMs)?' ('+step.elapsedMs+' ms)':'')+(step.detail?' — '+step.detail:''));
  }
  if(e.changes?.length){lines.push('  Memory changes:');for(const c of e.changes)lines.push('    '+c.key+': '+c.before+' → '+c.after+(c.before===c.after?' (modified)':''));}
 }
 if(trace.dialogue){const d=trace.dialogue;lines.push('  Dialogue topic: '+(d.topic||'none'),'  Topic stack: '+((d.stack||[]).join(' → ')||'empty'));if(d.pending)lines.push('  Pending follow-up: '+d.pending);}
 if(trace.classic){const c=trace.classic;for(const [key,label] of [['normalized','Normalized input'],['clause','Matched clause'],['capture','Captured'],['reflected','Reflected']])if(c[key]!=null)lines.push('  '+label+': '+c[key]);}
 if(trace.language){
  const l=trace.language;lines.push('  Grammar: '+(l.structure||'unknown'));
  if(l.frames?.length){lines.push('  Clause structure:');for(const f of l.frames)lines.push('    '+Object.entries(f).map(([k,v])=>k+': '+(typeof v==='object'?JSON.stringify(v):v)).join(' | '));}
  if(l.tokens?.length){lines.push('  Tokens:');for(const t of l.tokens)lines.push('    '+(t.original||t.word||'')+' · '+(t.pos||'')+(t.lemma?' · lemma: '+t.lemma:''));}
 }
 if(trace.proof?.length){lines.push('  Evidence & proof:');for(const p of trace.proof){lines.push('    '+p.conclusion);for(const [i,step] of (p.steps||[]).entries())lines.push('      '+(i+1)+'. '+step);}}
 if(trace.candidates?.length){lines.push('  Ranked response alternatives (rule priorities, not confidence):');for(const c of trace.candidates)lines.push('    '+c.rule+' · '+c.score+(c.rule===trace.rule&&c.text===trace.response?' (selected)':'')+': '+c.text+(c.why?' — '+c.why:''));}
 // A lossless JSON section preserves all available fields, even those unknown to this formatter.
 lines.push('  Complete recorded trace (JSON):',...JSON.stringify(trace,null,2).split('\n').map(s=>'    '+s));
 return lines.join('\n');
}
function serialize(messages,{version,mode,format='trace',exportedAt=new Date().toISOString()}={}){
 const id=String(version??'unknown'),base='eliza-'+id+'-conversation';
 if(format==='text')return {filename:base+'.txt',type:'text/plain;charset=utf-8',content:messages.map(m=>m.role+': '+m.message).join('\n\n')};
 if(format==='json'){
  const data={schemaVersion:1,elizaVersion:id,modeAtExport:mode,exportedAt,messages:messages.map(m=>({role:m.role,message:m.message,mode:m.mode??null,at:m.at??null,trace:copyTrace(m.trace)}))};
  return {filename:base+'-trace.json',type:'application/json;charset=utf-8',content:JSON.stringify(data,null,2)};
 }
 if(format!=='trace')throw Error('Unknown transcript export format');
 const header=['ELIZA '+id+' — transcript with execution traces','Exported: '+exportedAt,'Style at export: '+(mode||'unknown'),'Traces are recorded rule-engine data; greetings and some historical engines have no trace.','Only this conversation is included.'];
 const entries=messages.map(m=>[m.role+': '+m.message,m.at?'Recorded: '+m.at:'',m.mode?'Style: '+m.mode:'',m.role==='ELIZA'||m.trace?traceText(m.trace):''].filter(Boolean).join('\n'));
 return {filename:base+'-trace.txt',type:'text/plain;charset=utf-8',content:header.join('\n')+'\n\n'+entries.join('\n\n'+ '─'.repeat(48)+'\n\n')+'\n'};
}
const api={record,serialize,traceText};root.ElizaTranscript=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
