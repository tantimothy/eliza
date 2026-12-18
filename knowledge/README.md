# Offline reference knowledge

The handwritten, editable knowledge base is in [rules/commonsense.json](../rules/commonsense.json).

The external reference databases are separate from the engine and handwritten rules:

- Open English WordNet: downloaded and converted into dist/data/wordnet.js.
- CMU Pronouncing Dictionary: downloaded and converted into dist/data/cmudict.js.
- Wikidata: the committed snapshot in dist/data/wikidata.js.

Use scripts/download-data.py and scripts/build-data.py to rebuild the large assets. Licenses and attribution are in dist/licenses/. These data are loaded locally; there are no runtime network calls.
