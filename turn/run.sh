#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created turn/.env — edit it with your public IP and credentials, then rerun."
  exit 1
fi

set -a
# shellcheck disable=SC1091
. ./.env
set +a

: "${TURN_REALM:?set TURN_REALM in turn/.env}"
: "${TURN_USER:?set TURN_USER in turn/.env}"
: "${TURN_PASSWORD:?set TURN_PASSWORD in turn/.env}"

args=(
  -n
  --log-file=stdout
  --lt-cred-mech
  --fingerprint
  --realm="$TURN_REALM"
  --user="$TURN_USER:$TURN_PASSWORD"
  --listening-port=3478
  --min-port=49160
  --max-port=49200
  --no-cli
  --no-multicast-peers
)

if [ -n "${TURN_EXTERNAL_IP:-}" ]; then
  args+=(--external-ip="$TURN_EXTERNAL_IP")
fi

if [ "${TURN_TLS:-0}" = "1" ]; then
  if [ ! -f certs/fullchain.pem ] || [ ! -f certs/privkey.pem ]; then
    echo "TURN_TLS=1 but turn/certs/fullchain.pem or privkey.pem is missing."
    exit 1
  fi
  args+=(--tls-listening-port="${TURN_TLS_PORT:-5349}" --cert=/certs/fullchain.pem --pkey=/certs/privkey.pem)
fi

docker rm -f vectorzone-turn >/dev/null 2>&1 || true
docker run -d \
  --name vectorzone-turn \
  --restart unless-stopped \
  --network host \
  -v "$PWD/certs:/certs:ro" \
  coturn/coturn:4.6.3 \
  "${args[@]}"

echo "TURN container started."
echo "UDP/TCP: turn:${TURN_EXTERNAL_IP:-<public-ip>}:3478"
if [ "${TURN_TLS:-0}" = "1" ]; then
  echo "TLS:     turns:<your-domain>:${TURN_TLS_PORT:-5349}?transport=tcp"
fi
