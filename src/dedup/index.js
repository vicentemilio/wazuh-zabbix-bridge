'use strict';
class Deduplicator {
  constructor(windowSec = 300, now = () => Date.now()) {
    this.windowMs = windowSec * 1000; this.now = now; this.seen = new Map();
  }
  key(alert) {
    return `${alert.rule?.id ?? ''}|${alert.agent?.id ?? alert.agent?.name ?? ''}|${alert.data?.srcip ?? ''}`;
  }
  isDuplicate(alert) {
    const t = this.now(); const k = this.key(alert);
    for (const [kk, ts] of this.seen) if (t - ts > this.windowMs) this.seen.delete(kk);
    if (this.seen.has(k)) return true;
    this.seen.set(k, t); return false;
  }
}
module.exports = { Deduplicator };
