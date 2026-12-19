const assert=require('node:assert/strict'),B=require('../dist/benchmark.js');
const result=B.evaluate();
console.log('Loebner-inspired offline regression (heuristic checks, not competition scores)');
for(const x of result)console.log('ELIZA '+x.id+': '+x.passed+'/'+x.total,Object.entries(x.categories).map(([k,v])=>k+' '+v.passed+'/'+v.total).join(' | '));
const latest=result.at(-1);
for(const x of latest.details.filter(x=>!x.ok))console.log('FAIL',x.case,JSON.stringify(x.input),'=>',JSON.stringify(x.output),'expected',x.expected,x.error||'');
assert.equal(latest.passed,latest.total,'ELIZA 6 must pass the development regression suite');
assert.equal(new Set(B.cases.map(x=>x.id)).size,B.cases.length);
assert(result.every(x=>x.total===latest.total));
