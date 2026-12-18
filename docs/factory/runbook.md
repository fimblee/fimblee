# Factory runbook

How to set up, run, steer and stop the supervised Fimblee factory. The owner and approver is @bas.

## One-off setup

Do these in order. Each step is a human action, and the charter requires humans to approve factory changes.

1. **Merge the factory foundations.** The sign-off workflow cannot run until it is on the default branch. Merge the bootstrap PR(s) under the repository's current settings; do not activate the new ruleset before the trusted check is available.
2. **Labels and control issue:** run `scripts/factory/labels.sh` and then `scripts/factory/control-issue.sh`.
3. **Security settings:** run `scripts/factory/security-settings.sh`. It turns on secret scanning, push protection, Dependabot alerts and security updates, private vulnerability reporting and required SHA pinning.
4. **Copilot:**
   - Enable the Copilot cloud agent for the repository.
   - Keep automatic Copilot code review on through the existing "Copilot review for default branch" ruleset.
   - Leave **Copilot approvals off** during the pilot.
   - Verify that `suggestedActors` includes Copilot (see the [API docs](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-via-the-api)).
5. **Solo identity:** no machine user, Copilot seat or `FACTORY_AGENT_TOKEN` is required. `factory-build` and `factory-fix` only post guarded, copyable prompts; @bas manually starts or prompts Copilot from their own account.
6. **Approver:** set the repository variable `FACTORY_APPROVERS=bas`. The trusted sign-off check uses `FACTORY_SIGNOFF_APPROVER=bas` by default; set that variable only if the owner login changes.
7. **Budget:** monitor Copilot usage and billing for @bas's own account. Set account-level alerts or limits if available; record what controls the plan actually provides. This is not a separate factory budget.
8. **Ruleset:** open a PR so CI, CodeQL, dependency review, `factory-gate` and `factory-signoff` run. Add the exact-head sign-off comment described below, then run `scripts/factory/apply-ruleset.sh`.
9. **Workflow approval:** in **Settings → Actions → General**, check how workflows on Copilot pushes are approved. Record the choice in the [pilot log](pilot-log.md).

### Solo sign-off

GitHub does not count an author's approval on their own pull request, and it also prevents the person who assigned Copilot from approving Copilot's PR. The solo ruleset therefore requires **zero GitHub approvals and no bypass actors**. Instead, a trusted `factory-signoff` check requires an exact conversation comment from @bas on the current head commit. Its workflow comes from the PR's base branch (or the default branch for comment events), checks the PR conversation through the API, and never checks out PR code.

After reviewing the diff and checks, add a PR conversation comment containing only `factory-signoff <full-head-SHA>` (replace the placeholder with the complete commit SHA shown by GitHub). A new commit invalidates that sign-off; re-review and post the new head SHA. This is an auditable solo-owner acknowledgment, not independent review. When a second maintainer joins, restore required approvals and CODEOWNER review before expanding automation.

## Run a build

1. Create an issue with the **Work item** template and fill in every field (the Definition of Ready).
2. Review it. Add `accepted`, then `risk:low` or `risk:medium`, then remove `needs-spec`.
3. Add `ready-to-build`. `factory-build` checks the guards and posts the approved spec snapshot as a copyable prompt. Review it, then use your own account to start a Copilot cloud-agent task with the `builder` role. The workflow does not assign Copilot.
4. Watch the session in the Copilot app or on the Agents tab. To request a fix, copy the guarded prompt from `factory-fix` into a new PR comment beginning with `@copilot` from your own account.
5. When Copilot finishes, mark the draft PR **Ready for review**. CI, CodeQL, dependency review, Copilot code review and `factory-gate` run.
6. Optionally ask the `verifier` agent (in the Copilot app or CLI) to check the PR against the issue.

## Ask for a fix

Add `needs-fix` to the PR. `factory-fix` checks the guards, posts a copyable fix prompt, and clears the label so you can re-apply it for the next round. Submit the prompt yourself as an `@copilot` comment. The third time, it adds `needs-human` instead. After the cap, a current-head solo sign-off takes over.

## Merge

Merging is always done by @bas during the solo pilot. Review the diff, tests and PR checklist, add the exact-head sign-off comment, and squash-merge only when `factory-signoff`, `factory-gate` and all required checks are green. Do not rely on an admin bypass.

## Stop the factory

1. Add `factory:pause` to the pinned **Factory control** issue. A pause on any open issue or PR works too.
   - `factory-build` and `factory-fix` refuse new work; their prompts require a manual Copilot action.
   - `factory-signoff` remains enabled, but cannot override the pause.
   - `factory-gate-refresh` re-runs `factory-gate` on every open PR, so none can merge.
2. Stop running sessions on the **Agents** tab (or in the Copilot app).
3. If something is still misbehaving, disable the workflows: `gh workflow disable factory-build.yml` and `gh workflow disable factory-fix.yml`.

## Restart

1. Find out why the factory was stopped and record it in the [pilot log](pilot-log.md).
2. Re-enable any disabled workflows.
3. Remove `factory:pause`. `factory-gate` re-runs on open PRs.
4. Re-apply `ready-to-build` or `needs-fix` where work was interrupted.

## Escalations

Find escalations with the search `is:open label:needs-human`. Answer the question on the issue or PR, remove `needs-human`, then re-apply the state label to resume.
