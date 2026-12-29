---
title: Components and examples
sidebar_position: 3
description: An orientation to Nano Framework component families and example projects.
---

# Components and examples

Nano provides building blocks for composing an ESP32 device rather than prescribing one application shape. Its current upstream inventory includes more than 26 built-in parts spanning the following families.

| Family | What it covers |
| --- | --- |
| Core and runtime | Device coordination, events, commands, scheduling, configuration, and diagnostics |
| Sensors | Environmental, motion, distance, analog, and digital inputs |
| Actuators | GPIO, relay, servo, display, and other local outputs |
| Connectivity | MQTT, BLE, secure transport, and gateway-facing interfaces |
| Telemetry and rules | Queued payloads, aggregation, filters, and rule-based responses |

The exact catalog, dependencies, and hardware requirements evolve with the library. Use the [canonical component list in the upstream README](https://github.com/modest-iot/modest-iot-nano-framework#components) and the [source tree](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/src) before selecting parts for a project.

## Choose an example

The upstream repository contains 28 example sketches. A useful learning path is:

1. **Start with event routing:** `StatusIndicator` introduces a timer event and a local LED action.
2. **Add input and output:** `TogglableLedDevice` and `AirConditioningDevice` demonstrate button, sensor, and actuator patterns.
3. **Explore policies:** `IntrusionDetector` and `SmartFactoryAlarm` show event aggregation and rules.
4. **Move to service integrations:** MQTT, BLE, TLS, HTTPS, and signed OTA examples require extra infrastructure or configuration.

Browse the [examples directory](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/examples) and the detailed [examples and learning guide](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/examples-guide.md). That guide documents per-example prerequisites and the boundaries of simulator coverage. A successful simulation is not evidence of physical wiring, sensor calibration, or production security.