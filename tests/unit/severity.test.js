const test = require('node:test'); const assert = require('node:assert');
const { mapSeverity, toZabbixPayload } = require('../../src/mappers/severity');
test('maps wazuh levels to zabbix severities', () => {
  assert.equal(mapSeverity(2), 'information'); assert.equal(mapSeverity(5), 'warning');
  assert.equal(mapSeverity(8), 'average'); assert.equal(mapSeverity(12), 'high');
  assert.equal(mapSeverity(15), 'disaster'); assert.equal(mapSeverity('x'), 'not_classified');
});
test('builds payload from alert', () => {
  const p = toZabbixPayload(require('../fixtures/alert-high.json'));
  assert.equal(p.severity, 'high'); assert.equal(p.rule_id, '5712'); assert.equal(p.agent, 'lab-linux-01');
});
