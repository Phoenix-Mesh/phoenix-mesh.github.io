---
title: Core configuration
description: Every Phoenix Core setting, with its default and meaning.
---

All settings are JVM system properties. Pass them through `JAVA_OPTS` to the launcher, or as `-D`
options to `./gradlew run`, which forwards every `-Dphoenix.*` property:

```bash
env JAVA_OPTS="-Dphoenix.advertiseAddress=192.168.1.20 -Dphoenix.port=8080" ./build/install/phoenix/bin/phoenix
```

Invalid values stop Core at startup with a message naming the property.

## General

| Property | Default | Meaning |
| --- | --- | --- |
| `phoenix.advertiseAddress` | `127.0.0.1` | Address shown in the console for agents to connect to |
| `phoenix.port` | `8080` | Port of the node-agent HTTP gateway |
| `phoenix.deliveryTimeoutSeconds` | `60` | Maximum time a task may wait for its node to take it |
| `phoenix.taskTimeoutSeconds` | `12` | Maximum time after delivery for a result |
| `phoenix.contactLivenessSeconds` | `15` | How recently a pull node must have polled to count as in contact |
| `phoenix.maxAttempts` | `3` | Nodes one placement cycle may try (at least 1) |
| `phoenix.noNodeWaitSeconds` | `60` | How long a task may wait with no eligible node (positive) |
| `phoenix.maxRecoveryCycles` | `3` | Failed-attempt cycles before a task is given up (at least 1) |
| `phoenix.requireAttemptId` | `false` | Refuse registration of HTTP agents that don't announce `attempt-id` |

What the timeouts and budgets do: [Task lifecycle](/concepts/task-lifecycle/).

## Console and event log

| Property | Default | Meaning |
| --- | --- | --- |
| `phoenix.console` | `true` | `false` runs Core [without its console](/guides/run-core/#without-the-console-headless): log lines go to standard output with a UTC timestamp, and Core runs until `SIGTERM` or `SIGINT`. Anything other than `true` or `false` is rejected. |
| `phoenix.eventLog` | (off) | File to append the [event log](/reference/event-log/) to, as JSON Lines. Its directory is created if needed. |
| `phoenix.eventLog.heartbeatEvery` | `0` | Record every n-th heartbeat of each node as a `node.heartbeat` event; `0` records none |
| `phoenix.eventLog.queueCapacity` | `8192` | Events that may wait to be written; beyond that, new events are dropped and counted in `log.dropped` |

The event log is independent of the console's **EVENTS** panel, which shows Core's log lines and is
unchanged.

## MQTT/TLS transport

Off unless `phoenix.mqtt.url` is set.

| Property | Default | Meaning |
| --- | --- | --- |
| `phoenix.mqtt.url` | (off) | `tcp://127.0.0.1:1883` for a broker on this machine, or `ssl://host:8883` |
| `phoenix.mqtt.allowInsecure` | `false` | Allow `tcp://` to a broker that isn't on this machine |
| `phoenix.mqtt.clientId` | `phoenix-core` | Core's MQTT client id |
| `phoenix.mqtt.topicPrefix` | `phoenix` | First level of the topic namespace (`phoenix/v1/...`) |
| `phoenix.mqtt.username` | (none) | Broker user name |
| `phoenix.mqtt.passwordFile` | (none) | File with the broker password (or `PHOENIX_MQTT_PASSWORD`) |
| `phoenix.mqtt.tls.caFile` | JDK trust store | PEM CA certificate(s) for the broker |
| `phoenix.mqtt.tls.verifyHostname` | `true` | Require the broker certificate to match the host name (`true` or `false`; anything else is rejected) |
| `phoenix.mqtt.tls.keyStore` | (none) | PKCS#12 client certificate for brokers that require one (`core.p12` from `gen-certs.sh`) |
| `phoenix.mqtt.tls.keyStorePasswordFile` | (none) | Its password (or `PHOENIX_MQTT_KEYSTORE_PASSWORD`) |
| `phoenix.mqtt.enrollmentTokenFile` | (none) | Token devices must present to register (or `PHOENIX_MQTT_ENROLLMENT_TOKEN`). At least 16 characters. Without one, enrollment is open and Core warns. |
| `phoenix.mqtt.keepAliveSeconds` | `30` | MQTT keep-alive |
| `phoenix.mqtt.connectTimeoutSeconds` | `10` | Timeout of one connection attempt |
| `phoenix.mqtt.heartbeatIntervalSeconds` | `5` | Heartbeat interval Core advises devices to use |

Secrets are read from files or environment variables, never from `-D` properties, which every user
on the machine can see in the process list.

### Broker on another machine

Use TLS from Core as well:

```bash
-Dphoenix.mqtt.url=ssl://broker.lan:8883 -Dphoenix.mqtt.tls.caFile=/path/to/ca.pem
```

For a broker that requires client certificates, add
`-Dphoenix.mqtt.tls.keyStore=…/core.p12` and `-Dphoenix.mqtt.tls.keyStorePasswordFile=…/core.p12.password`.

## Limits

- Request bodies on every HTTP endpoint and MQTT message are limited to 64 KiB (`413` over HTTP).
- Node health thresholds are fixed: `DEGRADED` after 20 s and `OFFLINE` after 60 s without a
  heartbeat.
