# Troubleshooting
- **401**: token in ossec.conf `<api_key>` differs from `BRIDGE_SHARED_TOKEN`.
- **502**: check `ZABBIX_API_URL`, token permissions, and that host/item exist and item type is trapper.
- **Nothing arrives**: check `/var/ossec/logs/integrations.log` and `ossec.log` on the manager.
