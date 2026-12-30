---
title: Guía rápida
sidebar_position: 2
description: Elige entre simulación o hardware para ejecutar tu primer ejemplo de Nano Framework.
---

# Construye tu primer dispositivo

El ejemplo `StatusIndicator` de Nano Framework es una introducción breve al comportamiento de dispositivos basados en eventos: un evento de temporizador pasa por un controlador y alterna un LED externo. Puedes elegir una simulación en el navegador o una placa ESP32.

## Antes de empezar

- Para una placa física, instala ESP32 Arduino core **3.x o posterior** y utiliza una placa de desarrollo ESP32.
- Para Wokwi, crea un proyecto ESP32 y añade las bibliotecas `Modest-IoT-Nano-Framework` y `MQTT` de 256dpi.
- El ejemplo controla un **LED externo en GPIO 27**, no el LED integrado de la placa.

## Opción A: pruébalo en Wokwi

1. Crea un proyecto ESP32 nuevo en [Wokwi](https://wokwi.com).
2. Añade las bibliotecas del framework y MQTT desde el panel de bibliotecas del proyecto.
3. Copia el sketch `StatusIndicator` y su archivo `diagram.json` del [ejemplo upstream](https://github.com/modest-iot/modest-iot-nano-framework/tree/main/examples/StatusIndicator).
4. Inicia la simulación. La salida serie debería mostrar eventos del temporizador y el LED externo debería alternar con el intervalo configurado.

El diagrama incluido conecta el LED externo. Si creas un circuito distinto, añade un LED a GPIO 27; un proyecto Wokwi vacío no conecta automáticamente un LED a ese pin.

## Opción B: usa una placa ESP32

1. Instala **Modest-IoT-Nano-Framework** desde Arduino IDE Library Manager o añádelo a un proyecto PlatformIO.
2. Abre el ejemplo `StatusIndicator` de la biblioteca y selecciona tu placa ESP32 y el puerto serie.
3. Conecta un LED externo a GPIO 27 con una resistencia en serie adecuada (la guía upstream usa 220 Ω).
4. Compila y carga el sketch; después abre el monitor serie a **115200 baudios**.

La lógica de la aplicación del ejemplo usa tareas en segundo plano gestionadas por el framework; el flujo de eventos no depende de un `loop()` ocupado. Consulta la guía upstream para ver instrucciones específicas de cada IDE y el sketch exacto.

## Qué demuestra la demostración y qué no

Los mensajes serie repetidos y el cambio del LED muestran que está funcionando la ruta de temporizador a evento y comando del ejemplo. **No** certifican la precisión del temporizador, la calificación física de toda la placa, la seguridad del cableado ni la fiabilidad en producción.

Wokwi no admite el comportamiento BLE del framework; conectarse a un broker MQTT local requiere una suscripción de pago de Wokwi, y la planificación de tareas del simulador puede diferir del hardware. Consulta la [guía rápida upstream](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/quick-start.md) y la [guía de aprendizaje de ejemplos](https://github.com/modest-iot/modest-iot-nano-framework/blob/main/docs/examples-guide.md) para obtener detalles y más ejemplos.