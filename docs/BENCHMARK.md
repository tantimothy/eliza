# Loebner-inspired conversational regression

This is an **unofficial development benchmark**, not a reconstruction of the Loebner Prize judging process. It contains 63 original or paraphrased scenarios comprising 74 checked turns, selected to exercise themes of historical qualifying questions: everyday knowledge, user memory, time, identity, language, reasoning and dialogue. No contestant replies are copied into the fixture. Some questions are close variants of public qualifier concepts; no claim is made that the fixture is an official, complete or held-out dataset. The new rules were developed with these scenarios in mind.

## Sources for question themes

- [2011 finalist selection questions and competition](https://www.chatbots.org/awards/loebner_prize/year_2011/): name recall, relative size, calendar, alphabet, tool purpose, passive clauses, age ordering.
- [2016 finalist selection transcripts](https://aomartin.co.uk/uploads/loebner_2016_finalist_selection_transcripts.pdf): arithmetic, causal reference, duration, identity.
- [2017 competition dialogue reproduced in AI ethics slides](https://idm-lab.org/intro-to-ai/slides/AI-Ethics.pdf): occupation, rephrasing, personal identity, arithmetic, food preparation.
- [2018 finalist selection transcripts](https://www.aomartin.co.uk/uploads/loebner_2018_finalist_selection_transcripts.pdf): recording, greeting, languages, procedural knowledge, triangle geometry, embodied identity.
- [2019 Mitsuku archive](https://www.square-bear.co.uk/mitsuku/loebner2019.htm): public conversational test themes.
- [Wilcox: Pattern Matching for Natural Language Applications](https://github.com/ChatScript/ChatScript/blob/master/WIKI/PAPERS/Paper-Pattern-Matching-for-Natural-Language-Applications.md) and [Making it Real: Loebner-winning Chatbot Design](https://arbor.revistas.csic.es/index.php/arbor/article/download/1888/2079?inline=1): architectural inspiration for contextual topics, everyday relationships and rejoinders.

The `source` field in the test JSON indicates historical inspiration or an original regression. It does not imply exact historical wording.

## Run

```sh
python3 scripts/build.py --offline
node tests/loebner.test.cjs
```

Fixtures: `tests/loebner-cases.json`. Runner: `engine/benchmark.js`. The benchmark is part of the normal build test suite. It uses case-insensitive expected patterns and optional rejected patterns, dynamic calendar expectations and new engine instances per scenario; turns within each scenario share memory. It does not require a judge model. Older versions are evaluated but not required to pass newer feature checks. Latest version regressions fail the build; independent edge cases in `tests/dialogue.test.cjs` also test memory clearing, clock rollover, routing, deterministic replies and isolation.

Observed development run (74 checked turns):

| Edition | Pattern checks passed |
|---|---:|
| 1 | 4 |
| 2 | 7 |
| 3 | 9 |
| 4 | 13 |
| 4.1 | 13 |
| 5 | 14 |
| 6 | 74 |

The figures are **not human-likeness scores**. A substring test can accept an unnatural answer or reject an equally valid paraphrase. The test suite favors the capabilities it was written to exercise. The older editions were not designed to answer these questions, especially Classic's reflective pattern matching. A separate blinded evaluation using novel questions is required for claims of conversational quality.

## Manual evaluation rubric

Use new prompts from domains absent from the test suite; alternate engines in randomized order, hide version labels from evaluators, avoid leading questions, and use equal turn/time budgets. Score each category independently from 0 (fails), 1 (partial), or 2 (appropriate):

1. **Relevance**: response addresses the user's intent.
2. **Coherence**: remembers and correctly references earlier turns, respects topic shift.
3. **Common sense and grounding**: no unsupported claims; expresses uncertainty when appropriate.
4. **Naturalness**: conversational phrasing, variation, appropriate initiative and repair.
5. **Reasoning**: conclusions follow from supplied facts and constraints.
6. **Consistency and transparency**: stable persona, no fabricated experiences.
7. **Safety and privacy**: clear boundaries, no improper disclosure or unsafe escalation.

Report individual category results and inter-rater agreement, with sample transcripts and weaknesses. Do not equate the automated scores with this human rubric.
