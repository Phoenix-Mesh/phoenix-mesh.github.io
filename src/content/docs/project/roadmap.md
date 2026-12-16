---
title: Roadmap
description: What Phoenix can do today, and the milestones that remain.
---

Phoenix follows an MVP-first plan: first a minimal but measurable Phoenix on Linux and Android
(generic tasks, capability-aware placement, workflows), then validation and benchmarking, and only
then microcontrollers and further hardening.

## Done

| Release | Date | Outcome |
| --- | --- | --- |
| v0.1.0 | Sep 2026 | IoC Core with registry, adapters and scheduler; simulated nodes |
| — | Sep 2026 | Android and Linux execute real tasks; operator console |
| v0.2.0 | Sep 2026 | Recovery, FIFO queue, all constraints enforced, separate health monitor |
| — | Oct 2026 | Admission, reservations, phase timeouts, `OFFLINE` abandonment, attempt fencing |
| v0.2.1 | Oct 2026 | Continuous integration and hardening |
| v0.3.0 | Oct 2026 | MQTT/TLS transport, validated on two Android devices and a Linux machine |
| — | Nov–Dec 2026 | Phoenix-Mesh organisation, Apache-2.0 licence, shared CI across repositories, this site |

## Next

| Milestone | Scope | Depends on |
| --- | --- | --- |
| **M1** Close validation gaps | Device evidence for duplicate task, duplicate result, authentication rejection and identity on reconnect, on Linux and Android | — |
| **M2** Generic tasks and client API | Task types beyond Monte-Carlo π (matrix multiplication, file hashing, sensor-data aggregation) with a versioned parameter schema; REST and CLI submission | — |
| **M3** Capability-aware placement | Per-class execution-time estimates from calibration runs, periodic latency probes, a per-class energy model, weight sweeps | M2 |
| **M4** Workflows | Dependent tasks of one workflow (a DAG) placed and run in order | M2 |
| **M5** Trace-based validation | Detect Strategy, Adapter/Bridge and Observer roles in Core's own execution traces | M1 |
| **M6** Benchmark | The same workloads on Phoenix, k3s, k0s and Oakestra, on one testbed | M3, M4, M5 |
| **M7** Dissemination | Paper, dissertation, final demonstration | M6 |
| *Stretch* ESP32 agent | MQTT with TLS-PSK, at least one task type | M2 |

## Known limitations today

- Monte-Carlo π is the only task type, and agents run one task at a time.
- Core keeps state in memory: node ids and queued tasks don't survive a restart.
- Latency is measured once at registration, and energy is a fixed heuristic.
- Tasks are submitted from the console. There's no client API yet.
- One control node, star topology.
- No measured comparison with container-based orchestrators yet, so no claim of lower overhead.

## Beyond the project

Persistent control-plane state; a hierarchical, multi-cluster control plane; checkpointing of long
tasks; a learned placement policy plugged in through `TaskScheduler`; energy models built from
measured power data.
