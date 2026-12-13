'use strict';
// Wazuh rule.level (0-15) -> Zabbix severity name
function mapSeverity(level) {
  const l = Number(level);
  if (!Number.isFinite(l) || l < 0) return 'not_classified';
  if (l <= 3) return 'information';
  if (l <= 6) return 'warning';
  if (l <= 9) return 'average';
  if (l <= 12) return 'high';
  return 'disaster';
}
function toZabbixPayload(alert) {
  const rule = alert.rule || {};
  const agent = alert.agent || {};
  return {
    severity: mapSeverity(rule.level),
    level: rule.level ?? null,
    rule_id: rule.id ?? null,
    description: rule.description ?? 'Wazuh alert',
    groups: rule.groups || [],
    agent: agent.name ?? null,
    agent_ip: agent.ip ?? null,
    timestamp: alert.timestamp ?? new Date().toISOString(),
    alert_id: alert.id ?? null,
  };
}
module.exports = { mapSeverity, toZabbixPayload };
