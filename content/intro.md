---
slug: intro
title: Welcome to Modest IoT
sidebar_position: 1
description: An overview of the Modest IoT local-first ecosystem and where to begin.
---

# Welcome to Modest IoT

Modest IoT is an open-source ecosystem for building connected devices with clear boundaries, local behavior, and room to grow. Its released foundation is the **Nano Framework**: an event-driven Arduino library for ESP32 projects. The `miot` CLI is available as a `v0.1.0` preview; AI guidance, edge services, and companion products are planned as complementary parts of the ecosystem.

The idea is simple: devices should keep doing useful work without making a cloud connection a prerequisite. Firmware, local processing, and the tools around them should fit together instead of becoming disconnected islands.

## Start here

- **New to Nano?** Follow the [quick start](nano/quick-start) to run a small ESP32 example in simulation or on hardware.
- **Evaluating the framework?** Read the [Nano overview](nano/overview), [component guide](nano/components), and carefully scoped [benchmark notes](nano/benchmarks).
- **Looking across products?** Check the [ecosystem status](ecosystem/compatibility) and [roadmap](ecosystem/roadmap). Planned work is labeled as such.

## The ecosystem today

| Building block | Role | Current status |
| --- | --- | --- |
| Nano Framework | ESP32 application framework | Released: `v2.1.0` |
| `miot` CLI | Project scaffolding and verification | Preview released: `v0.1.0` (Phase 1 in progress) |
| AI Agent Skills | Framework guidance for coding assistants | Phase 1 roadmap |
| Edge Framework | Local aggregation and edge services | Phase 2 roadmap |
| Mobile Companion | BLE reference apps | Phase 2 roadmap |
| Robot Framework | Deterministic motion and expressive UI | Phase 3 roadmap |

Status reflects the [Ecosystem Train `2027.1`](ecosystem/compatibility), not a promise that roadmap components are available today.

## Find the source

Nano is the ecosystem's released device framework; the `miot` CLI is available as a `v0.1.0` preview. The framework's [source repository](https://github.com/modest-iot/modest-iot-nano-framework) contains the canonical README, API headers, examples, release notes, and detailed guides. The CLI's [source repository](https://github.com/modest-iot/modest-iot-cli) contains its implementation and release history. This site organizes the getting-started path and ecosystem context; when details change, the framework's own documentation remains authoritative.