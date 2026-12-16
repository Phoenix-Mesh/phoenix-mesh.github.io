---
title: Android app
description: Fields, states and storage of the Phoenix Android agent.
---

Package `com.phoenix.agent`. Runs on Android 5.0 (API 21) and later, targets API 37. Version
0.3.0.

## Device card

| Shown | Meaning |
| --- | --- |
| Model, Android version, API level, ABI, CPU cores | Reported to Core at registration |
| **Node identity** | The device id, e.g. `android-ad81eef1-…`. Generated once and kept in app storage. A new one is created after uninstalling or clearing app data. |
| **Phoenix node …** | The node id Core assigned, once registered |
| CPU cores, total RAM | From the device |

## Transport fields

### MQTT/TLS

| Field | Value |
| --- | --- |
| Broker | `ssl://host:port`. A bare `host` or `host:port` also works, and the port defaults to 8883. The host must be in the broker certificate. |
| Broker user name | Shown, not editable: it is the device id |
| Broker password | From `add-device.sh` for this device id |
| Enrollment token | Core's token, if Core uses one |
| Choose broker CA certificate (ca.pem) | The CA to trust for this connection only. Nothing is installed device-wide. Long-press to clear and trust the platform store again. |
| Validation hold | Seconds each task waits after it starts, for interruption tests. `0` normally. Reset to `0` on every app start. |

### HTTP (v0.2)

| Field | Value |
| --- | --- |
| Core address | `http://<control node>:8080` |

## States shown

| Title | Meaning |
| --- | --- |
| CONNECTING | Registering with Core |
| READY FOR TASKS | Registered. Core can dispatch work here. |
| HOLDING (VALIDATION) | A task is waiting out the validation hold |
| TASK COMPLETE | The last task succeeded |
| CHECK MQTT SETTINGS | A field is missing or invalid |
| CA CERTIFICATE REJECTED | The chosen file isn't a usable CA certificate |
| CONNECTION FAILED | The connection was refused. The events list says why. |

The status badge shows **this device's connection** (connected, connection issue, disconnected).
Node health (`ONLINE`, `DEGRADED`, `OFFLINE`) is decided by Core and shown there.

## Behaviour

- Keeps the screen on while connected, so Android doesn't suspend the agent.
- Heartbeat every 5 seconds: available memory, active tasks, queue, latency and an energy estimate
  (6.0). CPU usage is reported as unknown (`-1`) because Android doesn't expose it.
- Verifies the broker's host name on every Android version, with TLS 1.2 or later.
- Plain `tcp://` is refused unless the broker is on the phone itself.
- The password and token live in app-private storage and are excluded from backups and device
  transfers. They aren't encrypted beyond Android's app sandbox.
