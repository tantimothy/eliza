#!/usr/bin/env python3
"""Convert pinned, locally downloaded Open English WordNet JSON and Wikidata snapshot
into compact offline JavaScript data. Standard library only. No learned models."""
import json, zipfile, pathlib, shutil, hashlib, datetime
from collections import defaultdict
ROOT=pathlib.Path(__file__).resolve().parents[1]
CACHE=ROOT/'.data-cache'; OUT=ROOT/'dist'/'data'; OUT.mkdir(parents=True,exist_ok=True)
archive=CACHE/'wordnet.zip'
def dump_js(name,variable,obj):
    data=json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
    (OUT/name).write_text('globalThis.'+variable+'='+data+';\n',encoding='utf-8')
with zipfile.ZipFile(archive) as z:
    raw={}; category={}
    for name in sorted(z.namelist()):
        if name.endswith('.json') and name.split('.')[0] in {'adj','adv','noun','verb'}:
            for ident,s in json.loads(z.read(name)).items():
                raw[ident]=s;category[ident]=name[:-5]
    ids=sorted(raw); ix={id:i for i,id in enumerate(ids)}
    categories=sorted(set(category.values())); catix={c:i for i,c in enumerate(categories)}
    synsets=[]
    relkeys=['hypernym','instance_hypernym','hyponym','instance_hyponym','similar','also','entails','causes','mero_part','mero_member','mero_substance','holo_part','holo_member','holo_substance','attribute','domain_topic']
    # Build reverse hyponyms from actual hypernym links if missing in source.
    children=defaultdict(set)
    for id,s in raw.items():
        for parent in s.get('hypernym',[])+s.get('instance_hypernym',[]):
            if parent in ix:children[parent].add(id)
    for id in ids:
        s=raw[id]; rel={}
        for j,k in enumerate(relkeys):
            vals=set(s.get(k,[]))
            if k=='hyponym':vals.update(children[id])
            vs=sorted(ix[v] for v in vals if v in ix)
            if vs:rel[str(j)]=vs
        synsets.append([s.get('partOfSpeech',id[-1]),catix[category[id]],s.get('members',[]),s.get('definition',[]),rel])
    entries=defaultdict(list); forms=defaultdict(set); antonyms=defaultdict(set); frames=defaultdict(set)
    for n in sorted(z.namelist()):
        if n.startswith('entries-') and n.endswith('.json'):
            for word,poses in json.loads(z.read(n)).items():
                for pos,p in poses.items():
                    if not isinstance(p,dict):continue
                    w=word.casefold()
                    for form in p.get('form',[]):
                        if isinstance(form,str) and form.casefold()!=w:forms[form.casefold()].add(w)
                    for sense in p.get('sense',[]):
                        idx=ix.get(sense.get('synset'))
                        if idx is None:continue
                        if idx not in entries[w]: entries[w].append(idx)
                        for antonym in sense.get('antonym',[]):
                            if isinstance(antonym,str): antonyms[w].add(antonym.split('%')[0].replace('_',' '))
                        if pos=='v':
                            for f in sense.get('subcat',[]):
                                if isinstance(f,str):frames[w].add(f)
    entries=dict(sorted(entries.items()))
    meta={'version':'Open English WordNet 2025','source':'https://en-word.net/static/english-wordnet-2025-json.zip','sha256':hashlib.sha256(archive.read_bytes()).hexdigest(),'entries':len(entries),'synsets':len(synsets),'forms':len(forms),'antonymEntries':len(antonyms),'relations':sum(sum(map(len,s[4].values())) for s in synsets),'categories':len(categories),'license':'CC BY 4.0; Princeton WordNet license notice retained'}
    dump_js('wordnet.js','ELIZA_WORDNET',{'meta':meta,'categories':categories,'rels':relkeys,'entries':entries,'forms':{k:sorted(v) for k,v in sorted(forms.items())},'antonyms':{k:sorted(v) for k,v in sorted(antonyms.items())},'frames':{k:sorted(v) for k,v in sorted(frames.items())},'synsets':synsets})
    print(json.dumps(meta,indent=2))
wdpath=CACHE/'wikidata-countries.json'
if wdpath.exists():
    raw=json.loads(wdpath.read_text())['results']['bindings']; countries={}
    for row in raw:
        if not all(k in row for k in ['country','countryLabel','capitalLabel','continentLabel']):continue
        p=lambda k:row[k]['value']
        q=p('country').rsplit('/',1)[-1]; name=p('countryLabel')
        if name.startswith('Q') and name[1:].isdigit():continue
        v=countries.setdefault(name.casefold(),{'name':name,'id':q,'capitals':[],'continents':[]})
        for field,val in [('capitals',p('capitalLabel')),('continents',p('continentLabel'))]:
            if val not in v[field] and not (val.startswith('Q') and val[1:].isdigit()):v[field].append(val)
    elements={}
    ep=CACHE/'wikidata-elements.json'
    if ep.exists():
        for row in json.loads(ep.read_text())['results']['bindings']:
            try:
                num=int(row['number']['value']); label=row['elementLabel']['value']; symbol=row['symbol']['value']
                if not 1<=num<=118:continue
                elements[label.casefold()]={'name':label,'symbol':symbol,'number':num,'id':row['element']['value'].rsplit('/',1)[-1]}
            except (KeyError,ValueError):continue
    dump_js('wikidata.js','ELIZA_WIKIDATA',{'meta':{'source':'https://query.wikidata.org/sparql','description':'Country, capital and continent snapshot; Wikidata CC0','retrieved':'2026-12-18','countries':len(countries),'rows':len(raw),'elements':len(elements)},'countries':countries,'elements':elements})
    print('Wikidata countries:',len(countries))
for src,n in [('WORDNET-LICENSE.txt','WORDNET-LICENSE.txt'),('WORDNET-NOTICE.txt','WORDNET-NOTICE.txt')]:
    shutil.copy(CACHE/src,ROOT/'dist'/'licenses'/n)
cmu=CACHE/'cmudict.dict'
if cmu.exists():
    pronunciations=defaultdict(list)
    for line in cmu.read_text(encoding='utf-8').splitlines():
        if not line or line.startswith(('#',';;;')):continue
        word,_,phones=line.partition(' ')
        phones=phones.split(' #')[0].strip()
        word=word.split('(')[0].lower()
        if phones and phones not in pronunciations[word]:pronunciations[word].append(phones)
    dump_js('cmudict.js','ELIZA_CMUDICT',{'meta':{'source':'https://github.com/cmusphinx/cmudict','license':'BSD-style; notice included','entries':len(pronunciations),'sha256':hashlib.sha256(cmu.read_bytes()).hexdigest()},'words':dict(sorted(pronunciations.items()))})
    shutil.copy(CACHE/'CMUDICT-LICENSE.txt',ROOT/'dist'/'licenses'/'CMUDICT-LICENSE.txt')
    print('CMU pronunciation keys:',len(pronunciations))
