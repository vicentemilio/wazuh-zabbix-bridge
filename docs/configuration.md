# Configuration
| Variable | Default | Description |
|---|---|---|
| BRIDGE_PORT | 8080 | Listen port |
| BRIDGE_SHARED_TOKEN | required | Token Wazuh sends as Bearer |
| ZABBIX_API_URL | required | `https://host/api_jsonrpc.php` |
| ZABBIX_API_TOKEN | required | Zabbix API token |
| ZABBIX_TARGET_HOST | wazuh-bridge | Host with the trapper item |
| ZABBIX_ITEM_KEY | wazuh.alert | Trapper item key |
| MIN_RULE_LEVEL | 7 | Ignore lower levels |
| DEDUP_WINDOW_SEC | 300 | Dedup window |
| MAX_BODY_BYTES | 1048576 | Max request size |
