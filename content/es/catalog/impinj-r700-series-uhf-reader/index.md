---
title: "Lectores industriales RAIN RFID de 4 puertos serie Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Lectores de nivel empresarial (R700v1, R700v2, R720) con soporte EPC Gen2v2 e Impinj Gen2X™, procesamiento en el borde basado en Linux, alimentación PoE/PoE+ y velocidad de lectura de hasta 1.100 tags/s."
translationKey: "impinj-r700-series-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "IPJ-R700-341 / IPJ-R700-341-B / IPJ-R720-343"
manufacturer: "Impinj"
availability: "order"
image: "/uploads/catalog/impinj-r700-series-uhf-reader/Image01_1.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "Soporte para EPCglobal UHF Gen2 v2 / ISO 18000-63 y el protocolo Impinj Gen2X™"
  - "4 puertos monoestáticos RP-TNC (50 Ω) · velocidad de lectura de hasta 1.100 tags/s"
  - "Alimentación flexible: PoE (802.3af) o PoE+ (802.3at) con negociación LLDP"
  - "SO Linux embebido con soporte nativo REST API, LLRP y MQTT"
  - "Chasis de aluminio inyectado, grado IP50 y resistencia a golpes y vibraciones MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Procesamiento en el borde"
specs:
  - group: "Arquitectura RF"
    label: "Bandas de frecuencia"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japón: 916,7–920,9"
    unit: "MHz"
  - group: "Arquitectura RF"
    label: "Potencia de salida TX conducida"
    value: "10 … 33 (pasos de 0,25 dB, según región)"
    unit: "dBm"
  - group: "Arquitectura RF"
    label: "Sensibilidad del receptor"
    value: "-93 (típica CISC 90 % PSR), ideal: -94"
    unit: "dBm"
  - group: "Arquitectura RF"
    label: "Protocolos de interfaz aérea"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Arquitectura RF"
    label: "Puertos de antena"
    value: "4 × RP-TNC monoestáticos (50 Ω)"
  - group: "Arquitectura RF"
    label: "Velocidad máxima de lectura"
    value: "hasta 1.100"
    unit: "tags/s"
  - group: "Cómputo y memoria"
    label: "Procesador"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Cómputo y memoria"
    label: "Memoria"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz en R700v2)"
  - group: "Cómputo y memoria"
    label: "Partición de aplicaciones personalizadas (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Cómputo y memoria"
    label: "Sistema operativo"
    value: "Linux seguro (kernel 6.6 o 5.10) con firmware Impinj Octane"
  - group: "Alimentación e interfaces"
    label: "Red y alimentación"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Alimentación e interfaces"
    label: "Conectividad USB"
    value: "3 × USB Tipo A Host · 1 × Micro USB Device"
  - group: "Alimentación e interfaces"
    label: "GPIO optoaislado"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9 pines 3,81 mm)"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP50 (aluminio inyectado)"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-20 … +55 (a 31,5 dBm) / -20 … +50 (a 33 dBm)"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "21,4 × 14,9 × 3,0 (sin soportes) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Datasheet (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

La serie Impinj R700 (R700v1, R700v2, R720) agrupa lectores RAIN RFID empresariales de 4 puertos diseñados para despliegues IoT de alto rendimiento. Basados en núcleos RF avanzados con soporte EPC Gen2v2 e Impinj Gen2X™, entregan hasta 1.100 lecturas por segundo con una sensibilidad de recepción típica de -93 dBm. El sistema operativo Linux embebido proporciona un entorno seguro y actualizable para el procesamiento de datos en el borde con soporte nativo MQTT, REST API y LLRP, eliminando la dependencia de middleware pesado.

## Presupuesto de enlace RF y calibración de potencia

La potencia de transmisión conducida máxima es de 33 dBm (2 W) bajo alimentación PoE+. En regiones ETSI, el límite radiado normativo es de 2 W ERP (≈ 35,15 dBm EIRP respecto a un dipolo). Al emplear una antena de polarización circular con 8 dBiC de ganancia (ganancia lineal efectiva ≈ 5,5–6 dBi), la potencia conducida debe reducirse a ≈ 29 dBm para cumplir con los límites EIRP. En regiones FCC/SRRC está permitida la salida conducida completa de 33 dBm.

## Matriz de alimentación y GPIO

| Modelo | PoE (802.3af) | PoE+ (802.3at) | Nota |
| --- | --- | --- | --- |
| R700v1 | Soportado (máx. 30 dBm) | Soportado (máx. 33 dBm) | Negociación LLDP |
| R700v2 | No soportado | Obligatorio (máx. 33 dBm) | Requiere PoE+ en todos los modos |
| R720 | Soportado (máx. 20 dBm) | Soportado (máx. 33 dBm) | Negociación LLDP |

El bloque GPIO (2 IN / 3 OUT) está totalmente optoaislado. Conector: Phoenix Contact de 9 pines, paso 3,81 mm. Las entradas admiten 3–30 V (nivel lógico 1) y las salidas conmutan hasta 1,5 A (Source/Sink).

## Preguntas frecuentes (FAQ)

**¿Puede alimentarse el lector mediante PoE estándar (802.3af)?**
Sí en los modelos R700v1 y R720, pero la potencia máxima de transmisión queda limitada (30 dBm y 20 dBm respectivamente). El modelo R700v2 exige PoE+ para cualquier modo de operación.

**¿Qué aporta el soporte Impinj Gen2X™?**
Es una mejora sobre el estándar RAIN que acelera la velocidad de inventario, incrementa el alcance de lectura y gestiona de forma eficiente grandes poblaciones de etiquetas, conviviendo sin conflictos con etiquetas Gen2 estándar.

**¿Cuánta memoria en el dispositivo hay disponible para aplicaciones personalizadas?**
La partición de aplicaciones personalizadas (CAP) ofrece 256 MB en R700v1/R720 y 768 MB en R700v2, permitiendo ejecutar lógica avanzada de procesamiento en el borde directamente en el lector.
