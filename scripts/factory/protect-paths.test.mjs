import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decide } from './protect-paths.mjs';

const cwd = '/workspace';
const env = {};

test('denies edits to protected files, relative and absolute', () => {
  for (const p of ['.github/workflows/ci.yml', 'AGENTS.md', '/workspace/docs/factory/README.md', 'curriculum/LICENSE.md', 'package.json']) {
    const d = decide({ toolName: 'edit', toolArgs: { path: p }, cwd }, env);
    assert.equal(d?.permissionDecision, 'deny', p);
  }
});

test('allows edits to lesson files', () => {
  assert.equal(decide({ toolName: 'create', toolArgs: { path: 'curriculum/lesson-2.md' }, cwd }, env), null);
  assert.equal(decide({ toolName: 'edit', toolArgs: JSON.stringify({ path: '/workspace/curriculum/hello-fimblee-spec.md' }), cwd }, env), null);
});

test('denies shell writes to protected paths but allows reads', () => {
  assert.equal(decide({ toolName: 'bash', toolArgs: { command: 'echo x >> AGENTS.md' }, cwd }, env)?.permissionDecision, 'deny');
  assert.equal(decide({ toolName: 'bash', toolArgs: { command: "sed -i 's/a/b/' .github/CODEOWNERS" }, cwd }, env)?.permissionDecision, 'deny');
  assert.equal(decide({ toolName: 'bash', toolArgs: { command: 'cat AGENTS.md' }, cwd }, env), null);
  assert.equal(decide({ toolName: 'bash', toolArgs: { command: 'npx markdownlint-cli2 "**/*.md"' }, cwd }, env), null);
});

test('human override via FIMBLEE_ALLOW_PROTECTED', () => {
  assert.equal(decide({ toolName: 'edit', toolArgs: { path: 'AGENTS.md' }, cwd }, { FIMBLEE_ALLOW_PROTECTED: '1' }), null);
});

test('supports the VS Code compatible payload', () => {
  assert.equal(decide({ tool_name: 'edit', tool_input: { file_path: '.github/hooks/x.json' }, cwd }, env)?.permissionDecision, 'deny');
});
