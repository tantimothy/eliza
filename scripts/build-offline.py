#!/usr/bin/env python3
"""Generate the self-contained offline HTML and reusable static download shell."""
from pathlib import Path
import base64, html, json

root=Path(__file__).resolve().parents[1]/'dist'
s=(root/'index.html').read_text()
# Branding must remain self-contained in both generated offline editions.
for attribute, name, mime in [('href','favicon.ico','image/x-icon'), ('src','logo.png','image/png')]:
    reference=f'{attribute}="{name}"'
    assert s.count(reference)==1, name
    data=base64.b64encode((root/name).read_bytes()).decode('ascii')
    s=s.replace(reference,f'{attribute}="data:{mime};base64,{data}"')
packs=['wordnet','wikidata','cmudict','linguistic','multilingual']
anchor='<script src="pack-loader.js"></script>'
marker='<script id="eliza-embedded-placeholder"></script>'
assert s.count(anchor)==1
s=s.replace(anchor,marker+anchor)
for js in ['pack-loader.js','data/manifest.js','rules.js','lexicon.js','engine.js','symbolic.js','language.js','logic.js','datalog.js','semantics.js','cognition.js','reference.js','multilingual.js','advanced.js','dialogue.js','versions.js','benchmark-cases.js','benchmark.js','transcript.js']:
    tag='<script src="'+js+'"></script>'
    assert s.count(tag)==1, js
    s=s.replace(tag,'<script>\n'+(root/js).read_text().replace('</script','<\\/script')+'\n</script>')
for button in ['Download offline edition','Offline edition']:
    s=s.replace('<button class="secondary offline-link">'+button+'</button>','')
notice=(root/'licenses'/'WORDNET-LICENSE.txt').read_text()+'\n\n'+(root/'licenses'/'WORDNET-NOTICE.txt').read_text()
s=s.replace('<a class="source-link" href="licenses/WORDNET-LICENSE.txt" target="_blank" rel="noopener">License &amp; attribution</a>','<details><summary>License &amp; attribution</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+html.escape(notice)+'</pre></details>')
s=s.replace('<a href="licenses/CMUDICT-LICENSE.txt">license</a>','<details><summary>CMU dictionary license</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+html.escape((root/'licenses'/'CMUDICT-LICENSE.txt').read_text())+'</pre></details>')
assert s.count(marker)==1, 'The download template must contain exactly one pack marker'
(root/'offline-template.txt').write_text(s,encoding='utf-8')
embedded=['<script>globalThis.ELIZA_EMBEDDED=true;</script>']
for name in packs:
    raw=(root/'data'/f'{name}.js').read_text(encoding='utf-8')
    prefix=f'globalThis.ELIZA_{name.upper()}='
    assert raw.startswith(prefix)
    payload=raw[len(prefix):].strip().removesuffix(';')
    json.loads(payload)
    # Prevent all data HTML (including license notices) from entering the
    # HTML tokenizer, while preserving the actual strings in JavaScript.
    payload=payload.replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
    embedded.append('<script>'+prefix+payload+';</script>')
(root/'eliza-offline.html').write_text(s.replace(marker,'\n'.join(embedded)),encoding='utf-8')
