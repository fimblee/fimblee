# AGENTS.md

A map for AI agents working in Fimblee. Keep this file short; details live in the linked docs.

## What Fimblee is

A free, open-source JavaScript curriculum for beginners aged 13–16 in English and Dutch. Students help a green-sprouting bean reach a flag. Read [README.md](README.md) and [CHARTER.md](CHARTER.md) first.

The pilot makes three separate decisions: curriculum, custom player and the supervised AI factory. Do not mix them in one change.

## Repository map

| Path | What lives there |
|---|---|
| `curriculum/` | Lesson specs and scripts (CC BY 4.0). Start with [`hello-fimblee-spec.md`](curriculum/hello-fimblee-spec.md). |
| `docs/factory/` | How the factory works: labels, risk tiers, protected paths, runbook, pilot log. |
| `.github/agents/` | Agent roles (`builder`, `verifier`). |
| `.github/skills/` | Repeatable tasks: `build`, `check-lesson`, `verify-language-parity`. |
| `.github/instructions/` | Path-specific rules. |
| `scripts/factory/` | One-off setup scripts run by a human. |

The player app (TypeScript + Vite) does not exist yet. Until it does, there is no build or unit test command.

## Commands

| Task | Command |
|---|---|
| Lint Markdown | `npx markdownlint-cli2 "**/*.md"` |
| Lint workflows | `actionlint` |

## Rules that always apply

1. **EN and NL behave identically.** Wording can differ; code, starting positions, targets and outcome rules cannot. See the `verify-language-parity` skill.
2. **Small changes.** One issue, one focused pull request.
3. **Stay inside the issue's acceptance criteria and affected paths.** If you need to go outside them, stop and escalate.
4. **No student data.** The pilot has no accounts, analytics or live AI tutor. Do not add any.
5. **Never touch protected paths** (listed in [docs/factory/README.md](docs/factory/README.md#protected-paths)). Propose the change in a comment instead.
6. **Never weaken a test or check to make it pass.**

## How to escalate

If the spec is ambiguous, a protected path must change, or you have failed two fix rounds: comment with what you need, add the `needs-human` label and stop. Do not guess.
