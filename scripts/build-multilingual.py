#!/usr/bin/env python3
"""Compact chosen senses from OMW 1.4 linked to PWN 3.0; no alignment guesswork."""
import argparse, collections, hashlib, json, pathlib, urllib.request, zipfile
ROOT=pathlib.Path(__file__).resolve().parents[1]; CACHE=ROOT/'.data-cache';CACHE.mkdir(exist_ok=True)
SOURCES={'omw-1.4.zip':('omw-1.4.zip','3b941e664852f3297b6040236626065796a2aaf7d7f9eec8779a3beaa1096c2d'),'princeton-wordnet.zip':('wordnet.zip','cbda5ea6eef7f36a97a43d4a75f85e07fccbb4f23657d27b4ccbc93e2646ab59')}
def file(name,download):
 p=CACHE/name;remote,hash_=SOURCES[name]
 if not p.exists():
  if not download:raise SystemExit('Missing '+name+'; run with --download')
  with urllib.request.urlopen('https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/'+remote,timeout=120) as r,p.open('wb') as f:
   while (b:=r.read(1024*1024)):f.write(b)
 if hashlib.sha256(p.read_bytes()).hexdigest()!=hash_:raise SystemExit('Unexpected source hash: '+name)
 return p
a=argparse.ArgumentParser();a.add_argument('--download',action='store_true');a.add_argument('--limit',type=int,default=4500);args=a.parse_args()
eng=collections.defaultdict(set);counts=collections.Counter()
with zipfile.ZipFile(file('princeton-wordnet.zip',args.download)) as z:
 license_=z.read('wordnet/LICENSE').decode(errors='replace')
 for line in z.read('wordnet/index.sense').decode().splitlines():
  key,off,sense,count=line.split();word,kind=key.split('%',1);pos={'1':'n','2':'v','3':'a','4':'r','5':'a'}[kind[0]];sid=off+'-'+pos
  eng[sid].add(word.replace('_',' '));counts[sid]+=int(count)
langs={};notices={'Princeton WordNet 3.0':license_};index=collections.defaultdict(list)
with zipfile.ZipFile(file('omw-1.4.zip',args.download)) as z:
 for lang,d,code in [('spanish','mcr','spa'),('indonesian','msa','ind'),('mandarin','cow','cmn'),('french','fra','fra')]:
  mapping=collections.defaultdict(set);name=f'omw-1.4/{d}/wn-data-{code}.tab';lines=z.read(name).decode().splitlines()
  for line in lines:
   p=line.split('\t')
   if len(p)!=3 or not (p[1]=='lemma' or p[1].endswith(':lemma')) or p[0] not in eng:continue
   mapping[p[0]].add(p[2].replace('_',' '))
  selected=sorted(mapping,key=lambda k:(-counts[k],k))[:args.limit]
  langs[lang]={k:sorted(mapping[k]) for k in selected}
  for k in selected:
   for w in eng[k]:
    if k not in index[w]:index[w].append(k)
  notices[lang]=lines[0]+'\n'+'\n'.join(z.read(f'omw-1.4/{d}/{f}').decode(errors='replace') for f in ['LICENSE','citation.bib'] if f'omw-1.4/{d}/{f}' in z.namelist())
data={'meta':{'source':'Open Multilingual Wordnet 1.4 and Princeton WordNet 3.0; frequency-prioritized subset of aligned synsets','languages':{k:len(v) for k,v in langs.items()},'englishKeys':len(index)},'index':index,'languages':langs,'notices':notices}
out=ROOT/'dist'/'data'/'multilingual.js';out.write_text('globalThis.ELIZA_MULTILINGUAL='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')+';\n',encoding='utf-8')
print(data['meta'],out.stat().st_size)
