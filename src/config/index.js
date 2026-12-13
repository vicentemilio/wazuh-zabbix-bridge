'use strict';
function required(env, key) {
  const v = env[key];
  if (!v) throw new Error(`Missing required environment variable: ${key}`);
  return v;
}
function loadConfig(env = process.env) {
  return {
    port: Number(env.BRIDGE_PORT || 8080),
    sharedToken: required(env, 'BRIDGE_SHARED_TOKEN'),
    zabbixUrl: required(env, 'ZABBIX_API_URL'),
    zabbixToken: required(env, 'ZABBIX_API_TOKEN'),
    zabbixHost: env.ZABBIX_TARGET_HOST || 'wazuh-bridge',
    zabbixItemKey: env.ZABBIX_ITEM_KEY || 'wazuh.alert',
    minRuleLevel: Number(env.MIN_RULE_LEVEL || 7),
    dedupWindowSec: Number(env.DEDUP_WINDOW_SEC || 300),
    maxBodyBytes: Number(env.MAX_BODY_BYTES || 1048576),
  };
}
module.exports = { loadConfig };
