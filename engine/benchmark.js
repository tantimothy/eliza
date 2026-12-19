/* Local, deterministic rule-check benchmark, not an official Loebner score. */
(function(root){
'use strict';
if(typeof module!=='undefined'){require('./advanced.js');require('./dialogue.js');}
const V=typeof module!=='undefined'?require('./versions.js'):root.ElizaVersions;
const cases=typeof module!=='undefined'?require('./benchmark-cases.js'):root.ElizaBenchmarkCases;
function evaluate(ids=V.manifest.map(x=>x.id)){
 const now=new Date(), tomorrow=new Date(now);tomorrow.setDate(now.getDate()+1);
 const format=(date,options)=>new Intl.DateTimeFormat('en-GB',options).format(date);
 const vars={month:format(now,{month:'long'}),tomorrow:format(tomorrow,{weekday:'long'}),nextYear:String(now.getFullYear()+1)};
 const matcher=s=>new RegExp(s.replace(/\{(month|tomorrow|nextYear)\}/g,(_,k)=>vars[k]),'i');
 return ids.map(id=>{
  const details=[],categories={};let passed=0,total=0;
  for(const c of cases){
   const chat=V.create(id,id==='1'?'classic':'reflection').engine;
   const cat=categories[c.category]||={passed:0,total:0};
   for(const t of c.turns){
    let output='',error=null;try{output=String(chat.reply(t.input));}catch(e){error=e.message;}
    const ok=!error&&matcher(t.expect).test(output)&&(!t.reject||!matcher(t.reject).test(output));
    total++;cat.total++;if(ok){passed++;cat.passed++;}
    details.push({case:c.id,source:c.source,category:c.category,input:t.input,output,expected:t.expect,ok,error});
   }
  }
  return {id,passed,total,categories,details};
 });
}
const api={cases,evaluate};root.ElizaBenchmark=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
