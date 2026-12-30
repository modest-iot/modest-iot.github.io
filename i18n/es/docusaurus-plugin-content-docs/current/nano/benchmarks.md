---
title: Benchmarks y evidencias
sidebar_position: 4
description: Qué miden y qué no miden los informes de recursos y validación de Nano Framework.
---

# Benchmarks y evidencias

El documento de benchmarks upstream resume evidencias; **no** es una comparación controlada del rendimiento en dispositivos físicos. Lee la metodología junto con las cifras antes de usarlas para dimensionar un dispositivo.

## Alcance publicado

El informe incluye el tamaño compilado de sketches completos para tres sketches de referencia sobre ESP32 con Arduino core 4.0.0, y resultados para `v2.0.0` y `v2.1.0`. Esas imágenes incluyen el sketch, el framework, el core de la placa y las dependencias; no aíslan el uso de flash o RAM del framework. Las estimaciones históricas de `v1.3.0` se conservan como contexto y no son comparaciones controladas entre versiones.

## Límites importantes

- No se afirman mediciones de latencia en dispositivos físicos, tiempo de arranque, heap en ejecución ni consumo energético.
- Las pruebas en el host ejercitan el comportamiento del software; no miden la temporización del ESP32 ni califican hardware objetivo.
- Los escenarios de Wokwi cubren únicamente rutas del simulador. No validan el cableado físico, la calibración de sensores, la seguridad eléctrica ni el comportamiento mecánico.
- El tamaño de compilación informado depende del sketch, la cadena de herramientas, la configuración de la placa y sus dependencias.

El proyecto upstream describe `v2.1.0` como listo desde el punto de vista del software, mientras aplaza una calificación física más amplia de ESP32. Interpreta estos informes como evidencias de alcance limitado, no como una garantía general de preparación para producción.

## Fuentes

- [Tabla de benchmarks y metodología upstream](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/benchmarks.md)
- [Informe de cobertura upstream](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/coverage.md)
- [Versiones de Nano Framework](https://github.com/modest-iot/modest-iot-nano-framework/releases)