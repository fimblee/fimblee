# Hello, Fimblee!

**Learning goal:** Predict what a JavaScript function call will do, change its numeric argument, and explain how that change affects the bean's movement. `roll` is a function supplied by Fimblee, not a built-in JavaScript command.

## Lesson flow

1. Show `roll(2);`, with the bean at tile 0 and the guided flag at tile 4. Ask the student to predict where the bean will stop before running the code. The first run stops at tile 2.
2. Have the student edit just the number inside the parentheses, run again, and land on the flag. After success, ask what changed in the code and why it changed the stopping tile.
3. Start a fresh challenge with the flag at tile 6 and the original `roll(2);` starter. Let the student work unaided: give no solution, suggested argument, or hints. Keep the same outcome feedback.

## Shared behavior

- Every Run starts the bean at tile 0, even when the previous run ended at the flag. The flag stays at the current stage's target.
- The lesson uses a single call with an editable whole number from 0 through 8. `roll(n)` moves the bean `n` tiles to the right; `roll(0);` leaves it at the start. The board shows tiles 0 through 8 so the bean can visibly pass either flag. Other arguments and multi-call programs are outside this lesson's contract.
- Judge the stopping tile: before the flag is **short**, on the flag is **success**, and beyond the flag is **overshot**. Passing over the flag is not success. Feedback distinguishes the three outcomes without relying on color.
- Both locales use the same JavaScript, starting positions, target tiles, and outcome rules. Translate the prompts and feedback, not the code or mechanics.

| Stage | Short | Exact landing | Overshot |
|---|---|---|---|
| Guided, flag at 4 | `roll(2);` stops at 2 | `roll(4);` stops at 4 | `roll(5);` stops at 5 |
| Unaided, flag at 6 | `roll(4);` stops at 4 | `roll(6);` stops at 6 | `roll(7);` stops at 7 |

The table is for authors and prototype reviewers, not student-facing hints.
