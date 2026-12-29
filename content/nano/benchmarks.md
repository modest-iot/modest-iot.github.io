---
title: Benchmarks and evidence
sidebar_position: 4
description: What Nano Framework resource and validation reports do and do not measure.
---

# Benchmarks and evidence

The upstream benchmark document is an evidence summary, **not** a controlled physical-device performance comparison. Read its methodology alongside the numbers before using them to size a device.

## Published scope

The report includes whole-sketch compiler size output for three reference sketches on ESP32 using Arduino core 4.0.0, with v2.0.0 and v2.1.0 results. Those images include the sketch, framework, board core, and dependencies; they do not isolate framework-only flash or RAM. Historical v1.3.0 estimates are retained for context and are not controlled release-to-release comparisons.

## Important limits

- No physical-device latency, boot-time, runtime-heap, or power measurements are claimed.
- Host tests exercise software behavior; they do not measure ESP32 timing or qualify target hardware.
- Wokwi scenarios cover simulator paths only. They do not validate physical wiring, sensor calibration, electrical safety, or mechanical behavior.
- A reported build size is specific to its sketch, toolchain, board configuration, and dependencies.

The upstream project describes v2.1.0 as software-ready while deferring broader physical ESP32 qualification. Treat these reports as scoped evidence, not a blanket production-readiness guarantee.

## Sources

- [Upstream benchmark table and methodology](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/benchmarks.md)
- [Upstream coverage report](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/coverage.md)
- [Nano Framework releases](https://github.com/modest-iot/modest-iot-nano-framework/releases)