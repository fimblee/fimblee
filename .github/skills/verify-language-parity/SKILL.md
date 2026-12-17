---
name: verify-language-parity
description: Verify that English and Dutch versions of a Fimblee lesson behave identically. Use whenever lesson text, feedback, hints or code in either language changes.
---

# Verify EN/NL parity

Wording can differ. Behavior cannot. Compare the English and Dutch versions step by step and produce a table:

| Step | Item | EN | NL | Match? |
|---|---|---|---|---|

Compare these items for every step:

1. Step order and count
2. Starting code (must be byte-identical JavaScript)
3. Allowed edits and the valid argument range
4. Bean start tile, flag tile and board size
5. Outcome rules (short, success, overshot) and the tile each example lands on
6. Which feedback appears for which outcome
7. When hints appear, and that the unaided task has none in both languages
8. Completion criteria

Then check the translation itself:

- Code, numbers and function names are untranslated.
- The Dutch text does not add or drop information (for example, an extra hint).
- Copy that might be longer in Dutch is flagged for layout review.

Any **No** in the Match column is a failure. Fix it if the issue allows; otherwise comment, add `needs-human` and stop. When automated parity tests exist, run them as well; they take precedence over this checklist.
