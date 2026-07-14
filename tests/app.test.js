// Dependency-free tests (node --test) so CI runs without installing anything.
// They cover the in-memory data helper; the vulnerable routes are exercised by the
// security tools (CodeQL), not by these unit tests.
const test = require('node:test')
const assert = require('node:assert')
const { findUserByName } = require('../src/utils/database')

test('findUserByName returns a known user', () => {
  assert.strictEqual(findUserByName('ada').email, 'ada@example.com')
})

test('findUserByName returns null for an unknown user', () => {
  assert.strictEqual(findUserByName('nobody'), null)
})
