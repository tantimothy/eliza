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

For a multi-file, developer-friendly build, open dist/index.html or serve the directory on loopback:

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
| 5 | build-rules.py | Editable JSON rules compiled into dist/rules.js; copies latest engines |
| 6 | build-versions.py | Isolated archived engine factories in dist/versions.js |
| 7 | build-offline.py | One HTML file embedding the code and data |
| 8 | tests/*.test.cjs | Regression and version-isolation tests |

The connected build downloads the reference archives only when missing. The Git repository includes the historical engine sources, rule data, licenses, and the small Wikidata snapshot, not generated large reference packs or the generated standalone HTML. The build is reproducible from these sources and the pinned datasets.

## Edit a rule or code

- Edit rules/*.json for the shared ELIZA 5 base or rules/dialogue.json for ELIZA 6. See [rule authoring](../rules/README.md).
- Edit engine/*.js for shared ELIZA 5 algorithms, or engine/dialogue.js for ELIZA 6-specific behavior.
- Edit dist/index.html for the shared browser UI.
- Do not change versions/sources/ or versions/v4-1/ during normal development: those files are immutable historical versions.

Then run:

```sh
python3 scripts/build-rules.py
python3 scripts/build-versions.py
python3 scripts/build-offline.py
node tests/engine.test.cjs
node tests/versions.test.cjs
```

For the complete test suite, use `python3 scripts/build.py --offline`.

## Local data and privacy

Each edition keeps its own engine, transcript and working state in memory while the app is open. Optional persistent memory is stored separately for each edition using browser localStorage. Text documents are saved only if that edition's persistence checkbox is enabled. The transcript and its execution traces are session-only; use Save transcript to download plain text, text with execution traces, or structured JSON before closing or refreshing. Trace files can contain personal conversation details. Clearing memory or resetting a conversation affects only the selected edition. Browser storage rules for file:// URLs vary; use the loopback developer server if storage is unavailable. No data is transmitted to an inference service.

## Troubleshooting

- **Python or Node not found:** verify `python3 --version` (Windows: `py -3 --version`) and `node --version`.
- **Missing data:** run a connected build once. If downloads fail, retry with the original URL and matching hash.
- **Blank page opening index.html:** build all packs, then open the standalone file or serve dist/ on loopback.
- **Changes have no effect:** edit the canonical rules/ or engine/ source, rebuild, then reload.
- **Speech unavailable:** ELIZA intentionally refuses to select remote speech voices.
- **Out of date version:** query-string `?version=1`, `?version=2`, `?version=3`, `?version=4`, `?version=4.1`, `?version=5`, or `?version=6` opens a specific edition. The sidebar or mobile version chooser switches editions without discarding the open chats.

The default chat is ELIZA 6. Use the version selector to return to ELIZA 5 or earlier. In addition to the normal test suite, run `node tests/loebner.test.cjs` for an offline comparison across all seven editions. Edit `rules/dialogue.json` and `engine/dialogue.js` for ELIZA 6-specific changes; rebuild afterward. See [ELIZA 6](ELIZA6.md) and [benchmark methodology](BENCHMARK.md).
