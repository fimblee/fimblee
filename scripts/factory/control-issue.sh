#!/usr/bin/env bash
# Create the pinned factory control issue (once). Adding `factory:pause` to it pauses the factory.
#   scripts/factory/control-issue.sh [owner/repo]
set -euo pipefail

repo="${1:-fimblee/fimblee}"

existing=$(gh issue list --repo "$repo" --label "factory:control" --state open --json number --jq '.[0].number // empty')
if [[ -n "$existing" ]]; then
  echo "Control issue already exists: #$existing"
  exit 0
fi

url=$(gh issue create --repo "$repo" \
  --title "Factory control" \
  --label "factory:control" \
  --body "Add the \`factory:pause\` label to this issue to pause the whole factory. Remove it to resume.

See [the runbook](https://github.com/$repo/blob/main/docs/factory/runbook.md#stop-the-factory). Do not close this issue.")
gh issue pin "$url" --repo "$repo"
echo "Created and pinned $url"
