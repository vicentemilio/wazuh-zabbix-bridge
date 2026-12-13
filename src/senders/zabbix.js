'use strict';
// Uses Zabbix API history.push (Zabbix 7.0+) to send values to a trapper item.
async function sendToZabbix(cfg, payload, fetchImpl = fetch) {
  const body = {
    jsonrpc: '2.0', method: 'history.push', id: 1,
    params: [{ host: cfg.zabbixHost, key: cfg.zabbixItemKey, value: JSON.stringify(payload) }],
  };
  const res = await fetchImpl(cfg.zabbixUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json-rpc', Authorization: `Bearer ${cfg.zabbixToken}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Zabbix HTTP ${res.status}`);
  const json = await res.json();
  if (json.error) throw new Error(`Zabbix API error: ${json.error.data || json.error.message}`);
  return json.result;
}
module.exports = { sendToZabbix };
