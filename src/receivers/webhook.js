'use strict';
const crypto = require('node:crypto');
const { toZabbixPayload } = require('../mappers/severity');
const logger = require('../utils/logger');

function safeEqual(a, b) {
  const x = Buffer.from(String(a)); const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function createHandler({ cfg, dedup, send }) {
  return async (req, res) => {
    const reply = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
    if (req.method === 'GET' && req.url === '/healthz') return reply(200, { status: 'ok' });
    if (req.method !== 'POST' || req.url !== '/wazuh') return reply(404, { error: 'not_found' });
    const auth = req.headers.authorization || '';
    if (!safeEqual(auth, `Bearer ${cfg.sharedToken}`)) return reply(401, { error: 'unauthorized' });
    let size = 0; const chunks = [];
    for await (const c of req) { size += c.length; if (size > cfg.maxBodyBytes) return reply(413, { error: 'payload_too_large' }); chunks.push(c); }
    let alert;
    try { alert = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return reply(400, { error: 'invalid_json' }); }
    const level = Number(alert?.rule?.level ?? -1);
    if (level < cfg.minRuleLevel) return reply(202, { status: 'ignored', reason: 'below_min_level' });
    if (dedup.isDuplicate(alert)) return reply(202, { status: 'ignored', reason: 'duplicate' });
    try {
      await send(cfg, toZabbixPayload(alert));
      logger.info('alert_forwarded', { rule_id: alert.rule?.id, level });
      return reply(200, { status: 'forwarded' });
    } catch (err) {
      logger.error('forward_failed', { error: err.message });
      return reply(502, { error: 'zabbix_unavailable' });
    }
  };
}
module.exports = { createHandler, safeEqual };
