# ELIZA 6 — Offline symbolic conversation laboratory

<img src="dist/logo.png" alt="ELIZA project logo" width="128" height="128">

A from-scratch ELIZA-inspired chatbot, expanded with deterministic natural-language grammar, dialogue memory, explicit symbolic logic and offline reference data. No LLM, embeddings, neural networks, inference service or API keys. This is an experiment, not a therapist or authoritative fact-checker.

## Run locally (no build required)

The Git repository includes a complete ready-to-serve web edition, including
all compressed reference packs. Clone it and serve the tracked `dist/` folder
with any static HTTP server. For example:

```sh
git clone https://github.com/tantimothy/eliza.git
cd eliza
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000. Use **Download offline edition** in the app to obtain
one self-contained HTML file, or generate it locally with
`python3 scripts/build.py --from-packs` (no upstream downloads).

## Rebuild from upstream sources (optional)

```sh
git clone https://github.com/tantimothy/eliza.git
cd eliza
python3 scripts/build.py
```

Open **dist/eliza-offline.html** in a modern browser. After initial data downloads, use `python3 scripts/build.py --offline` for a fully offline rebuild. No npm packages or API keys.

- [Detailed local build instructions (macOS, Windows, Linux)](docs/BUILD.md)
- [How ELIZA works: architecture, processing pipeline, inference, memory and versions](docs/ARCHITECTURE.md)
- [Editable rule guide](rules/README.md)

All seven editions (Classic 1.0, 2.0, 3.0, 4.0, 4.1, 5.0 and 6.0) are independently selectable chats, backed by their actual engines rather than merely different personalities. The conversation style selector applies to the active edition. Each retains separate transcript and memory.

## Architecture and editable rules

- [rules/](rules/README.md): canonical human-readable JSON for patterns, vocabulary, morphology, emotions, reasoning relationships, commonsense facts, temporal relations and response templates.
- [engine/](engine/): canonical JavaScript interpreters and algorithms.
- [knowledge/](knowledge/README.md): offline reference data provenance and build instructions.
- dist/: generated browser runtime and self-contained offline HTML. Edit the source and rebuild, rather than editing generated copies.

See [the rule authoring guide](rules/README.md) for examples. A new classic pattern, vocabulary group entry, class membership or inference relationship can be added without changing JavaScript. The generic inference procedures, detailed grammar, safety and dialogue state transitions remain code.

## What it can do

- Classic reflection and richer dialogue modes with explicit session memory and traceable rule selection.
- Rule-based tokenization, morphology, phrase/clause analysis, negation and context tracking.
- Open English WordNet 2025: 127,311 headwords, 107,519 synsets, 217,532 semantic links; dictionary, thesaurus and bounded sense-specific class inference.
- CMU Pronouncing Dictionary: 126,052 word keys in this build; ARPAbet, syllable counts, and rhymes (US English).
- Wikidata CC0 snapshot retrieved 2026-12-18: 205 country records and periodic table facts, with source identifiers. The compact snapshot is committed.
- Explicit facts, class inheritance, conditional implications, transitive and inverse relations, contradictions, and arithmetic.

Try:
- Define epistemology.
- Synonyms for meticulous.
- Antonyms of abundant.
- Is a capybara a rodent?
- Pip is a capybara. / Is Pip an animal?
- Every human is mortal. / Socrates is a human. / Is Socrates mortal?
- How many syllables in elephant?
- Pronounce serendipity.
- What is the capital of Japan?
- What is the atomic number of carbon?

The system uses finite rules, bounded lexical traversal, and a limited grammar. Word senses may be ambiguous. Facts can be incomplete, dated, or user assertions rather than verified truths.

## Source and data

- Open English WordNet 2025: https://en-word.net/ — derived from Princeton WordNet, expanded by the Open English Wordnet community. CC BY 4.0 plus original notices. Converted to compact JS, with semantic links indexed.
- CMU Pronouncing Dictionary: https://github.com/cmusphinx/cmudict — BSD-style notice retained. Converted to compact JS, alternate pronunciations grouped.
- Wikidata: https://www.wikidata.org/ — CC0. Static subset, not a live query. See dist/data/wikidata.js.

Upstream licenses are in dist/licenses/ and embedded in the stand-alone HTML. The compressed reference packs and prebuilt static web assets are checked into Git. Their uncompressed JS wrappers, upstream cache and generated single-file offline HTML remain ignored. The source code itself has no separately selected distribution license.

## ELIZA 5 — symbolic extensions

Build the second reference pack once (approximately 95 MB archive download, compact index ~1 MB):
```sh
python3 scripts/build-linguistic.py --download
python3 scripts/build-multilingual.py --download
python3 scripts/build-rules.py
python3 scripts/build-versions.py
python3 scripts/build-offline.py
node tests/symbolic-extension.test.cjs
node tests/cognition.test.cjs
node tests/multilingual.test.cjs
```

- **General rule interpreter:** `Horn fact: parent(ada, ben)`, `Horn rule: knows(?x, ?y) :- parent(?x, ?y)`, `Horn query: ancestor(ada, ?who)`. Finite range-restricted Horn clauses; proofs list premises and rule IDs. No negation-as-failure or arbitrary code execution.
- **Event frames:** in Logic mode, enter `John gave Mary a book yesterday.` then ask `What did John give Mary?`, `Who gave a book?`, `When did John give?`. Use `Passive: John gave Mary a book yesterday.` for compositional passive realization.
- **Reference data:** `VerbNet: give`, `FrameNet: give`, `SUMO: Human`, `SUMO is Human a Entity`, `Sense: bank; financial institution money`.
- **Planning:** `Plan: cook a meal`; user actions via `Action: open parcel; requires: parcel; adds: open parcel; removes: parcel`.
- **Reasoning:** `Possible causes of wet ground`, `Normally can penguin fly`, `Counterfactual: parent(ben, kai); query: ancestor(ada, kai)`, `Retract horn: parent(ada, ben)`.
- **Finite constraints:** `Constraints: {"domains":{"a":[1,2],"b":[1,2]},"constraints":[{"a":"a","op":"!=","b":"b"}]}`; modal checks use the same JSON with a test such as `"test":{"variable":"a","value":1}` and command `Modal:`.
- **Memory:** `Belief: Ada believes rain is likely`, `What does Ada believe?`, `Goal: read a book`, `List goals`. These distinguish assertions, beliefs and intentions.
- **Language:** `Solve: 2x + 3 = 9`, `Spell: serendipty`, `Idiom: piece of cake`, `Translate: hello to French`. Translation is a small phrase table, not arbitrary translation.
- **Documents:** upload a .txt/.md in Memory & rules, then `Summarize document: filename.txt` or `Ask document: filename.txt; question`. Exact lexical relevance and extractive summaries, not unrestricted comprehension. A local speech voice can read the last reply if the OS exposes one.

All runtime features are offline. The reference packs are preprocessed with standard Python, not trained models. Rule and knowledge data are transparent; reference relationships are not automatically assumed correct. The semantic grammar is limited to supported event forms, and planning only uses the available action schemas. The optional importers cover simple subsets of ConceptNet TSV, Wiktextract JSONL, OpenCyc KIF and DBpedia N-Triples; these large datasets are not bundled. See knowledge/README.md.

The multilingual pack has 4,500 aligned Princeton WordNet senses each for Spanish, French, Indonesian and Mandarin (11,509 distinct English keys across the selected sources). Use `Translate word: dog to Spanish`; this is sense lookup, not sentence translation. The interface includes a Horn rule editor, proof viewer, local JSON import/export, individual removal of stored assertions and events, and local document tools.



## Per-response execution visualization

Every generated ELIZA 5 or 6 chat reply includes an **Execution trace** strip, showing the selected
rule, recorded checkpoint count and elapsed time. Expand it to inspect the actual
processing path, grammar and tokens, classic pattern captures/reflections, memory
collection changes, available proof steps and retained ranked response alternatives.
Checkpoints are recorded by the engine as it runs; stages that were not reached are
omitted. Candidate priorities are heuristic rule weights after repetition penalties,
not probabilities or confidence levels. Timing is measured locally and includes trace
collection overhead; it is not a benchmark.

The visualization is on by default; editions before 5 display only the historical trace information they actually recorded and can be hidden using **Show execution visualization**
in the sidebar or Memory & rules (also available on mobile). Trace records are not part of saved memory. **Save transcript** offers a readable text + trace export, full structured JSON, or conversation-only text. Recorded traces are exported even when their visualization is hidden; no missing historical traces are invented. The engine exposes the latest turn via
`engine.trace.execution`; this contains the mode, ordered checkpoints, elapsed time and
changed memory collections, alongside the existing rule, grammar, proof and candidate
fields. No model, network request or third-party visualization library is involved.

Run the trace regression test with `node tests/trace.test.cjs`. It can use an empty
lexical fixture for these rule-focused checks before the external packs have been built.

## ELIZA 6: conversational engine

The default seventh chat preserves all earlier editions and adds a Loebner-inspired rule-based dialogue layer, everyday reasoning, transparent persona, topic hierarchy, memory, rejoinders, repair and comparison panel. [ELIZA 6 architecture](docs/ELIZA6.md) · [Benchmark methodology and results](docs/BENCHMARK.md) · [Build locally](docs/BUILD.md).

## Hosting the multi-file web edition

The web shell starts without the five reference packs. It fetches only a needed
pack's prebuilt gzip-compressed binary files from its own relative `data/`
directory, then validates and decodes them via the browser's native
`DecompressionStream`. The synchronous rules remain local; a failed download
leaves the message ready to retry. No third-party API or CDN is required.

For a Git submodule, **no build is needed on the hosting side**. Publish the
tracked `dist/` directory, including `dist/data/`, `dist/licenses/`, and
`dist/offline-template.txt`, at any subfolder on your website. The offline
download button assembles a complete standalone HTML on demand without storing
a second copy of the reference datasets in Git.

See [static hosting and measured transfer sizes](docs/BUILD.md#static-hosting-and-lazy-packs).
