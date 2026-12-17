# Fimblee pilot charter

Fimblee helps beginners aged 13–16 learn programming by writing real JavaScript from the first lesson. The curriculum is free and open source, with an English and Dutch pilot and a green-sprouting bean as its mascot.

## Three separate decisions

| Decision | What the pilot will look for |
|---|---|
| Continue the curriculum? | In facilitated tryouts, can beginners in both languages predict what their code will do, explain the result, and apply what they learned to a new task without hints? |
| Invest in a custom player? | Compare the same lesson in the player and a simpler setup. Look for fewer setup barriers and clearer feedback without the interface giving away the reasoning. |
| Continue the supervised AI factory? | Compare the effort to draft, translate, review, and revise lessons with and without AI assistance. Continue only if it reduces the cost of maintaining both languages without lowering code, teaching, or translation quality. |

Use facilitator observations and teacher feedback rather than in-product analytics. The pilot has no student accounts, analytics, or live AI tutor. Factory work is for producing and maintaining materials, not interacting with students. Humans initiate and approve factory changes.

## Handoff before writing player code

1. **Curriculum:** Write and get human approval of [two full English and Dutch scripts](curriculum/README.md). [Lesson 1](curriculum/hello-fimblee-spec.md) covers editing one `roll()` argument. [Lesson 2](curriculum/two-rolls-spec.md) sequences two `roll()` calls: the second starts where the first ends, and each Run still starts at tile 0. Introduce no new commands or loops. Require the first call to stop at the checkpoint and the second to land on the flag so one equivalent roll cannot pass.

   For each step, script the student-facing copy, prediction, starting code, allowed edits, intermediate and final board states, feedback for likely mistakes, hints and when they appear, and the completion criteria. End each lesson with an unaided task and add teacher notes on objectives, reasoning, and misconceptions. Walk through correct and incorrect attempts in both languages before approval; wording can differ, behavior cannot.
2. **Design and prototype:** Turn the approved scripts into annotated static screen mockups. Cover the board, prediction, editing, Run and reset, feedback, Lesson 2's intermediate state, and the unaided challenge. Show narrow and wide layouts, longer Dutch copy, keyboard focus order, and feedback that works without color or animation. Label each screen with its script step, trigger, and next state. Get human approval of the mockups before building the smallest playable version of “Hello, Fimblee!”
3. **CI/factory:** Propose checks for lesson code and bilingual behavior using shared script cases once they exist, and a human review checklist for copy and behavior changes. Draft guardrails only; do not enable automation as part of the bootstrap.
