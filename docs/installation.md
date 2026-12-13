# Installation

## Bridge
Docker: `cp config/.env.example config/.env && docker compose -f deploy/docker-compose.yml up -d`
systemd: copy repo to `/opt/wazuh-zabbix-bridge`, create user `wzbridge`, install `deploy/systemd/wazuh-zabbix-bridge.service`.

## Wazuh manager
```bash
sudo cp integrations/wazuh/custom-zabbix-bridge /var/ossec/integrations/
sudo chown root:wazuh /var/ossec/integrations/custom-zabbix-bridge
sudo chmod 750 /var/ossec/integrations/custom-zabbix-bridge
```
Add `integrations/wazuh/ossec-snippet.xml` to `/var/ossec/etc/ossec.conf` and run `sudo systemctl restart wazuh-manager`.

## Zabbix
See [zabbix/README.md](../zabbix/README.md).
