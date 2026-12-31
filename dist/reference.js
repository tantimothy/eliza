/* Transparent queries over locally compiled linguistic and ontology reference data. */
(function(root){
'use strict';
if(typeof module!=='undefined'&&!root.ELIZA_LINGUISTIC){try{require('./data/linguistic.js');}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}}
const norm=s=>s.trim().toLowerCase().replace(/[?!.]+$/,'');
function command(raw){const D=root.ELIZA_LINGUISTIC;if(!D)return null;const t=raw.trim().replace(/[?!.]+$/,'');let m;const make=(text,source,steps)=>({text,proof:[{conclusion:source,steps}]});
 if((m=t.match(/^(?:verbnet|verb classes):\s*(.+)$/i))){const ids=D.verbnet[norm(m[1])]||[];return make(ids.length?ids.slice(0,8).map(id=>id+' — roles: '+D.verbClasses[id].roles.join(', ')+'; syntax: '+D.verbClasses[id].syntax.slice(0,4).map(x=>x.join(' ')).join(' / ')).join('\n'):'No VerbNet match.',D.meta.verbnet,ids);}
 if((m=t.match(/^(?:framenet|frames):\s*(.+)$/i))){const val=m[1].trim(),names=D.framenet[norm(val)]||Object.keys(D.frames).filter(n=>norm(n)===norm(val));return make(names.length?names.slice(0,8).map(n=>n+' — core roles: '+D.frames[n].filter(r=>r[1]==='Core').map(r=>r[0]).join(', ')).join('\n'):'No FrameNet match.',D.meta.framenet,names);}
 if((m=t.match(/^sumo is (.+?) (?:a|an) (.+)$/i))){const a=norm(m[1]),b=norm(m[2]),queue=[{term:a,path:[]}],seen=new Set();for(let i=0;i<queue.length&&i<3000;i++){const q=queue[i];if(seen.has(q.term))continue;seen.add(q.term);if(q.term===b)return make('A matching SUMO class or instance path exists.',D.meta.sumo,q.path);for(const x of D.sumo)if(norm(x[1])===q.term&&(x[0]==='subclass'||q.path.length===0))queue.push({term:norm(x[2]),path:[...q.path,x.join(' ')]});}return make('No path was found in the imported ground subset; this does not prove falsehood.',D.meta.sumo,[]);}
 if((m=t.match(/^sumo:\s*(.+)$/i))){const v=norm(m[1]),rows=D.sumo.filter(x=>norm(x[1])===v||norm(x[2])===v).slice(0,30);return make(rows.length?rows.map(x=>x.join(' ')).join('\n'):'No matching ground SUMO statement.',D.meta.sumo,rows.map(x=>x.join(' ')));}
 if((m=t.match(/^knowledge:\s*(.+)$/i))){const rows=D.external.filter(x=>norm(x.s)===norm(m[1])).slice(0,20);return make(rows.length?rows.map(x=>x.p+': '+x.o+' ['+x.source+']').join('\n'):'No matching imported reference record.','Optional imported sources',rows.map(x=>x.source+'; '+x.license));}
 return null;}
const api={command,get meta(){return root.ELIZA_LINGUISTIC?.meta;}};root.ElizaReference=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
