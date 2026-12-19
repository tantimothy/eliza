const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), os=require('node:os'), cp=require('node:child_process');
const root=path.resolve(__dirname,'..'), tmp=fs.mkdtempSync(path.join(os.tmpdir(),'eliza-rules-'));
try{
 for(const dir of ['rules','engine','scripts'])fs.cpSync(path.join(root,dir),path.join(tmp,dir),{recursive:true});
 fs.mkdirSync(path.join(tmp,'dist'));
 const edit=(file,fn)=>{const p=path.join(tmp,'rules',file+'.json'),j=JSON.parse(fs.readFileSync(p));fn(j);fs.writeFileSync(p,JSON.stringify(j));};
 edit('conversation',r=>r.classicRules.unshift({id:'custom-test',pattern:'^I collect (.+)$',flags:'i',responses:['Tell me about collecting {0}.']}));
 edit('commonsense',r=>r.categories.instrument.push('theremin'));
 edit('grammar',r=>r.wordGroups.joy.push('delightfulish'));
 edit('temporal',r=>{r.relations['earlier than']={alias:'before'};});
 cp.execFileSync(process.env.ELIZA_PYTHON||'python3',[path.join(tmp,'scripts/build-rules.py')]);
 const e=require(path.join(tmp,'dist/engine.js'));
 assert.equal(new e.Eliza('classic').reply('I collect stamps'),'Tell me about collecting stamps.');
 const lang=require(path.join(tmp,'dist/language.js'));
 assert(lang.analyze('I feel delightfulish.').emotions.some(x=>x.category==='joy'));
 const logic=require(path.join(tmp,'dist/logic.js')),l=new logic.LogicEngine();
 assert.equal(l.query(logic.parseQuery('Is a theremin an instrument?')).status,'true');
 l.learn(logic.parseStatement('EventA is earlier than EventB.',true));
 assert.equal(l.query(logic.parseQuery('Is EventB after EventA?')).status,'true');
 console.log('PASS: edited JSON alone changes classic responses, grammar, facts and temporal inference');
 for(const f of fs.readdirSync(path.join(root,'engine')).filter(f=>f.endsWith('.js')))assert.equal(fs.readFileSync(path.join(root,'engine',f),'utf8'),fs.readFileSync(path.join(root,'dist',f),'utf8'),f+' generated copy is current');
 console.log('PASS: generated engine matches canonical source');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
