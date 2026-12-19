#!/usr/bin/env python3
"""Obtain the reference datasets once, during a connected build."""
from pathlib import Path
from urllib.request import urlopen, Request
import hashlib, argparse
parser=argparse.ArgumentParser();parser.add_argument("--offline",action="store_true");args=parser.parse_args()
CACHE=Path(__file__).resolve().parents[1]/'.data-cache'
CACHE.mkdir(exist_ok=True)
items=[
 ('wordnet.zip','https://en-word.net/static/english-wordnet-2025-json.zip','7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51'),
 ('cmudict.dict','https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict','81917843c7f44ce2b094ac63873c2c7a4cf802040792c455ba3ca406891c3d22'),
]
for name,url,sha in items:
    out=CACHE/name
    if not out.exists():
        if args.offline:raise SystemExit(f"Missing cached {name}; run a connected build first.")
        with urlopen(Request(url,headers={'User-Agent':'ELIZA offline data builder'}),timeout=120) as r:
            out.write_bytes(r.read())
    actual=hashlib.sha256(out.read_bytes()).hexdigest()
    if actual!=sha:raise SystemExit(f'{name}: expected {sha}, received {actual}. Check upstream provenance before updating the expected hash.')
    print(name,actual)
# License notices are distributed in the source repository.
for name in ['WORDNET-LICENSE.txt','WORDNET-NOTICE.txt','CMUDICT-LICENSE.txt']:
    (CACHE/name).write_bytes((CACHE.parent/'dist'/'licenses'/name).read_bytes())
