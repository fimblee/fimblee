#!/usr/bin/env node
// preToolUse hook: deny agent edits to protected paths (see docs/factory/README.md#protected-paths).
// Best effort only: hook timeouts fail open, so CODEOWNERS, the ruleset and factory-gate are the real boundary.
// Humans running Copilot CLI locally can set FIMBLEE_ALLOW_PROTECTED=1 to edit factory files on purpose.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO_ROOT = fileURLToPath(new URL('../../', import.meta.url));

export const PROTECTED = [
  /^\.github\//,
  /^AGENTS\.md$/,
  /^CHARTER\.md$/,
  /^docs\/factory\//,
  /^scripts\/factory\//,
  /^LICENSE$/,
  /^curriculum\/LICENSE\.md$/,
  /(^|\/)package\.json$/,
  /(^|\/)package-lock\.json$/,
];

const PROTECTED_IN_COMMANDS = ['.github/', 'AGENTS.md', 'CHARTER.md', 'docs/factory', 'scripts/factory', 'LICENSE', 'package.json', 'package-lock.json'];
const WRITE_HINTS = /(>|\btee\b|\bsed\s+-i|\bmv\b|\brm\b|\bcp\b|\btruncate\b|\bchmod\b|\bgit\s+(rm|mv|checkout|restore)\b|\bperl\s+-i|\bpatch\b|\bln\b)/;

export function isProtected(filePath, cwd) {
  if (!filePath) return false;
  const rel = path.relative(REPO_ROOT, path.resolve(cwd, filePath));
  if (rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return false;
  const posix = rel.split(path.sep).join('/');
  return PROTECTED.some(re => re.test(posix));
}

export function decide(input, env = process.env) {
  if (env.FIMBLEE_ALLOW_PROTECTED === '1') return null;
  const toolName = input.toolName ?? input.tool_name;
  let args = input.toolArgs ?? input.tool_input ?? {};
  if (typeof args === 'string') {
    try { args = JSON.parse(args); } catch { args = { command: args }; }
  }
  const cwd = input.cwd || process.cwd();
  const deny = reason => ({
    permissionDecision: 'deny',
    permissionDecisionReason: `${reason} Protected paths need a human. Comment what you need, add the needs-human label and stop (see AGENTS.md).`,
  });

  if (toolName === 'create' || toolName === 'edit') {
    const target = args.path ?? args.file_path ?? args.filePath;
    if (isProtected(target, cwd)) return deny(`Editing ${target} is not allowed.`);
  }
  if (toolName === 'bash') {
    const command = String(args.command ?? '');
    if (WRITE_HINTS.test(command) && PROTECTED_IN_COMMANDS.some(p => command.includes(p))) {
      return deny('This shell command looks like it changes a protected path.');
    }
  }
  return null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const raw = readFileSync(0, 'utf8');
  const decision = decide(raw.trim() ? JSON.parse(raw) : {});
  if (decision) process.stdout.write(JSON.stringify(decision));
}
