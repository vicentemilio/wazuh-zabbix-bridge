# Zabbix setup (7.0+)

1. Create host `wazuh-bridge` (Data collection → Hosts).
2. Add item: Type **Zabbix trapper**, key `wazuh.alert`, type of information **Text**.
3. Create an API token (Users → API tokens) for a user with write permission on that host only.
4. Example triggers (expression):
   - High: `find(/wazuh-bridge/wazuh.alert,,"like","\"severity\":\"high\"")=1`
   - Disaster: `find(/wazuh-bridge/wazuh.alert,,"like","\"severity\":\"disaster\"")=1`
