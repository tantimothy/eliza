#!/usr/bin/env python3
"""Bundle immutable historical engines in isolated namespaces; data stays shared/read-only."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'versions/manifest.json').read_text())
out=['/* Generated historical factories. Do not edit; see versions/manifest.json. */','(function(root){\n"use strict";\nconst loaders=Object.create(null);']
for version in manifest:
    if not version['sources']:
        continue
    out.append('loaders['+json.dumps(version['id'])+']=function(window,module){')
    for path in version['sources']:
        out.append((ROOT/'versions'/path).read_text(encoding='utf-8'))
    out.append('return window;};')
out.append('const manifest='+json.dumps([{k:v for k,v in m.items() if k!='sources'} for m in manifest],separators=(',',':'))+';')
out.append('''
const spaces=new Map();
function get(id){
 const info=manifest.find(v=>v.id===id);if(!info)throw Error('Unknown ELIZA version '+id);
 if(id==='5'||id==='6')return {info,space:root};
 if(!spaces.has(id)){const space={};for(const key of ['ELIZA_WORDNET','ELIZA_WIKIDATA','ELIZA_CMUDICT','ElizaPackGrammarTraceOnly'])Object.defineProperty(space,key,{get:()=>root[key]});spaces.set(id,loaders[id](space,undefined));}
 return {info,space:spaces.get(id)};
}
function create(id,mode,memory={}){
 const {info,space}=get(id);const C=space[info.constructor];const selected=info.modes.includes(mode)?mode:info.modes[0];const engine=new C(selected,memory);
 return {engine,info,space};
}
function makeChat(id,mode,memory={},persist=false){
 const {engine,info,space}=create(id,mode,memory);
 return {id,engine,info,space,mode:engine.mode,history:[],persist};
}
const api={manifest,get,create,makeChat};root.ElizaVersions=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
''')
(ROOT/'dist/versions.js').write_text('\n'.join(out),encoding='utf-8')
print('Bundled',len(manifest),'version profiles')

cases=json.loads((ROOT/'tests/loebner-cases.json').read_text())
(ROOT/'dist/benchmark-cases.js').write_text('(function(root){const cases='+json.dumps(cases,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')+';root.ElizaBenchmarkCases=cases;if(typeof module!=="undefined")module.exports=cases;})(typeof window!=="undefined"?window:globalThis);\n',encoding='utf-8')
