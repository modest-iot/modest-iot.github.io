---
title: Componentes y ejemplos
sidebar_position: 3
description: Orientación sobre las familias de componentes y proyectos de ejemplo de Nano Framework.
---

# Componentes y ejemplos

Nano ofrece bloques de construcción para componer un dispositivo ESP32, en lugar de imponer una única forma de aplicación. El inventario upstream actual incluye más de 26 componentes integrados que abarcan estas familias.

| Familia | Qué incluye |
| --- | --- |
| Núcleo y entorno de ejecución | Coordinación de dispositivos, eventos, comandos, programación, configuración y diagnósticos |
| Sensores | Entradas ambientales, de movimiento, distancia, analógicas y digitales |
| Actuadores | GPIO, relés, servos, pantallas y otras salidas locales |
| Conectividad | MQTT, BLE, transporte seguro e interfaces para pasarelas |
| Telemetría y reglas | Cargas en cola, agregación, filtros y respuestas basadas en reglas |

El catálogo exacto, las dependencias y los requisitos de hardware evolucionan con la biblioteca. Consulta la [lista canónica de componentes en el README upstream](https://github.com/modest-iot/modest-iot-nano-framework#components) y el [árbol de código fuente](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/src) antes de elegir componentes para un proyecto.

## Elige un ejemplo

El repositorio upstream contiene 28 ejemplos. Un recorrido útil para aprender es:

1. **Empieza con el enrutamiento de eventos:** `StatusIndicator` presenta un evento de temporizador y una acción local sobre un LED.
2. **Añade entradas y salidas:** `TogglableLedDevice` y `AirConditioningDevice` muestran patrones de botones, sensores y actuadores.
3. **Explora políticas:** `IntrusionDetector` y `SmartFactoryAlarm` muestran agregación de eventos y reglas.
4. **Prueba integraciones de servicios:** los ejemplos de MQTT, BLE, TLS, HTTPS y OTA firmada requieren infraestructura o configuración adicional.

Explora el [directorio de ejemplos](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/examples) y la [guía detallada de ejemplos y aprendizaje](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/examples-guide.md). Esa guía documenta los requisitos previos de cada ejemplo y los límites de la cobertura del simulador. Una simulación correcta no demuestra que el cableado físico, la calibración del sensor o la seguridad de producción sean adecuados.