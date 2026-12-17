# Factory runbook

How to set up, run, steer and stop the supervised Fimblee factory. The owner and approver is @bas.

## One-off setup

Do these in order. Each step is a human action, and the charter requires humans to approve factory changes.

1. **Merge the factory foundations.** As the only code owner, @bas merges with the admin "bypass rules" option on his own PRs (see [Single-maintainer exception](#single-maintainer-exception)).
2. **Labels and control issue:** run `scripts/factory/labels.sh` and then `scripts/factory/control-issue.sh`.
3. **Security settings:** run `scripts/factory/security-settings.sh`. It turns on secret scanning, push protection, Dependabot alerts and security updates, private vulnerability reporting and required SHA pinning.
4. **Copilot:**
   - Enable the Copilot cloud agent for the repository.
   - Keep automatic Copilot code review on through the existing "Copilot review for default branch" ruleset.
   - Leave **Copilot approvals off** during the pilot.
   - Verify that `suggestedActors` includes Copilot (see the [API docs](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-via-the-api)).
5. **Factory identity:** create a dedicated machine user, for example `fimblee-factory`. Give it write access and a Copilot seat. Store a fine-grained token as the repository secret `FACTORY_AGENT_TOKEN`. The token needs metadata read, plus read and write on actions, contents, issues and pull requests. The machine user is needed for two reasons:
   - The person who asks Copilot to build cannot approve Copilot's PR, so the factory must not act as @bas.
   - Its usage is billed and audited separately (the cost evidence in the Definition of Ready).
6. **Approvers:** set the repository variable `FACTORY_APPROVERS=bas` (comma-separated logins).
7. **Budget:** set a spending limit and alerts for Copilot premium requests (AI credits) on the factory identity or cost center.
8. **Ruleset:** open any PR so CI, CodeQL, dependency review and `factory-gate` run once. Then run `scripts/factory/apply-ruleset.sh`.
9. **Workflow approval:** in **Settings → Actions → General**, check how workflows on Copilot pushes are approved. Record the choice in the [pilot log](pilot-log.md).

### Single-maintainer exception

The report recommends an empty bypass list. With one maintainer, a PR that @bas writes could then never be merged, because nobody else can approve it. The ruleset therefore lets repository **admins** bypass in *pull request only* mode: every bypass is a visible, audited merge choice, and the factory identity is not an admin. Remove the bypass as soon as a second reviewer joins.

## Run a build

1. Create an issue with the **Work item** template and fill in every field (the Definition of Ready).
2. Review it. Add `accepted`, then `risk:low` or `risk:medium`, then remove `needs-spec`.
3. Add `ready-to-build`. `factory-build` checks the guards and assigns the Copilot cloud agent with the `builder` role. A comment explains any refusal.
4. Watch the session in the Copilot app or on the Agents tab. Steer with `@copilot` comments on the PR.
5. When Copilot finishes, mark the draft PR **Ready for review**. CI, CodeQL, dependency review, Copilot code review and `factory-gate` run.
6. Optionally ask the `verifier` agent (in the Copilot app or CLI) to check the PR against the issue.

## Ask for a fix

Add `needs-fix` to the PR. `factory-fix` posts an `@copilot` fix request as the factory identity and clears the label, so you can re-apply it for the next round. The third time, it adds `needs-human` instead. The fix requests count toward the `factory-gate` cap. After the cap, a factory approver approving the head commit takes over.

## Merge

Merging is always done by a human during the pilot. Tick the PR template's checklist, approve, and squash-merge once `factory-gate` and all required checks are green.

## Stop the factory

1. Add `factory:pause` to the pinned **Factory control** issue. A pause on any open issue or PR works too.
   - `factory-build` and `factory-fix` refuse new work.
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
