---
slug: intro
title: Bienvenido a Modest IoT
sidebar_position: 1
description: Una introducción al ecosistema local-first de Modest IoT y por dónde empezar.
---

# Bienvenido a Modest IoT

Modest IoT es un ecosistema de código abierto para crear dispositivos conectados con límites claros, funcionamiento local y espacio para crecer. Su base publicada es **Nano Framework**: una biblioteca Arduino basada en eventos para proyectos ESP32. La CLI `miot` está disponible como versión preliminar `v0.1.0`; la guía con IA, los servicios edge y los productos complementarios están previstos como partes del ecosistema.

La idea es sencilla: los dispositivos deben seguir haciendo un trabajo útil sin que una conexión a la nube sea un requisito. El firmware, el procesamiento local y las herramientas que los rodean deben encajar, en lugar de convertirse en piezas aisladas.

## Empieza aquí

- **¿Es tu primer proyecto con Nano?** Sigue la [guía rápida](nano/quick-start) para ejecutar un pequeño ejemplo ESP32 en simulación o en hardware.
- **¿Estás evaluando el framework?** Lee la [descripción de Nano](nano/overview), la [guía de componentes](nano/components) y las [notas de benchmarks con su alcance](nano/benchmarks).
- **¿Quieres conocer los productos?** Consulta el [estado del ecosistema](ecosystem/compatibility) y la [hoja de ruta](ecosystem/roadmap). El trabajo planificado se identifica como tal.

## El ecosistema actual

| Bloque | Función | Estado actual |
| --- | --- | --- |
| Nano Framework | Framework de aplicaciones ESP32 | Publicado: `v2.1.0` |
| CLI `miot` | Creación de proyectos y verificación | Versión preliminar publicada: `v0.1.0` (fase 1 en curso) |
| AI Agent Skills | Guías del framework | Hoja de ruta, fase 1 |
| Edge Framework | Agregación local y servicios edge | Hoja de ruta, fase 2 |
| Mobile Companion | Aplicaciones de referencia BLE | Hoja de ruta, fase 2 |
| Robot Framework | Movimiento determinista e interfaz expresiva | Hoja de ruta, fase 3 |

El estado refleja el [ciclo del ecosistema `2027.1`](ecosystem/compatibility), no una promesa de que los componentes de la hoja de ruta estén disponibles hoy.

## Consulta el código fuente

Nano es el framework de dispositivos publicado del ecosistema; la CLI `miot` está disponible como versión preliminar `v0.1.0`. El [repositorio de código](https://github.com/modest-iot/modest-iot-nano-framework) contiene el README canónico, las cabeceras de la API, ejemplos, notas de versión y guías detalladas. El [repositorio de código fuente de la CLI](https://github.com/modest-iot/modest-iot-cli) contiene su implementación y el historial de versiones. Este sitio organiza el recorrido inicial y el contexto del ecosistema; cuando los detalles cambien, la documentación del framework seguirá siendo la fuente de referencia.