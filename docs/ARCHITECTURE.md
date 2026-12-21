# How ELIZA works

ELIZA is a family of deterministic symbolic dialogue programs. It is not a trained language model. It has no weights, embeddings, cloud inference, or probabilistic token generator. Its answers arise from pattern matches, explicit linguistic data, algorithms, finite logic, and hand-authored responses.

## Editions

| Edition | Engine | New capability | Archive |
|---|---|---|---|
| 1.0 Classic | Eliza | Ordered regular expressions, first matching rule, pronoun reflection and rotating templates | versions/sources/ |
| 2.0 Symbolic | SymbolicEliza | Entities, emotions, person references, topic memory, scored conversational policies | versions/sources/ |
| 3.0 Grammar & logic | AdvancedEliza | Parts of speech, morphology, clauses, tense/aspect and bounded knowledge inference | versions/sources/ |
| 4.0 Offline knowledge | AdvancedEliza | WordNet, CMU pronunciation, geography and elemental lookup | versions/sources/ |
| 4.1 Modular rules | AdvancedEliza | Equivalent 4.x behavior with editable JSON rule files | versions/v4-1/ |
| 5.0 Symbolic workspace | AdvancedEliza | Horn interpreter, event semantics, planning, constraints, local documents, extra reference data | engine/ |
| 6.0 Conversational engine | ConversationalEliza | Topic hierarchy, rejoinders, persona and everyday reasoning with offline benchmark | engine/dialogue.js |

The historical JavaScript sources are taken from the original project revisions in versions/manifest.json; 4.1 is the actual GitHub revision. build-versions.py wraps each edition in its own namespace so names such as ElizaLanguage do not overwrite other editions. The wrapper gives 4.x the same read-only dictionary data used in the original build. The UI uses one independent engine instance and transcript per edition. 4.1 is principally an architectural refactor, so its responses are expected to resemble 4.0. The shared interface is modern; the engines are the historical code, not copies of the latest engine with feature flags. 5 and 6 share the unchanged advanced base; 6 uses a separate subclass.

## Processing pipeline in 5.0

```text
User message
  │
  ├── safety gate and Classic handling
  │
  ├── tokenizer, inflection lookup and contextual part-of-speech scoring
  │       └── clause splitting, tense, aspect, negation, questions
  │
  ├── explicit command dispatch
  │       ├── Horn facts/rules/query, semantic events and realization
  │       ├── local reference data, arithmetic, constraints, planner
  │       └── memory, beliefs, goals and document tools
  │
  ├── simple natural-language logical query / assertion
  │       └── finite inference and WordNet taxonomy proof
  │
  └── conversational policy selection
          ├── explicit remembered facts, discourse and emotion
          ├── score matching response candidates
          └── select a template, fill captured/reflected phrases
                 ↓
             Response + rule trace + optional proof
```

Each routing stage either recognizes a supported request or passes it to a subsequent stage. The system does not convert every possible sentence into formal logic. A fallback reply is a conversational prompt, not an asserted fact.

## Source map

| Source file | Responsibility |
|---|---|
| engine/engine.js | Classic matcher, response rotation, reflection |
| engine/symbolic.js | Dialogue state, topic/person/affect resolution, memory and response candidates |
| engine/language.js | Word lexicon, morphology, tokenization, POS heuristics, clause/verb analysis |
| engine/logic.js | Simple English statement/query parser, explicit negatives, class inheritance, symmetry, inverses, transitive reasoning, arithmetic |
| engine/lexicon.js | Indexed WordNet senses/relations, CMU phonemes, Wikidata lookup and gloss overlap |
| engine/datalog.js | Generic function-free Horn clauses, unification, range restriction, bounded forward chaining, proof extraction |
| engine/semantics.js | Controlled event roles, follow-up references and active/passive realization |
| engine/cognition.js | Default/causal hypotheses, beliefs, goals, revision, finite planning, constraints, linear equations, spell suggestions, document ranking |
| engine/reference.js | VerbNet, FrameNet, SUMO and optional imported reference queries |
| engine/multilingual.js | Princeton WordNet to OMW sense-aligned translation lookup |
| engine/advanced.js | Dispatch and final dialogue policy |
| versions/manifest.json | Immutable source revision map |
| dist/index.html | Shared UI, independent edition sessions, opt-in local storage, trace and rule editor |
| rules/*.json | Human-editable rules, class facts, response templates and policy parameters |

## A rule from input to reply

Classic ELIZA checks patterns in priority order. For example, a simplified rule:
```json
{"id":"feeling","pattern":"^I feel (.+)$","flags":"i","responses":["Tell me more about feeling {0}."]}
```
The capture group supplies {0}; a pronoun map reflects the phrase if necessary. This is explicit string matching.

The current grammar is different: it replaces contractions, recognizes morphological forms, assigns candidate POS tags, scores them by neighboring words, separates clauses, then extracts a subject, main verb, predicate, tense and aspect. These are handwritten decisions, not statistical estimates.

## Deduction and proofs

The 3.x simple logic engine stores explicit subject/predicate/object statements, plus negation and scope. It follows class membership and relation rules while avoiding infinite cycles. It uses an open-world assumption: failure to prove a statement is not proof of its negation. Conflicting claims can both be represented.

The 5.0 generic Horn interpreter uses arrays of atoms, with variables beginning with ?. Enter:
```text
Horn fact: parent(ada, ben)
Horn fact: parent(ben, kai)
Horn query: ancestor(ada, ?who)
```
The predefined clauses derive ancestor from parent and recurse to obtain additional generations. Each step records its source premise and the rule identifier. A variable binding never creates an unbound head term; closure is bounded by round, fact and join limits. The query returns matching bindings and proof paths, not a free-text guess.

Explicit counterfactual commands run a temporary copy of the rule database; the additional premise is not saved. Retracting a user assertion changes future derivations. The default-reasoning and abduction commands label their conclusions as typical or hypothetical rather than proven.

## Meaning and natural-language generation

The controlled semantic grammar recognizes selected verb forms and roles. For "John gave Mary a book yesterday," it can record:

```json
{"verb":"give","agent":"John","recipient":"Mary","theme":"a book","time":"yesterday","tense":"past"}
```

Follow-up questions can retrieve the theme, recipient, or time; "Who received it?" refers to the most recent event. The realization function combines roles and appropriate inflection to produce active or passive sentences. This is actual compositional generation for supported frames, not arbitrary text generation. Ambiguous pronouns or unrecognized constructions may be rejected.

## Reference knowledge

The build preprocesses external dictionaries into compact JavaScript indexes. The application uses only local lookup: WordNet sense and relationship indexes, CMU phoneme strings, Wikidata snapshot records, VerbNet syntax and role lists, FrameNet core roles, SUMO ground statements, and aligned OMW senses. See [knowledge provenance](../knowledge/README.md).

Reference facts are limited to the chosen dataset snapshots. WordNet may have multiple senses; translation results can list different sense equivalents, not sentence translations. VerbNet/FrameNet lookups expose possible frames rather than proving that a given sentence evokes one. The ontology importer extracts simple statements, not a full KIF theorem prover.

## Planning and documents

Planning uses breadth-first search over states of symbolic conditions. Each action specifies requirements, additions and removals. A plan is a sequence whose conditions support the requested goal, if found within bounds. It cannot invent missing actions.

Constraint solving enumerates a bounded set of assignments and tests explicit comparisons. Modal queries check whether conditions are necessary or possible within the enumerated worlds, not in the real world.

Document search ranks passages by exact term overlap; summaries select sentences by term frequency. No model reads or paraphrases the document. The spelling helper uses edit distance, capped to a small suggestion list.

## Memory and session management

Each version's engine owns its own memory and transcript. Switching versions restores the current in-memory chat, and only that version's state enters the reply pipeline. User-taught assertions are not automatically shared with other editions. Opt-in persistence stores version-specific snapshots under dedicated keys; the older pre-versioned memory is migrated into 5.0 alone. Historical Classic has no persistent structured memory. The trace inspector displays selected rules and proof paths when a given engine provides them; Classic does not produce the modern trace format.

## Limitations and extensibility

- Finite rule coverage; ambiguity, idioms, long context and complex sentences can remain unresolved.
- No guarantee that an imported fact or user statement is true. Data and rules can be incomplete, dated, contradictory or erroneous.
- No generic understanding of arbitrary documents, causal certainty, unrestricted planning, full translation or advanced mathematical algebra.
- The runtime does not execute arbitrary code in taught rules, and the supported algorithms have search/storage limits.
- Earlier editions intentionally retain earlier behavior. Edit the new dialogue rules and engine source to improve 6.0; archive a new immutable version when making another release. Keep the safety gate, dataset provenance, tests and no-network runtime design.

See the [local build guide](BUILD.md) and [rule authoring guide](../rules/README.md).

## Execution visualization

ELIZA 5 records actual per-turn checkpoints, elapsed local time, selected rule, changes in memory collections and retained candidate priorities. The expandable trace also shows grammar and proof evidence when produced. Historical versions preserve their original trace capabilities; no synthetic checkpoints are invented.

## ELIZA 6 conversational layer

The seventh edition subclasses ELIZA 5 without modifying its engine. See [ELIZA 6 design](ELIZA6.md) for the dialogue routing order, profile/episode memory, topic hierarchy, mathematical/common-sense rules, and trace. See [Loebner-inspired regression](BENCHMARK.md) for the cross-edition benchmark.

## Transcript export

The shared UI snapshots the recorded trace on each assistant reply along with its message, mode and local timestamp using engine/transcript.js. Save transcript exports only the active edition’s in-memory conversation. The default text-with-traces format includes readable checkpoints, proof, rule alternatives and complete trace JSON. Structured JSON (schemaVersion 1) includes edition, mode at export, export time, and per-message role, message, mode, timestamp and trace (null if unavailable). Conversation-only text preserves the original export. Hidden/collapsed traces are included, and no engine is rerun to reconstruct a trace. The static offline build bundles this exporter; it requires no network or persistent storage.
