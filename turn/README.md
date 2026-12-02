# Self-hosted TURN for VECTORZONE

The game uses WebRTC peer-to-peer. STUN handles most home networks, but a VPN,
strict NAT, or corporate firewall often needs a **TURN relay**. This directory
runs a small [coturn](https://github.com/coturn/coturn) server.

A TURN server needs a **publicly reachable IP address**. The best setup is a
small VPS. Running it on your home machine works only if you forward the ports
below to that machine.

## Ports

Open these on the host/firewall:

| Port | Protocol | Purpose |
|---|---|---|
| `3478` | UDP + TCP | TURN/STUN |
| `5349` | UDP + TCP | TURN over TLS (optional) |
| `49160–49200` | UDP | relay allocation range |

If your provider blocks `3478`, set `TURN_TLS_PORT=443` and use a valid TLS
certificate; then `turns:<domain>:443?transport=tcp` can pass many VPN/firewall
setups.

## Start

```bash
cd turn
cp .env.example .env
# edit TURN_EXTERNAL_IP, TURN_USER, TURN_PASSWORD
./run.sh
```

For TLS:

1. Point a DNS name at the TURN host.
2. Put `fullchain.pem` and `privkey.pem` in `turn/certs/`.
3. Set `TURN_TLS=1` (and optionally `TURN_TLS_PORT=443`) in `turn/.env`.
4. Rerun `./run.sh`.

## Use it in the game

On the host start menu, open **TURN / RELAY (OPTIONAL)** and enter:

```text
TURN URL: turns:turn.example.com:5349?transport=tcp
USER:     vz
PASS:     <the password from turn/.env>
```

Multiple URLs can be comma-separated, for example:

```text
turn:turn.example.com:3478?transport=udp,turns:turn.example.com:5349?transport=tcp
```

Host the room normally. The TURN settings are copied into the join link and QR,
so guests use the same relay.

To force relay for testing, add `&relay=1` to both host and guest URLs. The HUD
should show `RELAY`.

## Notes

- Static TURN credentials are convenient for a friends game, but they are
  shared in the join link/QR. Use a long random password and rotate it if the
  link leaks.
- TURN relays encrypted DTLS metadata, not the game payload.
- This is intentionally small: no TURN REST API, no account system, no
  multi-region deployment.
