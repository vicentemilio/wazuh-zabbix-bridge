const test = require('node:test'); const assert = require('node:assert');
const { createServer } = require('../../src/index');
const alert = require('../fixtures/alert-high.json');
const cfg = { port: 0, sharedToken: 't0k', zabbixUrl: 'http://x', zabbixToken: 'z', zabbixHost: 'h', zabbixItemKey: 'k', minRuleLevel: 7, dedupWindowSec: 300, maxBodyBytes: 10000 };
async function withServer(send, fn) {
  const s = createServer(cfg, send); await new Promise(r => s.listen(0, r));
  try { await fn(`http://127.0.0.1:${s.address().port}`); } finally { s.close(); }
}
const post = (u, body, token = 't0k') => fetch(`${u}/wazuh`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
test('healthz', () => withServer(async () => {}, async u => assert.equal((await fetch(`${u}/healthz`)).status, 200)));
test('rejects bad token', () => withServer(async () => {}, async u => assert.equal((await post(u, alert, 'bad')).status, 401)));
test('forwards then dedups', () => { const sent = []; return withServer(async (c, p) => sent.push(p), async u => {
  assert.equal((await post(u, alert)).status, 200); assert.equal((await post(u, alert)).status, 202); assert.equal(sent.length, 1);
}); });
test('ignores low level', () => withServer(async () => {}, async u => assert.equal((await post(u, { ...alert, rule: { ...alert.rule, level: 3 } })).status, 202)));
test('502 when zabbix fails', () => withServer(async () => { throw new Error('down'); }, async u => assert.equal((await post(u, { ...alert, rule: { ...alert.rule, id: '999' } })).status, 502)));
