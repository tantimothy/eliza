# Offline reference knowledge

The handwritten, editable knowledge base is in [rules/commonsense.json](../rules/commonsense.json).

The external reference databases are separate from the engine and handwritten rules:

- Open English WordNet: downloaded and converted into dist/data/wordnet.js.
- CMU Pronouncing Dictionary: downloaded and converted into dist/data/cmudict.js.
- Wikidata: the committed snapshot in dist/data/wikidata.js.

Use scripts/download-data.py and scripts/build-data.py to rebuild the large assets. Licenses and attribution are in dist/licenses/. The prebuilt web distribution includes compressed copies in dist/data/*.gz.bin. The browser loads them from the same static host on demand, never from an upstream knowledge service. The standalone edition embeds them and makes no network requests.

## Expanded linguistic pack

`python3 scripts/build-linguistic.py --download` verifies SHA-256 pins, indexes VerbNet 3.3 XML (4,569 lexical keys / 594 classes), Berkeley FrameNet 1.7 XML (9,431 lexical keys / 1,221 frames), and extracts 1,922 simple ground subclass/instance statements from SUMO Merge.kif. The compact generated file is dist/data/linguistic.js. VerbNet is attributed to Karin Kipper-Schuler and University of Colorado; see https://uvi.colorado.edu/nlp_applications for its license. FrameNet is attributed to ICSI Berkeley FrameNet project under CC BY 3.0. SUMO source and copyright are IEEE 2004; the original license header is carried in the pack. All are compressed indexes, not complete mirrors.

Optional local imports (obtain the data separately and retain upstream licenses):
```sh
python3 scripts/build-linguistic.py --conceptnet /path/assertions.csv.gz
python3 scripts/build-linguistic.py --wiktionary /path/wiktextract.jsonl.gz
python3 scripts/build-linguistic.py --opencyc /path/simple-ground.kif --dbpedia /path/triples.nt.gz
```
The import filter is deliberately bounded, and imported records are displayed with source identifiers rather than promoted into globally true logical facts. ConceptNet endpoint was not accessible during this build. The original datasets and their licensing obligations are not replaced by the importer. No optional imported data is included in the default distribution. Public-domain Gutenberg texts can be used as local document inputs; no book corpus is bundled.

## Multilingual reference

`python3 scripts/build-multilingual.py --download` indexes a bounded subset from Open Multilingual Wordnet 1.4 (https://omwn.org/) and Princeton WordNet 3.0 using aligned synset keys. Four languages (Spanish, Indonesian, Mandarin, French), 4,500 senses per language, are selected by existing PWN sense-tag counts; this is deterministic indexing, not a trained model. Original language-specific licenses and citations are embedded in the data and shown in the application. The default includes 11,509 English keys. Increase --limit for a larger local build; the default is sized to keep the standalone HTML compact.
