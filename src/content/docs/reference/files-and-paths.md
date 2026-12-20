---
title: Files and paths
description: Where Phoenix, the broker and the agents keep their configuration, certificates and secrets.
---

## On the control node

### Broker

| Path | What | Mode |
| --- | --- | --- |
| `/etc/mosquitto/mosquitto.conf` | The distribution's main file. Must contain `include_dir /etc/mosquitto/conf.d` (add it on Arch). | |
| `/etc/mosquitto/conf.d/phoenix.conf` | Phoenix's broker configuration, copied from `deploy/mosquitto/mosquitto.conf` | |
| `/etc/mosquitto/phoenix/acl` | Topic permissions | `0600` |
| `/etc/mosquitto/phoenix/passwd` | Broker accounts (user name and password hash) | `0600` |
| `/etc/mosquitto/phoenix/certs/` | Certificate directory | `0700` |
| `…/certs/ca.pem` | CA certificate. Every device gets a copy. | `0644` |
| `…/certs/ca.key` | CA private key. Needed only to issue certificates. Move it offline when stable. | `0600` |
| `…/certs/server.pem`, `server.key` | The broker's certificate and key | `0644`, `0600` |
| `…/certs/server.pem.<timestamp>.bak` | Earlier broker certificates, kept by `renew-server-cert.sh` | |
| `…/certs/core.pem`, `core.key`, `core.p12`, `core.p12.password` | Core's client certificate, for brokers that require one | `0600` for secrets |
| `/var/lib/mosquitto/` | Broker persistence | |

### Core

| Path | What |
| --- | --- |
| `~/.phoenix/` | Private directory for local secrets (`0700`) |
| `~/.phoenix/core-broker-password` | Core's broker password (`0600`) |
| `~/.phoenix/enrollment-token` | Token devices must present (`0600`). Read at startup. |
| `~/.phoenix/ca.pem` | A copy of the CA certificate to hand to devices |
| `build/install/phoenix/bin/phoenix` | Launcher after `./gradlew installDist` |
| `phoenix-<version>/bin/phoenix` | Launcher in the release zip |
| wherever `phoenix.eventLog` points | The [event log](/reference/event-log/), JSON Lines, appended to |

As a systemd service (`deploy/systemd/phoenix-core.service`):

| Path | What |
| --- | --- |
| `/opt/phoenix-core/` | The `installDist` build (`bin/phoenix`, `lib/`) |
| `/etc/phoenix-core/` | `broker-password`, `enrollment-token` (group `phoenix`, `0640`) |
| `/var/lib/phoenix-core/events.jsonl` | The service's event log |
| `/etc/systemd/system/phoenix-core.service` | The unit |

### Core repository

| Path | What |
| --- | --- |
| `deploy/mosquitto/` | Broker configuration, ACL and the `gen-certs.sh`, `renew-server-cert.sh` and `add-device.sh` scripts |
| `deploy/systemd/phoenix-core.service` | Example unit for headless Core |
| `docs/event-log.md` | The event log format ([on this site](/reference/event-log/)) |
| `docs/mqtt-agent-protocol.md` | The MQTT/TLS protocol ([on this site](/reference/mqtt-protocol/)) |
| `docs/linux-agent-protocol.md` | The HTTP push protocol ([on this site](/reference/http-push-protocol/)) |
| `agents/python/` | Python reference agent |

## On a Linux device

| Path | What |
| --- | --- |
| `~/.phoenix_linux_device_id` | The device id (default `--device-id-file`) |
| `~/.phoenix/ca.pem` | The broker's CA certificate |
| `~/.phoenix/broker-password` | This device's broker password (`0600`) |
| `~/.phoenix/enrollment-token` | Core's enrollment token (`0600`) |

As a systemd service:

| Path | What |
| --- | --- |
| `/opt/phoenix-linux-agent/phoenix-linux-agent.jar` | The jar |
| `/etc/phoenix-linux-agent/` | `ca.pem`, `broker-password`, `enrollment-token` (group `phoenix`, `0640`) |
| `/var/lib/phoenix-linux-agent/device-id` | The service's own device id |
| `/etc/systemd/system/phoenix-linux-agent.service` | The unit |

## On an Android device

| Where | What |
| --- | --- |
| App-private storage | Device id, broker password, enrollment token, the chosen CA |
| `Download/ca.pem` (or anywhere) | The CA file you pick in the app. It can be deleted after it's chosen. |
