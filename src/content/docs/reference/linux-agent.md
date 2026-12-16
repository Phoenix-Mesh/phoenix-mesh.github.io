---
title: Linux agent options
description: Command line, options, exit codes, telemetry and limits of the Phoenix Linux agent.
---

```text
java -jar phoenix-linux-agent-<version>.jar --broker URI [options]          MQTT/TLS
java -jar phoenix-linux-agent-<version>.jar [CORE_URL] [CALLBACK_PORT]     HTTP push (v0.2)
java -jar phoenix-linux-agent-<version>.jar --print-device-id | --version | --help
```

Runs on Java 11 or later. Building it needs JDK 17 or later.

## MQTT/TLS options

| Option | Meaning | Default |
| --- | --- | --- |
| `--broker URI` | `host`, `host:port`, `ssl://host:port` or `mqtts://host:port`. The host must be in the broker certificate. | port `8883` |
| `--ca FILE` | CA certificate(s) the broker certificate is signed with (PEM). Exactly these are trusted. | the Java runtime's CA store |
| `--password-file FILE` | Broker password, or the `PHOENIX_MQTT_PASSWORD` environment variable | required |
| `--enrollment-token-file FILE` | Core's enrollment token, or `PHOENIX_MQTT_ENROLLMENT_TOKEN` | none |
| `--device-id-file FILE` | Where the device id is kept | `~/.phoenix_linux_device_id` |
| `--display-name NAME` | Node name shown by Core | the host name |
| `--capability TAG` | Scheduling tag announced at registration. Repeatable. | none |
| `--topic-prefix PREFIX` | Must match Core's `phoenix.mqtt.topicPrefix` | `phoenix` |
| `--validation-hold SECONDS` | Validation runs only: each task waits this long after it started (0–300) | `0` |

Plain `tcp://` is accepted only for a broker on the same machine.

## HTTP push arguments

| Argument | Meaning | Default |
| --- | --- | --- |
| `CORE_URL` | Core's HTTP gateway, as reachable from this machine | `http://127.0.0.1:8080` |
| `CALLBACK_PORT` | Port this agent listens on for tasks Core pushes | `9090` |

## Exit codes

| Code | When |
| --- | --- |
| `0` | Stopped with <kbd>Ctrl</kbd>+<kbd>C</kbd> or `SIGTERM` |
| `1` | Gave up: refused credentials, untrusted broker certificate, or registration refused by Core |
| `2` | Unusable options |

## What it reports

Every 5 seconds: CPU usage and available memory from `/proc`, active tasks and queue length, network
latency (the registration round trip) and an energy estimate (a fixed heuristic of 4.5).

## Limits

- One task at a time. `Monte-Carlo-Pi` is the only workload.
- Handled attempt ids are kept in memory, so duplicate suppression doesn't survive an agent restart.
  Core still ignores a second result.
- HTTP push: start Core first, restart the agent after Core restarts. The callback endpoint is plain
  HTTP without authentication.

## Compatibility

| Agent | Phoenix Core | Transports |
| --- | --- | --- |
| v0.3.0 | v0.3.x (MQTT/TLS) | MQTT/TLS (protocol v1), HTTP push |
| v0.3.0 | v0.2.0, v0.2.1 | HTTP push |
| v0.2.1 | v0.2.0, v0.2.1 | HTTP push |
