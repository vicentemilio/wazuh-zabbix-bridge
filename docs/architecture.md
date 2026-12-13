# Architecture
1. Wazuh manager triggers `custom-zabbix-bridge` for alerts ≥ configured level.
2. The script POSTs the alert JSON to `POST /wazuh` with `Authorization: Bearer <token>`.
3. The bridge validates the token, filters by `MIN_RULE_LEVEL`, deduplicates by rule+agent+srcip within `DEDUP_WINDOW_SEC`.
4. It maps the alert to a compact payload and calls Zabbix `history.push` on trapper item `wazuh.alert`.
5. Zabbix triggers evaluate the JSON value and raise problems with the mapped severity.
