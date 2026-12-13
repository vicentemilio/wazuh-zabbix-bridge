# wazuh-zabbix-bridge

[![CI](https://github.com/vicentemilio/wazuh-zabbix-bridge/actions/workflows/ci.yml/badge.svg)](https://github.com/vicentemilio/wazuh-zabbix-bridge/actions/workflows/ci.yml)
[![Security](https://github.com/vicentemilio/wazuh-zabbix-bridge/actions/workflows/security.yml/badge.svg)](https://github.com/vicentemilio/wazuh-zabbix-bridge/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Open source bridge that forwards **Wazuh** security alerts to **Zabbix**, so SOC and NOC teams see security and infrastructure problems in one place.

```
Wazuh manager --(custom integration, JSON + Bearer token)--> bridge --(Zabbix API history.push)--> trapper item --> triggers
```

## Features
- Webhook receiver with constant-time token check and body size limit
- Wazuh `rule.level` → Zabbix severity mapping
- Minimum level filter and time-window deduplication
- Zero runtime dependencies (Node.js 20+)
- Docker, docker-compose and systemd deployment
- Structured JSON logs

## Quick start
```bash
git clone https://github.com/vicentemilio/wazuh-zabbix-bridge.git && cd wazuh-zabbix-bridge
cp config/.env.example config/.env   # edit values
set -a; . config/.env; set +a
npm start
./examples/curl-test.sh
```
Then configure [Zabbix](zabbix/README.md) and the [Wazuh integration](docs/installation.md).

## Severity mapping
| Wazuh level | Zabbix severity |
|---|---|
| 0–3 | Information |
| 4–6 | Warning |
| 7–9 | Average |
| 10–12 | High |
| 13–15 | Disaster |

## Compatibility
Wazuh 4.x · Zabbix 7.0+ (uses `history.push`) · Node.js 20/22

## Roadmap
See [issues](https://github.com/vicentemilio/wazuh-zabbix-bridge/issues). Planned: configurable mapping file, zabbix_sender fallback, Prometheus metrics, retry queue, Zabbix template export.

## Contributing
PRs welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License
[MIT](LICENSE)
