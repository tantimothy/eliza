#!/usr/bin/env python3
"""Embed all data and scripts into a single HTML file for offline use."""
from pathlib import Path
import html
root=Path(__file__).resolve().parents[1]/'dist'
s=(root/'index.html').read_text()
for js in ['data/wordnet.js','data/wikidata.js','data/cmudict.js','data/linguistic.js','data/multilingual.js','rules.js','lexicon.js','engine.js','symbolic.js','language.js','logic.js','datalog.js','semantics.js','cognition.js','reference.js','multilingual.js','advanced.js','dialogue.js','versions.js','benchmark-cases.js','benchmark.js','transcript.js']:
    s=s.replace('<script src="'+js+'"></script>','<script>\n'+(root/js).read_text().replace('</script','<\\/script')+'\n</script>')
s=s.replace('<a class="secondary offline-link" href="eliza-offline.html" download>Download offline edition</a>','').replace('<a class="secondary offline-link" href="eliza-offline.html" download>Offline edition</a>','')
notice=(root/'licenses'/'WORDNET-LICENSE.txt').read_text()+'\n\n'+(root/'licenses'/'WORDNET-NOTICE.txt').read_text()
s=s.replace('<a class="source-link" href="licenses/WORDNET-LICENSE.txt" target="_blank" rel="noopener">License &amp; attribution</a>','<details><summary>License &amp; attribution</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+html.escape(notice)+'</pre></details>')
s=s.replace('<a href="licenses/CMUDICT-LICENSE.txt">license</a>','<details><summary>CMU dictionary license</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+html.escape((root/'licenses'/'CMUDICT-LICENSE.txt').read_text())+'</pre></details>')
(root/'eliza-offline.html').write_text(s)
