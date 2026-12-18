#!/usr/bin/env bash
# Create or update the "Protect main" ruleset from docs/factory/rulesets/protect-main.json.
# Run by a repository admin AFTER the CI, CodeQL, dependency-review, factory-gate and factory-signoff workflows
# have run at least once on a pull request, so the required checks exist.
#   scripts/factory/apply-ruleset.sh [owner/repo]
set -euo pipefail

repo="${1:-fimblee/fimblee}"
file="$(dirname "$0")/../../docs/factory/rulesets/protect-main.json"
name=$(jq -r .name "$file")

id=$(gh api "repos/$repo/rulesets" --jq ".[] | select(.name == \"$name\") | .id")
if [[ -n "$id" ]]; then
  gh api --method PUT "repos/$repo/rulesets/$id" --input "$file" --jq '"Updated ruleset \(.id): \(.name) (\(.enforcement))"'
else
  gh api --method POST "repos/$repo/rulesets" --input "$file" --jq '"Created ruleset \(.id): \(.name) (\(.enforcement))"'
fi
