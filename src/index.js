'use strict';
const http = require('node:http');
const { loadConfig } = require('./config');
const { Deduplicator } = require('./dedup');
const { sendToZabbix } = require('./senders/zabbix');
const { createHandler } = require('./receivers/webhook');
const logger = require('./utils/logger');

function createServer(cfg, send = sendToZabbix) {
  return http.createServer(createHandler({ cfg, dedup: new Deduplicator(cfg.dedupWindowSec), send }));
}
if (require.main === module) {
  const cfg = loadConfig();
  createServer(cfg).listen(cfg.port, () => logger.info('bridge_started', { port: cfg.port }));
}
module.exports = { createServer };
