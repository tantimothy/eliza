# Editable ELIZA rules

JSON is the canonical source. Do not edit the generated dist/rules.js or copies of engine source inside dist/.

| File | Runtime role |
|---|---|
| [conversation.json](conversation.json) | Ordered classic regular-expression rules, pronoun reflections, topic patterns, person roles, and advanced response priorities. |
| [grammar.json](grammar.json) | Vocabulary pools, part-of-speech group membership, contextual tagging scores, clause connectors, interpersonal verb pattern. |
| [morphology.json](morphology.json) | Irregular verb forms, irregular plurals, and contractions. |
| [emotions.json](emotions.json) | Emotion word mappings and affect group membership. |
| [reasoning.json](reasoning.json) | Relationship aliases, inverse/symmetric/transitive flags, asymmetry, inherited predicates, inference limits. |
| [commonsense.json](commonsense.json) | Class membership, properties, capabilities, parts, and explicit negatives. These are curated assumptions, not exhaustive truth. |
| [temporal.json](temporal.json) | Before/after and age comparisons. |
| [response-templates.json](response-templates.json) | Reflective prompts, fallbacks, topic and affect responses. |
| [lexical-mappings.json](lexical-mappings.json) | WordNet category mappings into the grammar. |

## Add a conversational rule

Add an entry to the ordered `classicRules` array in conversation.json before a broader matching rule:

```json
{
  "id": "hobby",
  "pattern": "^I collect (.+)$",
  "flags": "i",
  "responses": ["What interests you about collecting {0}?"]
}
```

The first matching rule wins in classic mode. `{0}` is the reflected first capture. Patterns are JavaScript regular expressions, encoded as JSON strings (escape backslashes). IDs must be unique. Prefer bounded expressions; do not insert untrusted patterns.

## Add a concept or relationship

In commonsense.json, add a new child to an existing category, or create a category with an array of members. For example `"instrument": ["guitar", "piano", "theremin"]` establishes that a theremin is an instrument. The other lists encode `[subject, object]` capability/part pairs or `[subject, predicate, object]` explicit negative facts.

Add a relation entry to reasoning.json with an inverse, symmetry or transitivity only when the property is sound. Temporal relations live in temporal.json. Aliases map to existing relation names. Transitive/inverse application is implemented in the inference engine, not handwritten per fact.

## Rebuild and test

```sh
python3 scripts/build-rules.py
python3 scripts/build-offline.py
node tests/engine.test.cjs
node tests/rule-data.test.cjs
```

The offline HTML build requires the local knowledge assets (see ../knowledge/README.md). For the full first build see the root README.

## Deliberate boundary

JSON contains the editable data and selected policies. General algorithms, arithmetic, detailed syntactic matching, logical statement parsing, safety handling and dialogue state transitions remain in engine/*.js. This is not a universal rule-language interpreter; new inference primitives still require engine changes. The original safety behaviour is retained.

## Additional rule sets
- [inference.json](inference.json) — safe, finite Horn clauses and inference limits. Variables start with '?'.
- [semantics.json](semantics.json) — semantic frames, inflected verbs, role grammar and event limits.
- [cognition.json](cognition.json) — defaults and exceptions, causal hypotheses, planning action schemas, idioms and phrase translation.

## ELIZA 6 dialogue rules

Edit [dialogue.json](dialogue.json) for the new conversational rules, persona, topic hierarchy, rejoinders, gambits and everyday knowledge. Rebuild as usual. See [ELIZA 6 architecture](../docs/ELIZA6.md) for the payload schema and policy order.
