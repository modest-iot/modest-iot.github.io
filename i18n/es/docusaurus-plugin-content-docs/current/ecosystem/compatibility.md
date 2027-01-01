---
title: Estado del ecosistema
sidebar_position: 1
description: Resumen del estado de los productos publicados y planificados de Modest IoT.
---

# Estado del ecosistema

Este resumen sigue el ciclo del ecosistema Modest IoT **`2027.1`**, actualizado el 2027-01-01. Describe el estado de publicación y madurez de la hoja de ruta; **no** es una matriz de compatibilidad ni de certificación entre componentes.

| Producto | Estado | Notas |
| --- | --- | --- |
| Nano Framework | **Publicado — `v2.1.0`** | Biblioteca para Arduino sobre ESP32; disponible en Arduino Library Manager y PlatformIO Registry. |
| [CLI `miot`](https://github.com/modest-iot/modest-iot-cli/releases/tag/v0.1.0) | **Versión preliminar publicada — `v0.1.0` (fase 1 en curso)** | La primera publicación permite consultar el catálogo y crear proyectos de forma limitada con selecciones respaldadas por evidencia; el resto del alcance de la fase 1 sigue en desarrollo. |
| AI Agent Skills | **Hoja de ruta, fase 1** | Guías versionadas del framework planificadas para asistentes de programación. |
| Edge Framework | **Hoja de ruta, fase 2** | Servicios edge locales y agregación de telemetría planificados. |
| Mobile Companion | **Hoja de ruta, fase 2** | Aplicaciones de referencia planificadas sobre un contrato BLE documentado. |
| Robot Framework | **Hoja de ruta, fase 3** | Entorno planificado para movimiento determinista e interfaces expresivas. |

Esta página se complementa con el [resumen de estado legible por máquina](/compatibility.json). Los demás componentes futuros se identifican intencionalmente como trabajo de la hoja de ruta; mencionarlos no implica que exista una publicación pública o un repositorio.

## La compatibilidad es una cuestión aparte

Esta página solo registra el estado de los productos. No afirma que se hayan probado en conjunto una revisión de hardware, firmware, SDK, paquete de placas, aplicación móvil o instalación edge concretos. Para conocer los requisitos y limitaciones de Nano, consulta la [descripción del framework](../nano/overview), la [guía rápida](../nano/quick-start) y la documentación de la versión upstream.