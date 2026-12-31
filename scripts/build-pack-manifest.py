#!/usr/bin/env python3
"""Publish gzip-compressed JSON packs and a small on-demand manifest.

The original JS wrappers remain local build/test artifacts. Binary pieces are
ordinary static files, not HTTP precompressed assets; browser decoding is explicit.
"""
from pathlib import Path
import argparse, gzip, hashlib, json

root=Path(__file__).resolve().parents[1]/'dist'
names=('wordnet','wikidata','cmudict','linguistic','multilingual')
chunk_size=1_000_000
manifest_path=root/'data'/'manifest.js'
manifest_prefix='globalThis.ElizaPackManifest='

def wrapper(name):
    return f'globalThis.ELIZA_{name.upper()}='.encode()

def restore():
    """Recover the original JS wrappers from the tracked compressed files."""
    if not manifest_path.exists():
        raise SystemExit('Missing pack manifest. Run the full data build first.')
    manifest=json.loads(manifest_path.read_text(encoding='utf-8')[len(manifest_prefix):].strip().removesuffix(';'))
    for name in names:
        entry=manifest[name]
        if not entry.get('parts'):
            raise SystemExit('No compressed parts for '+name+'; run the full data build.')
        compressed=b''.join((root/part).read_bytes() for part in entry['parts'])
        if hashlib.sha256(compressed).hexdigest()!=entry['sha256']:
            raise ValueError('Compressed pack checksum mismatch: '+name)
        payload=gzip.decompress(compressed)
        if len(payload)!=entry['jsonBytes']:
            raise ValueError('Decompressed pack length mismatch: '+name)
        json.loads(payload)
        (root/'data'/f'{name}.js').write_bytes(wrapper(name)+payload+b';\n')

def publish():
    manifest={}
    for name in names:
        data=(root/'data'/f'{name}.js').read_bytes()
        prefix=wrapper(name)
        if not data.startswith(prefix) or not data.rstrip().endswith(b';'):
            raise ValueError('Invalid data wrapper: '+name)
        payload=data[len(prefix):].rstrip()[:-1]
        obj=json.loads(payload)
        if name=='linguistic':
            (root/'licenses'/'SUMO-NOTICE.txt').write_text(obj['sumoNotice'],encoding='utf-8')
            (root/'licenses'/'FRAMENET-NOTICE.txt').write_text(obj['meta']['framenet']+'\nhttps://creativecommons.org/licenses/by/3.0/\n',encoding='utf-8')
        if name=='multilingual':
            (root/'licenses'/'MULTILINGUAL-NOTICES.txt').write_text('\n\n'.join(k+'\n'+v for k,v in obj['notices'].items()),encoding='utf-8')
        compressed=gzip.compress(payload,compresslevel=9,mtime=0)
        parts=[]
        for i,start in enumerate(range(0,len(compressed),chunk_size),1):
            path=f'data/{name}.{i:03d}.gz.bin'
            (root/path).write_bytes(compressed[start:start+chunk_size])
            parts.append(path)
        for old in (root/'data').glob(f'{name}.*.gz.bin'):
            if 'data/'+old.name not in parts:
                old.unlink()
        manifest[name]={'meta':obj['meta'],'bytes':len(data),'jsonBytes':len(payload),
                        'gzipBytes':len(compressed),'sha256':hashlib.sha256(compressed).hexdigest(),
                        'parts':parts}
        print(f'{name}: {len(data):,} bytes -> {len(compressed):,} bytes ({len(parts)} static files)')
    manifest_path.write_text(manifest_prefix+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--restore',action='store_true',help='Restore JS wrappers from committed compressed packs.')
    if parser.parse_args().restore:
        restore()
    else:
        publish()
