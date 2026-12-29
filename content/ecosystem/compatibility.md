---
title: Ecosystem status
sidebar_position: 1
description: A status snapshot for released and roadmap Modest IoT products.
---

# Ecosystem status

This status snapshot follows the Modest IoT Ecosystem Train **`2027.1`**, dated 2026-12-29. It describes release and roadmap maturity; it is **not** a cross-component compatibility or certification matrix.

| Product | Status | Notes |
| --- | --- | --- |
| Nano Framework | **Released — `v2.1.0`** | Arduino library for ESP32; available from Arduino Library Manager and PlatformIO Registry. |
| `miot` CLI | **Phase 1 roadmap** | Planned scaffolding and verification tool. |
| AI Agent Skills | **Phase 1 roadmap** | Planned versioned framework guidance for coding assistants. |
| Edge Framework | **Phase 2 roadmap** | Planned local edge services and telemetry aggregation. |
| Mobile Companion | **Phase 2 roadmap** | Planned reference apps over a documented BLE contract. |
| Robot Framework | **Phase 3 roadmap** | Planned deterministic motion runtime and expressive interface. |

The [machine-readable status snapshot](/compatibility.json) accompanies this page. Future components are intentionally labeled as roadmap work; their mention does not imply a public release or repository.

## Compatibility is a separate question

This page tracks product status only. It does not claim that a particular hardware revision, firmware, SDK, board package, mobile app, or edge deployment has been tested together. For Nano-specific requirements and limitations, consult the [framework overview](../nano/overview), [quick start](../nano/quick-start), and the upstream release documentation.