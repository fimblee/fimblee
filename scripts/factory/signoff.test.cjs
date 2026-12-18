const test = require('node:test');
const assert = require('node:assert/strict');
const { hasSoloSignoff } = require('./signoff.cjs');

const headSha = 'a'.repeat(40);
const signoff = body => ({
  user: { type: 'User', login: 'bas' },
  body,
});

test('accepts the exact sign-off from the configured human on the current full SHA', () => {
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${headSha}`)], headSha), true);
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${'c'.repeat(64)}`)], 'c'.repeat(64)), true);
});

test('matches the configured login case-insensitively', () => {
  assert.equal(hasSoloSignoff([{
    user: { type: 'User', login: 'Bas' },
    body: `factory-signoff ${headSha}`,
  }], headSha), true);
});

test('rejects another user, a bot, or a stale SHA', () => {
  assert.equal(hasSoloSignoff([{
    user: { type: 'User', login: 'someone-else' },
    body: `factory-signoff ${headSha}`,
  }], headSha), false);
  assert.equal(hasSoloSignoff([{
    user: { type: 'Bot', login: 'bas' },
    body: `factory-signoff ${headSha}`,
  }], headSha), false);
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${'b'.repeat(40)}`)], headSha), false);
});

test('rejects approvals, extra text, abbreviated SHAs, and malformed head SHAs', () => {
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${headSha} approved`)], headSha), false);
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${headSha.slice(0, 7)}`)], headSha), false);
  assert.equal(hasSoloSignoff([signoff(`factory-signoff ${headSha}`)], 'invalid'), false);
});

test('accepts an exact sign-off among unrelated conversation comments', () => {
  assert.equal(hasSoloSignoff([
    { user: { type: 'User', login: 'bas' }, body: 'Reviewing the changes.' },
    signoff(`factory-signoff ${headSha}`),
  ], headSha), true);
});
