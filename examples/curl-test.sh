#!/usr/bin/env bash
curl -s -X POST http://127.0.0.1:8080/wazuh \
  -H "Authorization: Bearer ${BRIDGE_SHARED_TOKEN:?set BRIDGE_SHARED_TOKEN}" \
  -H "Content-Type: application/json" \
  --data @"$(dirname "$0")/sample-wazuh-alert.json"; echo
