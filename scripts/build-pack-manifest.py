#!/usr/bin/env python3
"""Emit lightweight statistics and verify static asset size without loading them in a browser."""
from pathlib import Path
import gzip, json
root=Path(__file__).resolve().parents[1]/'dist'
manifest={}
for name in ('wordnet','wikidata','cmudict','linguistic','multilingual'):
    data=(root/'data'/f'{name}.js').read_bytes()
    prefix=f'globalThis.ELIZA_{name.upper()}='.encode()
    if not data.startswith(prefix) or not data.rstrip().endswith(b';'):
        raise ValueError('Invalid data wrapper: '+name)
    obj=json.loads(data[len(prefix):].rstrip()[:-1])
    if len(data)>25_000_000:
        raise ValueError('Static pack exceeds 25 MB: '+name)
    manifest[name]={'meta':obj['meta'],'bytes':len(data),'gzipBytes':len(gzip.compress(data,mtime=0))}
(root/'data'/'manifest.js').write_text('globalThis.ElizaPackManifest='+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
