---
title: "Lector fijo UHF RFID CAEN Quattro (Modelo R4321P, 4 puertos)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Lector fijo compacto RAIN UHF RFID de 4 puertos con potencia TX conducida de hasta +31,5 dBm (ETSI), sensibilidad de recepción de -84 dBm, PoE IEEE 802.3af, Debian Linux embebido y GPIO optoaislado."
translationKey: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "WR4321PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "4 puertos de antena monoestáticos RP-TNC (50 Ω) que entregan hasta +31,5 dBm (1,4 W) de potencia TX conducida en bandas ETSI"
  - "Sensibilidad del receptor de -84 dBm con gestión de modo Gen2 Dense Reader Mode (DRM)"
  - "Alimentación por un solo cable PoE IEEE 802.3af (12,95 W) o fuente externa de 5 VDC (12 W)"
  - "Procesador Atmel AT91SAM9G25 (ARM9 a 400 MHz) con Debian Linux embebido, motor de scripting interno y soporte Java"
  - "4 líneas GPIO optoaisladas (2 IN / 2 OUT) mediante bornero de tornillo de 10 polos en un chasis delgado de 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lector fijo"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865,600–867,600 (4 canales) / 902–928 (50 canales)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia de salida TX conducida"
    value: "Hasta +31,5 (1,4 W ETSI) / Hasta +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidad máxima de recepción"
    value: "-84"
    unit: "dBm"
  - group: "Cómputo y software"
    label: "Procesador y sistema operativo"
    value: "Atmel AT91SAM9G25 (ARM9 a 400 MHz) · Debian Linux embebido"
  - group: "Alimentación e interfaces"
    label: "Opciones de alimentación"
    value: "PoE IEEE 802.3af (12,95 W) o 5 VDC (12 W)"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "210 × 140 × 27 · 740 g"
    unit: "mm"
documents:
  - title: "CAEN Quattro (R4321P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Caen_R4321P_Quattro_datasheet.pdf"
    lang: "EN"
  - title: "CAEN Quattro (R4321P) — Technical Information Manual (Rev. 05)"
    docType: "manual"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/R4321P_Quattro_Technical-Information-Manual_Rev_05.pdf"
    version: "Rev. 05"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El **CAEN Quattro (Modelo R4321P)** es un lector fijo compacto RAIN UHF RFID de 4 puertos diseñado para portales comerciales, estanterías inteligentes y puntos de control en almacén. Con un perfil estilizado de apenas **27 mm**, entrega hasta **+31,5 dBm (1,4 W)** de potencia conducida a través de cuatro puertos monoestáticos RP-TNC.

Basado en un procesador **ARM9 a 400 MHz** con **Debian Linux** embebido, el dispositivo admite aplicaciones Java locales, scripts personalizados y conexión directa de periféricos USB sin requerir un PC externo.

## Especificaciones clave e interfaces

* **RF y alimentación:** Opera en bandas ETSI/FCC con hasta +31,5 dBm de potencia, -84 dBm de sensibilidad y alimentación estándar **PoE IEEE 802.3af** (12,95 W) o 5 VDC.
* **Conectividad y E/S:** Dispone de Gigabit Ethernet, puertos USB Host/Device y 2 entradas digitales optoaisladas / 2 salidas por relé de estado sólido mediante bornero de tornillo.
* **Entorno:** Alojado en una carcasa IP30 preparada para funcionamiento en interiores de -10 °C a +55 °C.

## Preguntas frecuentes (FAQ)

* **¿Requiere PoE+ (802.3at)?** No, la potencia completa de +31,5 dBm se obtiene con **PoE IEEE 802.3af** estándar o con fuente de 5 VDC.
* **¿Para qué sirve el puerto USB Host?** Permite conectar periféricos externos como lectores de códigos de barras o impresoras directamente al lector basado en Linux.
* **¿Cómo se compara con el CAEN Lepton4 (R4328P)?** Ambos comparten dimensiones idénticas (210 × 140 × 27 mm), 4 puertos RP-TNC y especificaciones PoE, mientras que el Lepton4 actualiza al chip Impinj E710 para mejorar la sensibilidad hasta -90 dBm.
