# Security hardening
- Put the bridge behind TLS (reverse proxy) or on an isolated management network.
- Use a long random `BRIDGE_SHARED_TOKEN` (`openssl rand -hex 32`).
- Zabbix API token with least privilege (write only on the bridge host).
- Restrict port 8080 to the Wazuh manager IP via firewall.
