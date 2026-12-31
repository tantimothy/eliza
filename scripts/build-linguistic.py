#!/usr/bin/env python3
"""Build compact local indexes from verified upstream archives; optional large data adapters.
No statistical training or remote calls during use. All data are references, not verified truth."""
import argparse, collections, gzip, hashlib, json, pathlib, re, urllib.request, zipfile, xml.etree.ElementTree as ET
ROOT=pathlib.Path(__file__).resolve().parents[1]; CACHE=ROOT/'.data-cache'; CACHE.mkdir(exist_ok=True)
INPUTS={
 'verbnet3.zip':('https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/verbnet3.zip','fa0136a7699c52f0bd532dc5adc0914745aa4369a52ae1465cb11841060ec1de'),
 'framenet_v17.zip':('https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/framenet_v17.zip','22f6aad6fb799ba4dbed0440714e1118442ad7d7345351de37428581284f471c'),
 'Merge.kif':('https://raw.githubusercontent.com/ontologyportal/sumo/4aa2d2a45fc3634115d7e724dcbd95e8873262a3/Merge.kif','64d1b3a66af1e4437cf68a567f1c8b0ad92e19c8947f75232e7af50021ed6fcf'),
}
def obtain(name,download):
 p=CACHE/name;url,sha=INPUTS[name]
 if not p.exists():
  if not download:raise SystemExit('Missing '+name+'; run with --download once.')
  with urllib.request.urlopen(url,timeout=120) as r,p.open('wb') as f:
   while (b:=r.read(1024*1024)):f.write(b)
 if hashlib.sha256(p.read_bytes()).hexdigest()!=sha:raise SystemExit('Unexpected upstream snapshot hash: '+name)
 return p
def textfile(path):
 return gzip.open(path,'rt',encoding='utf-8',errors='replace') if str(path).endswith('.gz') else open(path,encoding='utf-8',errors='replace')
def build(args):
 vn=collections.defaultdict(list); classes={}
 with zipfile.ZipFile(obtain('verbnet3.zip',args.download)) as z:
  def walk(x,roles=()):
   cid=x.attrib['ID'];roles=tuple(dict.fromkeys([*roles,*[r.attrib['type'] for r in x.findall('./THEMROLES/THEMROLE')]]))
   frames=[]
   for f in x.findall('./FRAMES/FRAME'):
    syn=f.find('SYNTAX')
    if syn is not None:frames.append([n.tag+(':'+n.attrib['value'] if n.attrib.get('value') else '') for n in syn])
   classes[cid]={'roles':roles,'syntax':frames}
   for m in x.findall('./MEMBERS/MEMBER'):vn[m.attrib['name'].lower().replace('_',' ')].append(cid)
   for sub in x.findall('./SUBCLASSES/VNSUBCLASS'):walk(sub,roles)
  for n in z.namelist():
   if n.endswith('.xml'):walk(ET.fromstring(z.read(n)))
 fn=collections.defaultdict(list);frames={};ns={'f':'http://framenet.icsi.berkeley.edu'}
 with zipfile.ZipFile(obtain('framenet_v17.zip',args.download)) as z:
  for n in z.namelist():
   if '/frame/' not in n or not n.endswith('.xml'):continue
   x=ET.fromstring(z.read(n));name=x.attrib['name']
   frames[name]=[[r.attrib['name'],r.attrib.get('coreType','')] for r in x.findall('f:FE',ns)]
   for lu in x.findall('f:lexUnit',ns):fn[lu.attrib['name'].rsplit('.',1)[0].lower()].append(name)
 sumo_path=obtain('Merge.kif',args.download);kif=sumo_path.read_text(encoding='latin-1')
 pairs=sorted(set(re.findall(r'^\((subclass|instance) ([A-Za-z][\w-]*) ([A-Za-z][\w-]*)\)\s*$',kif,re.M)))
 notice=kif.split('; ; The SUMO was initially developed')[0]
 data={'meta':{'verbnet':'VerbNet 3.3, University of Colorado, Karin Kipper-Schuler; distributed with permission via NLTK data','framenet':'Berkeley FrameNet 1.7, ICSI, CC BY 3.0','sumo':'SUMO; IEEE copyright 2004, source Merge.kif; license in source header','verbKeys':len(vn),'verbClasses':len(classes),'frameKeys':len(fn),'frames':len(frames),'sumoFacts':len(pairs),'sources':{k:{'url':v[0],'sha256':v[1]} for k,v in INPUTS.items()}},'verbnet':vn,'verbClasses':classes,'framenet':fn,'frames':frames,'sumo':pairs,'sumoNotice':notice,'verbnetNotice':(ROOT/'dist'/'licenses'/'VERBNET-LICENSE.txt').read_text(),'external':[]}
 # Explicit optional imports. Scope is bounded; keep original sources, never derive facts as certainties.
 if args.conceptnet:
  with textfile(args.conceptnet) as f:
   for line in f:
    p=line.rstrip('\n').split('\t')
    if len(p)!=5 or not p[2].startswith('/c/en/') or not p[3].startswith('/c/en/'):continue
    meta=json.loads(p[4]);data['external'].append({'s':p[2].split('/')[3].replace('_',' '),'p':p[1].split('/')[-1],'o':p[3].split('/')[3].replace('_',' '),'source':p[0],'license':meta.get('license'),'dataset':meta.get('dataset'),'attribution':meta.get('sources',[])})
    if len(data['external'])>=args.limit:break
 if args.wiktionary:
  with textfile(args.wiktionary) as f:
   for line in f:
    obj=json.loads(line)
    if obj.get('lang_code')!='en':continue
    for sense in obj.get('senses',[]):
     for gloss in sense.get('glosses',[])[:1]:data['external'].append({'s':obj.get('word'),'p':'definition','o':gloss,'source':'Wiktionary via Wiktextract; '+str(obj.get('word')),'license':'CC BY-SA; preserve upstream attribution and revision information'})
    if len(data['external'])>=args.limit:break
 # KIF/OpenCyc and DBpedia: simple ground triples only; no arbitrary execution.
 for file,label in [(args.opencyc,'OpenCyc user-supplied KIF'),(args.dbpedia,'DBpedia user-supplied N-Triples')]:
  if not file:continue
  with textfile(file) as f:
   for line in f:
    m=re.match(r'^\((\w+) ([\w#-]+) ([\w#-]+)\)\s*$',line) if label.startswith('OpenCyc') else re.match(r'^<([^>]+)>\s+<([^>]+)>\s+<([^>]+)>\s*\.',line)
    if not m:continue
    p,s,o=m.groups() if label.startswith('OpenCyc') else (m[2],m[1],m[3])
    data['external'].append({'s':s,'p':p,'o':o,'source':label,'license':'User-supplied dataset; retain original terms'})
    if len(data['external'])>=args.limit:break
 out=ROOT/'dist'/'data'/'linguistic.js';out.parent.mkdir(parents=True,exist_ok=True);out.write_text('globalThis.ELIZA_LINGUISTIC='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')+';\n',encoding='utf-8')
 print(json.dumps(data['meta'],indent=2));print('Optional imported triples:',len(data['external']), 'build bytes:',out.stat().st_size)
if __name__=='__main__':
 a=argparse.ArgumentParser();a.add_argument('--download',action='store_true');a.add_argument('--conceptnet');a.add_argument('--wiktionary');a.add_argument('--opencyc');a.add_argument('--dbpedia');a.add_argument('--limit',type=int,default=5000);build(a.parse_args())
