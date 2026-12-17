# Two rolls, one route

**Learning goal:** Predict where the bean will be after each of two JavaScript function calls, then explain why switching their order can change the route without changing the final tile.

| Stage | Starter code | Checkpoint after line 1 | Flag after line 2 |
|---|---|---|---|
| Guided | `roll(2);` then `roll(1);` | 2 | 6 |
| Unaided | `roll(1);` then `roll(2);` | 3 | 8 |

Both stages show tiles 0 through 8 and start on tile 0. Put each call on its own line. The first guided Run uses the fixed starter; afterward either argument is editable. Both arguments are editable from the start of the unaided stage. Learners can edit only the two whole-number arguments (0 through 8), not the calls or their number. No new commands or loops are introduced.

- Every Run starts at tile 0. Validate both arguments and the route before moving. If an argument is missing, is outside the permitted range, or is not a whole number, identify the line and leave the bean at tile 0. Reject any route that would leave the board before either move happens; identify the first line that would leave the board. A one-call program cannot run in this lesson.
- Record the stopping tile after each call. Call two begins where call one ends, including when the checkpoint was missed. A checkpoint counts only if line one **stops** on it; merely crossing it does not count. The flag counts only if line two stops on it. A run succeeds only if both conditions hold. Report both stopping tiles and the checkpoint and flag outcomes in text, without requiring color or animation.
- Reset restores the current stage's starter, tile 0, and the initial prompt and editing state. It clears the current result and guided hint counter. Moving from guided to unaided starts a fresh stage; it does not carry edits, results, or hints forward.
- The guided script may offer help after repeated attempts. The unaided stage gives outcome feedback only: no hints, suggested arguments, or examples. Ask for predictions before running and an explanation after landing, but don't grade learner explanations automatically.

## Author walkthrough cases

`a, b` means `roll(a);` followed by `roll(b);`. Keep these examples out of student-facing materials.

| Stage | Arguments | After line 1 | After line 2 | Result |
|---|---|---:|---:|---|
| Guided starter | 2, 1 | 2 | 3 | Checkpoint reached; short of flag |
| Guided | 2, 4 | 2 | 6 | Success |
| Guided | 4, 2 | 4 | 6 | Checkpoint missed; flag reached |
| Guided | 2, 5 | 2 | 7 | Checkpoint reached; overshot flag |
| Guided | 0, 6 | 0 | 6 | Checkpoint missed; flag reached |
| Guided | One call: `roll(6);` | — | — | Rejected; no movement |
| Guided | 2, 7 | — | — | Rejected; line 2 would leave the board |
| Unaided starter | 1, 2 | 1 | 3 | Checkpoint missed; short of flag |
| Unaided | 3, 5 | 3 | 8 | Success |
| Unaided | 5, 3 | 5 | 8 | Checkpoint missed; flag reached |
| Unaided | 3, 4 | 3 | 7 | Checkpoint reached; short of flag |
| Unaided | One call: `roll(8);` | — | — | Rejected; no movement |
