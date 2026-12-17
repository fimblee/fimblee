---
name: check-lesson
description: Check a Fimblee lesson spec or script for completeness and correctness against the shared lesson rules. Use when creating or changing anything under curriculum/.
---

# Check a lesson

Check the lesson against [`curriculum/hello-fimblee-spec.md`](../../../curriculum/hello-fimblee-spec.md) and [`CHARTER.md`](../../../CHARTER.md). Report each item as pass or fail with a one-line reason.

## Every step has

- [ ] Student-facing copy and a prediction prompt
- [ ] Starting code and the allowed edits
- [ ] Intermediate and final board states
- [ ] Feedback for likely mistakes (short, success, overshot)
- [ ] Hints and when they appear (none in unaided challenges)
- [ ] Completion criteria

## The lesson as a whole

- [ ] Ends with an unaided task that gives no solution, suggested argument or hints
- [ ] Has teacher notes: objectives, reasoning and misconceptions
- [ ] Introduces no commands, loops or concepts the spec does not allow
- [ ] Each Run starts the bean at tile 0
- [ ] Passing over the flag is not success
- [ ] Feedback does not depend on color or animation alone
- [ ] Walk through one correct and two incorrect attempts; the expected outcome table agrees with them

If a rule is unclear, do not invent one. Comment the question, add `needs-human` and stop.
