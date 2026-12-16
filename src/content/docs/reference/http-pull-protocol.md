---
title: HTTP pull protocol
description: The original HTTP transport, in which an agent registers, sends heartbeats, polls for work and posts results.
---

The HTTP pull transport lets a device behind NAT take part: every request goes from the device to
Core's HTTP gateway (port `8080` by default). It's the original Android transport (v0.2).
[MQTT/TLS](/reference/mqtt-protocol/) keeps the outbound-only connection and adds authentication;
prefer it on any network you don't fully trust.

## Register

`POST /register`

```json
{
  "deviceId": "android-<stable-id>",
  "displayName": "samsung-SM-S916B",
  "hardwareClass": "ANDROID",
  "architecture": "arm64-v8a",
  "cpuCores": 8,
  "memoryMb": 7072,
  "adapterType": "android",
  "capabilities": [],
  "protocolFeatures": ["attempt-id"]
}
```

Core answers with the node id it assigned. `capabilities` are scheduling tags.
`protocolFeatures` announces optional protocol behaviour: unknown names are ignored, and
registering again replaces the list.

## Heartbeat

`POST /heartbeat`

```json
{
  "deviceId": "android-...",
  "cpuUsagePercent": -1.0,
  "availableRamMb": 1878,
  "activeTasks": 0,
  "queueLength": 0,
  "networkLatencyMs": 40.0,
  "energyCostEstimate": 3.0
}
```

`-1`, or an omitted `cpuUsagePercent`, means the platform can't provide a trustworthy value.

## Poll for work

`GET /tasks/poll?deviceId=android-...`

`204 No Content` when nothing is waiting. Otherwise:

```json
{
  "taskId": "task-001",
  "type": "Monte-Carlo-Pi",
  "samples": 2000000,
  "attemptId": "3f6c1b7e-9a1d-4c52-8a0e-5d2b7f61c9aa",
  "attemptNumber": 2
}
```

`attemptId` and `attemptNumber` are sent only to agents that announced `attempt-id`.

## Start acknowledgement (optional)

`POST /tasks/started`

```json
{ "taskId": "task-001", "attemptId": "3f6c1b7e-9a1d-4c52-8a0e-5d2b7f61c9aa" }
```

Agents that never send it keep working. Core then reports the start as unacknowledged. Returns
`404 unknown_task` for a task that wasn't delivered.

## Result

`POST /results`

```json
{
  "taskId": "task-001",
  "attemptId": "3f6c1b7e-9a1d-4c52-8a0e-5d2b7f61c9aa",
  "status": "SUCCESS",
  "outputData": "Computed Monte-Carlo pi ~= 3.1417",
  "executionTimeMs": 230
}
```

A result is accepted only for the task's current, delivered attempt. A late result for an attempt
Core gave up on, or moved elsewhere, gets `404 unknown_task`.

## Attempt identity

| Agent announced | Mode | Core |
| --- | --- | --- |
| `attempt-id` | `ENFORCED` | sends `attemptId` with each task, and rejects any start or result without the right id |
| nothing | `LEGACY` | sends no extra fields, and accepts reports without an id, **unfenced** (and warns) |

`attemptId` is opaque and globally unique: echo it back unchanged. `attemptNumber` is informational
only. Start Core with `-Dphoenix.requireAttemptId=true` to refuse legacy agents
(`400 attempt_id_required`). Background: [Task lifecycle](/concepts/task-lifecycle/#attempt-fencing).

## Limits

Request bodies are limited to 64 KiB (`413` above that). This transport has no TLS, authentication
or enrollment.
