---
title: Descripción de Nano Framework
sidebar_position: 1
description: El framework Arduino publicado de Modest IoT para dispositivos ESP32 basados en eventos.
---

# Nano Framework

Modest IoT Nano Framework es una biblioteca Arduino en C++ para proyectos IoT basados en ESP32. Proporciona abstracciones reutilizables para eventos, comandos, sensores, actuadores, conectividad y dispositivos, sobre un motor asíncrono de FreeRTOS.

## Cómo encaja todo

Un `Device` coordina sus sensores y actuadores. Los sensores publican eventos; los controladores dirigen esos eventos a comandos; los actuadores ejecutan acciones locales. El muestreo y las tareas de red se ejecutan en procesos en segundo plano separados, mientras que una canalización de telemetría basada en colas mantiene el sondeo de sensores separado de la transmisión.

```text
sensor → evento → dispositivo / controlador → comando → actuador
                         └────────→ cola de telemetría → proceso de red
```

La biblioteca incluye intervalos de muestreo por sensor, ajustes configurables del motor, registros filtrados en tiempo de compilación y diagnósticos en tiempo de ejecución. Su diseño orientado a objetos y basado en mediadores busca que el flujo entre entradas, decisiones y salidas sea visible en el código de la aplicación.

## Publicación y distribución

La versión actual identificada por la visión del ecosistema es **`v2.1.0`**. Nano está disponible en Arduino Library Manager y PlatformIO Registry. El componente nativo para ESP-IDF del que se habla por separado es experimental; no es la biblioteca Arduino publicada.

El proyecto upstream informa de más de 26 componentes integrados y 28 ejemplos. Estas cifras describen el inventario del framework; no afirman que todos los sensores, placas o aplicaciones se hayan calificado en hardware físico.

## Profundiza

- [Construye tu primer dispositivo](quick-start)
- [Explora familias de componentes y ejemplos](components)
- [Consulta el alcance y las pruebas de los benchmarks](benchmarks)
- [Código fuente y documentación canónicos de Nano](https://github.com/modest-iot/modest-iot-nano-framework)
- [Guía rápida upstream](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/quick-start.md)