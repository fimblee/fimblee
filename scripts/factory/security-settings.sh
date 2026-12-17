#!/usr/bin/env bash
# Turn on the security settings the factory relies on. Run once by a repository admin:
#   scripts/factory/security-settings.sh [owner/repo]
set -euo pipefail

repo="${1:-fimblee/fimblee}"

echo "Enabling secret scanning and push protection..."
gh api --method PATCH "repos/$repo" --input - <<'JSON'
{
  "security_and_analysis": {
    "secret_scanning": { "status": "enabled" },
    "secret_scanning_push_protection": { "status": "enabled" }
  }
}
JSON

echo "Enabling Dependabot alerts and security updates..."
gh api --method PUT "repos/$repo/vulnerability-alerts"
gh api --method PUT "repos/$repo/automated-security-fixes"

echo "Enabling private vulnerability reporting..."
gh api --method PUT "repos/$repo/private-vulnerability-reporting"

echo "Requiring SHA-pinned actions..."
gh api --method PUT "repos/$repo/actions/permissions" --input - <<'JSON'
{ "enabled": true, "allowed_actions": "all", "sha_pinning_required": true }
JSON

echo "Done. CodeQL runs from .github/workflows/codeql.yml, so leave code scanning default setup off."
