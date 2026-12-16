---
title: Repositories
description: The repositories of the Phoenix-Mesh organisation and what each one holds.
---

Everything is open source under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)
in the [Phoenix-Mesh](https://github.com/Phoenix-Mesh) organisation.

| Repository | Holds | Language | Latest release |
| --- | --- | --- | --- |
| [`phoenix`](https://github.com/Phoenix-Mesh/phoenix) | Phoenix Core, broker configuration (`deploy/mosquitto`), the protocol specifications, the Python reference agent | Java 21 | v0.3.0 |
| [`phoenix-android-agent`](https://github.com/Phoenix-Mesh/phoenix-android-agent) | The Android agent and its device-validation runbook | Kotlin | v0.3.0 |
| [`phoenix-linux-agent`](https://github.com/Phoenix-Mesh/phoenix-linux-agent) | The Linux agent, its systemd unit and its validation runbook | Java | v0.3.0 |
| [`phoenix-mesh.github.io`](https://github.com/Phoenix-Mesh/phoenix-mesh.github.io) | This site | Astro / Starlight | — |

Each agent releases independently of Core. The protocol version, not the release number, decides
which agents work with which Core: see the agents' compatibility tables, for example the
[Linux agent's](/reference/linux-agent/#compatibility).

## Validation runbooks

The step-by-step scenario matrices used to validate the agents on real devices stay in the agent
repositories, next to the code they test:

- Android: [`docs/mqtt-tls-device-validation.md`](https://github.com/Phoenix-Mesh/phoenix-android-agent/blob/main/docs/mqtt-tls-device-validation.md) (13 scenarios)
- Linux: [`docs/mqtt-tls-validation.md`](https://github.com/Phoenix-Mesh/phoenix-linux-agent/blob/main/docs/mqtt-tls-validation.md) (14 scenarios, with recorded results)

## What lives where

| If you want to change… | Open a PR in |
| --- | --- |
| Scheduling, lifecycle, transports, the console | `phoenix` |
| The MQTT or HTTP protocol | `phoenix` first (spec, then implementation), then the agents |
| Broker configuration or the certificate scripts | `phoenix` (`deploy/mosquitto`) |
| The Android or Linux agent | that agent's repository |
| A guide, troubleshooting entry or concept page on this site | `phoenix-mesh.github.io` |
| A protocol page or changelog on this site | the code repository it's synced from (each page says which) |
