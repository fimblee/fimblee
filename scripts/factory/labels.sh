#!/usr/bin/env bash
# Create or update the factory labels. Idempotent. Run by a human with admin rights:
#   scripts/factory/labels.sh [owner/repo]
set -euo pipefail

repo="${1:-fimblee/fimblee}"

labels=(
  "accepted|0e8a16|Worth doing now"
  "needs-spec|fbca04|Not yet specific enough to build"
  "spec-ready|1d76db|Meets the Definition of Ready"
  "ready-to-build|5319e7|Approver only: start the builder agent"
  "needs-fix|d93f0b|Ask the builder for a fix round (max 2)"
  "needs-human|b60205|Escalation: agents stop, merge is blocked"
  "risk:low|c2e0c6|Low risk tier (by path)"
  "risk:medium|fef2c0|Medium risk tier (by path)"
  "risk:high|e99695|High risk tier: agents prepare only"
  "factory:pause|000000|Kill switch: pauses the whole factory"
  "factory:control|bfdadc|The pinned factory control issue"
)

for entry in "${labels[@]}"; do
  IFS='|' read -r name color description <<<"$entry"
  gh label create "$name" --repo "$repo" --color "$color" --description "$description" --force
done
