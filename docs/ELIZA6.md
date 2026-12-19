# ELIZA 6 — conversational reasoning

ELIZA 6 adds a deterministic conversational layer to ELIZA 5, rather than replacing its symbolic tools. This edition is inspired by the architecture and evaluation themes of historical Loebner Prize competitors, not a recreation of their chatbots or a copy of their rules. All additional rules, responses and examples are authored for this project.

## Design

* **Dialogue policy:** explicit safety and symbolic commands route to the unchanged ELIZA 5 engine. In reflective and curious modes, ELIZA 6 then checks profile facts, contextual rejoinders, repair, everyday reasoning, authored patterns and topic candidates. If none apply, the original engine handles the turn once. Logic lab retains ELIZA 5's behavior.
* **Persona:** a transparent fictional preference profile in `rules/dialogue.json`. It is a computer program, not a person, and does not claim a body, feelings, memories of events it never experienced, or lived experiences. Preferences remain consistent across conversations.
* **Hierarchical topic management:** 20 topics grouped by parent concept (e.g. hobbies → music, science → space). Matched topics are ranked by authored priorities, child specificity and previous topic context. The bounded topic stack tracks recent topics. A matched question opens one-turn yes/no/uncertain rejoinders; changing the topic selects a new gambit. Repetition penalties reduce repeated responses.
* **Conversation repair:** ask for another explanation or to rephrase; stored topic details supply an authored alternative. Ambiguous bare terms ask which meaning is intended. A small, explicit list of unambiguous query-leading spelling corrections avoids changing arbitrary user names.
* **Episodic and profile memory:** explicit name, job, friend/interest pairs and topic statements; recall by name/interest and last episode. The snapshot retains up to 30 friend entries and 40 topic episodes. Topic stack and pending rejoinders stay session-only. Memory may be persisted locally with consent and individual entries may be removed. Only memory, not transcript, persists.
* **Everyday reasoning:** local calendar/time, elapsed session duration, Unicode letter counting, alphabet predecessor/successor, numeric operations from simple English, triangle angle calculation, transitive comparisons, passive agent and constrained causal-reference rules. Curated tool-purpose, food preparation, typical-color, transformation and typical-size relations live in editable JSON.
* **Language generation:** bounded slots, authored variants, selected topic continuations, explicitly generated comparisons/counts/clock values, and inherited semantic role realization. No model is called. Naturalness is limited to supported rules and templates.
* **Trace:** ELIZA 5's execution inspector shows actual checkpoints and candidate priorities. ELIZA 6 adds dialogue topic stack, pending rejoinder, rule ranking and profile/episode memory change. Priorities are heuristic, not probabilities.
* **Offline:** no runtime requests, remote inference, API keys, or dependencies beyond the prebuilt static assets. Time uses the device clock. Dictionaries and knowledge remain versioned local snapshots.

## Change the rule library

Edit `rules/dialogue.json` (currently 39 conversation patterns, 20 topics, 51 tool-purpose entries and additional everyday knowledge tables). Each conversation rule has an ID, case-insensitive regex pattern, priority, response variants, and optional detail. The response templates support named persona slots. Each topic has an ID, parent, pattern, responses, one-turn rejoinders, detail, and a gambit. Add a parent before using it; topic IDs must be unique. Data is trusted author-time JSON, not executable uploaded code. Keep patterns simple and bounded.

Edit `engine/dialogue.js` for general algorithms. Run:

```sh
python3 scripts/build.py --offline
```

Do not edit generated files directly. The existing engine files are preserved, and version 5 does not call the new dialogue layer. Changes to shared base algorithms in the future would affect version 5 and 6; freeze the base before such changes if exact historical behavior must be retained.

## Compare versions

Choose **Compare versions** in the sidebar (or Memory & rules on mobile), then **Run comparison**. It creates fresh chat instances for each scenario, never reads your active chats, compares actual replies to local expected patterns, and lets you inspect individual turns. All seven editions run in Reflective mode except Classic. The CLI reports totals and category scores; the browser also shows detailed results.

See [BENCHMARK.md](BENCHMARK.md) for methodology, source links, limitations and a manual judgement rubric.

## Limitations and next directions

This remains narrow symbolic AI: polysemy clarification and causal pronouns cover selected patterns, not unrestricted discourse. The size table is coarse and typical rather than a measured scientific knowledge base. Long-term memory stores explicit supported statements, not arbitrary events, and automatic preference inference is deliberately avoided. Naturalness, humor and consistent behavior in free conversation require extensive independent human evaluation. The rule library is a starting point, not comparable in size to the decades of authored material in winning systems. No claim is made that it could win a Turing test.
