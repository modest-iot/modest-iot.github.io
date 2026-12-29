---
title: Nano Framework overview
sidebar_position: 1
description: The released Modest IoT Arduino framework for event-driven ESP32 devices.
---

# Nano Framework

The Modest IoT Nano Framework is an Arduino C++ library for ESP32-based IoT projects. It provides reusable event, command, sensor, actuator, connectivity, and device abstractions around an asynchronous FreeRTOS engine.

## How it fits together

A `Device` coordinates its sensors and actuators. Sensors publish events; handlers route those events into commands; actuators carry out local actions. Sampling and network work run in separate background tasks, while a queue-based telemetry pipeline keeps sensor polling separate from transmission.

```text
sensor → event → device / handler → command → actuator
                         └────────→ telemetry queue → network worker
```

The library includes per-sensor sampling intervals, configurable engine settings, compile-time-filtered logging, and runtime diagnostics. Its object-oriented, mediator-based design aims to make the flow between inputs, decisions, and outputs visible in application code.

## Release and distribution

The current release identified by the ecosystem vision is **`v2.1.0`**. Nano is available through the Arduino Library Manager and PlatformIO Registry. The separately discussed native ESP-IDF component is experimental; it is not the released Arduino library.

The upstream project reports 26+ built-in parts and 28 example sketches. These are framework inventory figures, not a claim that every sensor, board, or application has been qualified on physical hardware.

## Go deeper

- [Build your first device](quick-start)
- [Browse component families and examples](components)
- [Read benchmark scope and evidence](benchmarks)
- [Canonical Nano source and documentation](https://github.com/modest-iot/modest-iot-nano-framework)
- [Upstream quick-start guide](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/quick-start.md)