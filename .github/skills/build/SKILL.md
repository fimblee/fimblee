---
name: build
description: Build and check the Fimblee repository before finishing a change. Use at the end of every task, before opening or updating a pull request.
---

# Build

The player app does not exist yet, so "build" currently means the repository checks that CI runs.

1. Lint Markdown: `npx markdownlint-cli2 "**/*.md"`. Fix every finding; do not disable rules inline.
2. If you changed anything in `.github/workflows/`, you are on a protected path: stop and escalate (see `AGENTS.md`).
3. If you changed anything in `curriculum/`, also run the `check-lesson` and `verify-language-parity` skills.
4. Confirm the diff only touches the paths listed in the issue's **Affected paths**.

When the app exists, this skill will add: install (`npm ci`), type check, unit tests and `npm run build`. Update this skill in the same PR that adds the app.
