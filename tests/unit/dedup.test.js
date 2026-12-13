const test = require('node:test'); const assert = require('node:assert');
const { Deduplicator } = require('../../src/dedup');
test('suppresses duplicates inside window and expires after', () => {
  let t = 0; const d = new Deduplicator(60, () => t);
  const a = { rule: { id: '1' }, agent: { id: '001' } };
  assert.equal(d.isDuplicate(a), false); assert.equal(d.isDuplicate(a), true);
  t = 61000; assert.equal(d.isDuplicate(a), false);
});
