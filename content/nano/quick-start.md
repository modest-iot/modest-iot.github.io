---
title: Quick start
sidebar_position: 2
description: Choose a simulation or hardware route to run the first Nano Framework example.
---

# Build your first device

The Nano Framework's `StatusIndicator` example is a small introduction to event-driven device behavior: a timer event is routed through a handler to toggle an external LED. Choose a browser simulation or an ESP32 board.

## Before you start

- For a physical board, install the ESP32 Arduino core **3.x or later** and use an ESP32 development board.
- For Wokwi, create an ESP32 project and add `Modest-IoT-Nano-Framework` and the `MQTT` library by 256dpi to its libraries.
- The example drives an **external LED on GPIO 27**, not the board's built-in LED.

## Route A: Try it in Wokwi

1. Create a new ESP32 project at [Wokwi](https://wokwi.com).
2. Add the framework and MQTT libraries from the project library panel.
3. Copy the `StatusIndicator` sketch and its `diagram.json` from the [upstream example](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/examples/StatusIndicator).
4. Start the simulation. The serial output should report timer events and the external LED should toggle at the configured interval.

The checked-in diagram wires the external LED. If you create a different circuit, add an LED to GPIO 27; an empty Wokwi project does not connect an LED to that pin automatically.

## Route B: Use an ESP32 board

1. Install **Modest-IoT-Nano-Framework** from the Arduino IDE Library Manager, or add it to a PlatformIO project.
2. Open the `StatusIndicator` example from the library and select your ESP32 board and serial port.
3. Connect an external LED to GPIO 27 with a suitable series resistor (the upstream guide uses 220 Ω).
4. Build and upload the sketch, then open the serial monitor at **115200 baud**.

The example's application logic uses framework-managed background tasks; it does not depend on a busy `loop()` for its event flow. Use the upstream guide for full IDE-specific instructions and the exact sketch.

## What the demo does — and does not — establish

The repeating serial messages and LED toggle show that the example's timer-to-event-to-command path is running. They do **not** certify timer precision, board-wide physical qualification, wiring safety, or production reliability.

Wokwi does not support the framework's BLE behavior; connecting to a local MQTT broker requires a paid Wokwi subscription, and simulator task scheduling can differ from hardware. See the [upstream quick-start](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/quick-start.md) and [examples learning guide](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/examples-guide.md) for details and further examples.