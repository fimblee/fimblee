# The Fimblee factory

How AI agents help produce and maintain Fimblee, and where humans stay in control. This is a **supervised** factory: during the pilot a human starts every build and approves every merge (see [CHARTER.md](../../CHARTER.md)).

Design source: the *AI-driven software factory on GitHub Enterprise Cloud* research report, phases P0 (foundations) and P1 (build loop).

- [Runbook](runbook.md): start, steer, pause, restart and the stop drill
- [Pilot log](pilot-log.md): drill results and baseline measurements
- [Protect main ruleset](rulesets/protect-main.json)

## Why Actions and gh-aw instead of Copilot automations

The repository is public, and Copilot automations run only on private or internal repositories. All factory eventing is therefore done with GitHub Actions workflows (and, in later phases, gh-aw workflows). Every rule is in git and reviewed in a pull request.

## The flow today (P0 + supervised P1)

```mermaid
flowchart LR
  A[Issue from template] -->|human| B[accepted + risk label]
  B -->|human applies| C[ready-to-build]
  C -->|factory-build handoff| D[@bas starts Copilot<br/>builder role]
  D --> E[Draft PR on copilot/*]
  E -->|human marks ready| F[CI + CodeQL + Copilot review<br/>+ factory-gate]
  F -->|findings| G[needs-fix]
  G -->|factory-fix, max 2 rounds| D
  G -->|round 3| H[needs-human]
  F -->|all green + exact-head sign-off| I[@bas merges]
```

| Stage | Who does it now | Gate |
|---|---|---|
| Triage and spec | Human (agents interactively in the Copilot app or CLI, optional) | Issue template fields (Definition of Ready) |
| Build | @bas manually starts Copilot cloud agent with `builder` prompt | `factory-build` guards and snapshots the approved issue spec |
| Test | CI, CodeQL | Required checks |
| Review | Copilot code review (automatic) + @bas | @bas records manual sign-off on the exact PR head |
| Merge | **@bas** | Ruleset requires a PR, `factory-gate` and CI, with no bypass; @bas checks live pause and escalation labels before merging |

Later phases (spec, slice and triage agents, an independent verifier, a spec-conformance judge, auto-merge on low-risk paths, a dispatcher and entropy agents) are added only after the [Factory Definition of Ready](#factory-definition-of-ready) passes and metrics justify them.

## Labels (the state machine)

| Label | Set by | Meaning |
|---|---|---|
| `accepted` | Human | Worth doing now |
| `needs-spec` | Human or agent | Not yet specific enough to build |
| `spec-ready` | Human (later: spec agent) | Meets the Definition of Ready |
| `ready-to-build` | **Human in `FACTORY_APPROVERS` only** | Start the guarded build handoff. Removed automatically if anyone else sets it |
| `risk:low` / `risk:medium` / `risk:high` | Human (later: cross-checked against paths) | Autonomy tier, see below |
| `needs-fix` | Human or reviewer | Ask the builder for a fix round (max 2) |
| `needs-human` | Anyone, including agents | Escalation. Agents stop; @bas does not merge an escalated PR or one whose linked issue is escalated |
| `factory:pause` | Human | Kill switch. On **any open issue or PR** it pauses the whole factory |
| `factory:control` | Human | Marks the pinned control issue used for pausing |

## Risk tiers

Tiers are decided by **paths**, not by the agent's opinion.

| Tier | Paths | Build | Merge |
|---|---|---|---|
| Low | `curriculum/**/*.md` copy fixes, `docs/**` (except `docs/factory/**`), tests and fixtures | Agent | Human signs off |
| Medium | Lesson behavior (new steps, outcomes, hints), app code (when it exists) | Agent | Human signs off |
| High | Protected paths (below), licensing, data handling, deployment | **Agents prepare only**; `factory-build` refuses | Human authors or reviews line by line, then signs off |

During the pilot, every tier needs @bas's exact-head sign-off and manual merge. The tiers already decide what the builder may start, and later they will decide where autonomy is earned first.

## Protected paths

Agents may *propose* changes here (in a comment or a draft PR), but @bas must sign off on the exact PR head before merging. The builder's `preToolUse` hook denies edits (best effort, because the hook fails open on timeout). GitHub does not enforce the sign-off comment. CODEOWNERS identifies ownership but is not configured as a required approval.

- `.github/**` (workflows, agents, hooks, skills, instructions, CODEOWNERS)
- `AGENTS.md`, `CHARTER.md`
- `docs/factory/**`, `scripts/factory/**`
- `LICENSE`, `curriculum/LICENSE.md`
- `package.json` and lockfiles (except in Dependabot PRs)

These files are protected for a second reason: Copilot code review reads instructions from the PR's own branch, so a PR that edits them would change its own review rubric.

## Escalation

Any agent that is unsure, needs a protected path changed or has used two fix rounds comments with what it needs, adds `needs-human` and stops. A human resolves the question, removes `needs-human` and re-applies the state label (for example `ready-to-build`) to resume.

## Human cockpit

| Mode | What | Where |
|---|---|---|
| Monitor | Agent sessions, open factory PRs, the `needs-human` queue | Copilot app (sessions, **My work**), Agents tab, `label:needs-human` search |
| Steer | `@copilot` comments on the PR, edit the issue spec, change labels | Copilot app, CLI or github.com |
| Validate | Review and sign off on every PR, merge, answer `needs-human`, review factory rule changes | PR conversation comment + merge |
| Stop | `factory:pause` on the control issue (see [runbook](runbook.md#stop-the-factory)) | github.com |

## Factory Definition of Ready

From the kickoff plan. Until every item passes, **a human initiates and reviews each automated change and approves every merge**. Record evidence in the [pilot log](pilot-log.md).

- [ ] **Ownership and scope:** the brief, exclusions, risk tiers, protected areas and escalation rules are approved.
- [ ] **Working example:** a minimal end-to-end lesson is deployed to a test environment, with every line human-reviewed.
- [ ] **Enforced checks:** short agent instructions, path guidance and three skills exist; tests, lint and architecture checks are required; ownership rules and protected paths are shown to block unapproved changes; code, dependency and secret checks are clean.
- [ ] **Supervised rehearsal:** 10–20 bounded work items are ready; the first three ran through Build and Fix with @bas reviewing, signing off and merging each PR.
- [ ] **Stop drill:** the kill switch was exercised and timed, and the restart was demonstrated.
- [ ] **Cost and evidence:** a dedicated automation identity and spending limit exist; metric definitions are agreed; the first four weeks are frozen as a baseline. **Solo-pilot exception:** @bas uses one account and manually starts Copilot; there is no separate identity or cost boundary, so this item remains incomplete until evidence or an explicitly approved replacement is recorded.
