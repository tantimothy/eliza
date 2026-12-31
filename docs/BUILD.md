# Build and run ELIZA locally

The entire runtime is ordinary JavaScript, HTML and CSS. There is no model, API key, npm install, database server, or Internet requirement once the build is finished.

## Requirements

- Git, to obtain the source.
- Python 3.9 or newer (standard library only).
- Node.js 22 or newer recommended for automated tests. It is not a runtime dependency. You can omit Node if you build with --skip-tests.
- A modern browser such as Safari, Chrome, Edge or Firefox.
- Around 150 MB for upstream downloads; allow at least 500 MB of free disk space for the cache, generated files and temporary build work. The final self-contained HTML is about 24 MB.

## First build (macOS / Linux)

Open Terminal:

```sh
git clone https://github.com/tantimothy/eliza.git
cd eliza
python3 scripts/build.py
```

On macOS, open the result with:

```sh
open dist/eliza-offline.html
```

On Linux, use:

```sh
xdg-open dist/eliza-offline.html
```

On Windows PowerShell:

```powershell
git clone https://github.com/tantimothy/eliza.git
cd eliza
py -3 scripts/build.py
Start-Process dist/eliza-offline.html
```

Git, Python and Node must be on PATH (for Windows, the Python launcher can be used as above). If you only want the app, append `--skip-tests`.

## Offline operation

After the connected build, copy **dist/eliza-offline.html** to another folder or machine and open it. The file contains all seven engines, rule packs and reference data. No server is required. The optional local speech feature depends on your browser and OS supplying a local English voice.

For the lazy multi-file web build, serve the directory on loopback (use the standalone HTML for direct file:// use):

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000. Stop with Ctrl+C. This server serves local files only; it does not perform language inference.

## Rebuild without the Internet

Preserve the ignored .data-cache/ folder after the first build. It contains verified upstream archives. To regenerate everything without fetching anything:

```sh
python3 scripts/build.py --offline
```

The build fails clearly if a cached input is missing or its hash differs. Do not bypass SHA-256 verification: a changed upstream file may represent a different release. Get the expected original archive or deliberately update the data manifest, license and tests after reviewing the change.

To fetch code updates: `git pull --ff-only` then rebuild. Keep your cache. Optional imported datasets need a deliberate local build using scripts/build-linguistic.py flags; the default build uses the standard reference packs.

## What the build does

| Step | Script | Result |
|---|---|---|
| 1 | download-data.py | Verified Open English WordNet and CMU inputs |
| 2 | build-data.py | Local dictionary, pronunciation and Wikidata JS data |
| 3 | build-linguistic.py | VerbNet, FrameNet and SUMO reference indexes |
| 4 | build-multilingual.py | Aligned OMW and Princeton WordNet translation index |
| 5 | build-pack-manifest.py | Lightweight pack metadata and measured sizes |
| 6 | build-rules.py | Editable JSON rules compiled into dist/rules.js; copies latest engines |
| 7 | build-versions.py | Isolated archived engine factories in dist/versions.js |
| 8 | build-offline.py | One HTML file embedding the code and data |
| 9 | tests/*.test.cjs | Regression and version-isolation tests |

The connected build downloads the reference archives only when missing. The Git repository includes the historical engine sources, rule data, licenses, and the small Wikidata snapshot, the generated historical bundle and small data manifest, but not the generated large reference packs or standalone HTML. The build is reproducible from these sources and the pinned datasets.

## Edit a rule or code

- Edit rules/*.json for the shared ELIZA 5 base or rules/dialogue.json for ELIZA 6. See [rule authoring](../rules/README.md).
- Edit engine/*.js for shared ELIZA 5 algorithms, or engine/dialogue.js for ELIZA 6-specific behavior.
- Edit dist/index.html for the shared browser UI.
- Do not change versions/sources/ or versions/v4-1/ during normal development: those files preserve historical rule behavior. The lazy-loading change modifies only their data bindings and grammar preflight, not their historical rules.

Then run:

```sh
python3 scripts/build.py --from-packs --skip-tests
node tests/engine.test.cjs
node tests/versions.test.cjs
```

For a complete rebuild and test suite using verified cached upstream archives, use `python3 scripts/build.py --offline`. If you already have the generated reference packs (e.g. from a prior build), `python3 scripts/build.py --from-packs` rebuilds the shell/metadata/standalone edition and runs all tests without accessing upstream archives. It is not a substitute for the SHA-256-checked connected build on a fresh checkout.

## Local data and privacy

Each edition keeps its own engine, transcript and working state in memory while the app is open. Optional persistent memory is stored separately for each edition using browser localStorage. Text documents are saved only if that edition's persistence checkbox is enabled. The transcript and its execution traces are session-only; use Save transcript to download plain text, text with execution traces, or structured JSON before closing or refreshing. Trace files can contain personal conversation details. Clearing memory or resetting a conversation affects only the selected edition. Browser storage rules for file:// URLs vary; use the loopback developer server if storage is unavailable. No data is transmitted to an inference service.

## Troubleshooting

- **Python or Node not found:** verify `python3 --version` (Windows: `py -3 --version`) and `node --version`.
- **Missing data:** run a connected build once. If downloads fail, retry with the original URL and matching hash.
- **Pack load failure:** check that the requested `dist/data/*.js` file is published at the relative URL, then resend the input. Serve dist/ over HTTP or open the generated standalone file directly.
- **Changes have no effect:** edit the canonical rules/ or engine/ source, rebuild, then reload.
- **Speech unavailable:** ELIZA intentionally refuses to select remote speech voices.
- **Out of date version:** query-string `?version=1`, `?version=2`, `?version=3`, `?version=4`, `?version=4.1`, `?version=5`, or `?version=6` opens a specific edition. The sidebar or mobile version chooser switches editions without discarding the open chats.

The default chat is ELIZA 6. Use the version selector to return to ELIZA 5 or earlier. In addition to the normal test suite, run `node tests/loebner.test.cjs` for an offline comparison across all seven editions. Edit `rules/dialogue.json` and `engine/dialogue.js` for ELIZA 6-specific changes; rebuild afterward. See [ELIZA 6](ELIZA6.md) and [benchmark methodology](BENCHMARK.md).


## Static hosting and lazy packs

All URLs are relative, so ELIZA works under a nested path such as
`/experiments/eliza/`. Keep the Git repository small: the four large compiled
packs (`wordnet.js`, `cmudict.js`, `linguistic.js`, `multilingual.js`) and
`eliza-offline.html` stay ignored. The small Wikidata snapshot, manifest,
historical engine bundle and all license files are tracked.

For a parent website using a Git submodule at `vendor/eliza`, include these
steps in the host's build command (adjust directories to your site's output):

```sh
git submodule update --init --recursive
python3 vendor/eliza/scripts/build.py --skip-tests
mkdir -p public/experiments/eliza
cp -R vendor/eliza/dist/. public/experiments/eliza/
```

Set the hosting platform's output directory to your site's normal publish
directory (here `public/`). Use the existing build pipeline if it already
copies assets; do not copy the source repository or `.data-cache/` to the public
directory. Cache the pinned upstream archives between CI builds if supported.
The browser cannot load an ignored file that the host has not generated and
published. You can omit the generated standalone HTML from your public deployment
if you do not need its download link. No runtime CDN or third-party requests are
needed, and individual files remain below the 25 MB static-file limit.

### Pack selection

| Pack | Editions | Features |
|---|---|---|
| wordnet.js | 4, 4.1, 5, 6 | Definitions, thesaurus, sense/class inference, grammar fallback for words outside the handwritten lexicon; sense/spelling commands (5–6) |
| wikidata.js | 4, 4.1, 5, 6 | Country, capital, continent, periodic-table questions |
| cmudict.js | 4, 4.1, 5, 6 | Pronunciation, syllables and rhyme |
| linguistic.js | 5, 6 | VerbNet, FrameNet, SUMO, optional imported knowledge |
| multilingual.js | 5, 6 | Sense-aligned translation |
| manifest.js | 4–6 | Small always-loaded metadata; statistics require no large pack |

Classic through ELIZA 3 do not need the reference packs. Opening any edition
does not load a pack. The benchmark explicitly preloads all packs; opening the
reference-license viewer loads only its two reference packs. Historical edition
namespaces follow the live globals rather than capturing absent data at creation.

The loader shares in-flight promises and requests each pack at most once after
success per page; errors clear the pending promise so the message can be retried.
It never replays a partially completed turn after a download error. All actual
engine replies are synchronous. Recognized terminal pronunciation, translation
and reference questions can be answered without a full WordNet grammar lookup.
When WordNet is not loaded, these replies explicitly flag their grammar trace as
built-in-only; the reply text and evidence remain unchanged. Unmatched queries
which fall back to ordinary grammar/inference must load WordNet when needed.

**WordNet and ordinary chat:** the handwritten parser calls the external
WordNet parser for tokens absent from its authored lexicon. Thus many ordinary
turns need the 16.5 MB pack, though not at page startup and not every turn.
A future further optimization would generate a separate compact POS/category/
inflection index from WordNet for grammar only, leaving definitions, synonyms
and semantic links in a separate on-demand dictionary. That is intentionally
not implemented here to avoid changing lexical and reasoning behavior.

### Browser verification

Serve the parent directory of your published site, open the nested ELIZA URL,
and use DevTools → Network with cache disabled. Filter for `data/`. Before any
turn, only `manifest.js` should appear. On fresh page loads, send
`Define serendipity`, `What rhymes with cat?`, and
`Translate word: dog to Spanish`: respectively WordNet, CMU and multilingual
should be requested. Repeat the same query; no additional pack request should
occur. Use DevTools request blocking to test a failed pack and then unblock it
and resend. Finally open the generated standalone file without networking.

### First-load size (bytes)

Measured from the HTML and its initial JavaScript files, summing each file's raw bytes and each file's gzip-compressed bytes (Python gzip level 9; no HTTP headers or caching).

| First load | Raw bytes | Gzipped bytes |
|---|---:|---:|
| Before | 23,905,943 | 6,918,643 |
| After | 722,265 | 245,797 |

| Original reference pack | Raw bytes | Gzipped bytes |
|---|---:|---:|
| WordNet | 16,523,180 | 5,107,695 |
| Wikidata | 27,927 | 6,767 |
| CMU | 4,282,908 | 932,701 |
| Linguistic | 1,010,295 | 169,656 |
| Multilingual | 1,352,382 | 461,449 |

Reference pack contents retain the pinned data. The linguistic pack is a few bytes larger after pinning the SUMO source URL to its matching revision. The browser receives none of the five reference packs on initial load.
