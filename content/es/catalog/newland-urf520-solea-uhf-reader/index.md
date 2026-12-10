---
title: "Lector industrial UHF RFID Newland URF520 Solea (4 puertos, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Lector industrial UHF RFID de 4 puertos basado en el chip Impinj E710, con soporte PoE/PoE+, GPIO optoaislado, caché en el borde de 1.000 etiquetas y detección automática de fallos de antena."
translationKey: "newland-urf520-solea-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "URF520-SOLEA-4CH"
manufacturer: "Newland AIDC EMEA"
availability: "order"
image: "/uploads/catalog/newland-urf520-solea-uhf-reader/Image01.webp"
showPrice: false
price: 890
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "Núcleo RF Impinj E710 · sensibilidad de recepción < -84 dBm · hasta 900 tags/s"
  - "4 puertos TNC con detección automática de presencia y estado de antena"
  - "Alimentación flexible: DC 9–24 V, PoE (802.3af) o PoE+ (802.3at), consumo de 10,5 W"
  - "Caché EPC integrada de 1.000 etiquetas para filtrado de duplicados en el borde"
  - "Chasis de aleación de aluminio IP53 · rango térmico -20…+60 °C · detección de temperatura ambiente"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Filtrado en el borde"
specs:
  - group: "Arquitectura RF"
    label: "Banda de frecuencia"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "Arquitectura RF"
    label: "Potencia de salida"
    value: "5 … 33 (pasos de ±1)"
    unit: "dBm"
  - group: "Arquitectura RF"
    label: "Sensibilidad del receptor"
    value: "< -84"
    unit: "dBm"
  - group: "Arquitectura RF"
    label: "Protocolos de interfaz aérea"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "Arquitectura RF"
    label: "Puertos de antena"
    value: "4 × TNC (50 Ω) con detección de presencia"
  - group: "Arquitectura RF"
    label: "Alcance nominal de lectura"
    value: "> 14 (con antena de 8 dBi y etiqueta ALN9740)"
    unit: "m"
  - group: "Arquitectura RF"
    label: "Velocidad máxima de lectura"
    value: "≥ 900"
    unit: "tags/s"
  - group: "Arquitectura RF"
    label: "Modo de frecuencia"
    value: "FHSS (salto de frecuencia) o FF (frecuencia fija)"
  - group: "Procesamiento de datos"
    label: "Modos de lectura"
    value: "Tiempo real (continuo) o por disparo"
  - group: "Procesamiento de datos"
    label: "Caché de etiquetas"
    value: "1.000 (filtrado de duplicados en el equipo)"
  - group: "Procesamiento de datos"
    label: "Detección de temperatura ambiente"
    value: "Sensor de temperatura ambiental integrado"
  - group: "Interfaces y alimentación"
    label: "Red"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfaces y alimentación"
    label: "Interfaces serie"
    value: "RS-232 · RS-485"
  - group: "Interfaces y alimentación"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfaces y alimentación"
    label: "GPIO"
    value: "4 × entradas (optoacoplador) · 4 × salidas (relé)"
  - group: "Interfaces y alimentación"
    label: "Entrada DC"
    value: "9 … 24 (nominal 12 V / 3 A)"
    unit: "VDC"
  - group: "Interfaces y alimentación"
    label: "Consumo eléctrico"
    value: "10,5"
    unit: "W"
  - group: "Mecánica y entorno"
    label: "Carcasa"
    value: "Aleación de aluminio (disipación térmica eficaz)"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP53"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Temperatura de almacenamiento"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Humedad"
    value: "5–95 (sin condensación)"
    unit: "%"
  - group: "Mecánica y entorno"
    label: "Dimensiones (An×Al×Pr)"
    value: "227 × 166 × 42 (con soporte: 256 × 166 × 42)"
    unit: "mm"
  - group: "Mecánica y entorno"
    label: "Peso"
    value: "1,5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El Newland URF520 Solea es un lector UHF industrial compacto basado en el chip Impinj E710, optimizado para cajas de autopago, muelles de almacén y cintas transportadoras. Admite la conexión simultánea de hasta 4 antenas mediante conectores TNC, habilitando la cobertura multizona desde un único controlador. La caché hardware integrada de 1.000 EPC filtra duplicados en el borde, reduciendo la carga de red aguas arriba. Las entradas GPIO optoaisladas y salidas por relé permiten la integración directa con fotocélulas, lazos inductivos y balizas luminosas sin necesitar PLCs intermedios.

## Presupuesto de enlace RF y calibración de potencia

El alcance de lectura >14 m está especificado en espacio abierto con una antena de 8 dBi y una etiqueta ALN9740. En regiones ETSI, los límites normativos fijan la potencia radiada máxima en 2 W ERP (≈ 33 dBm ERP o 35,15 dBm EIRP respecto a un dipolo). Con una antena de polarización circular de 8 dBiC (ganancia lineal efectiva ≈ 5,5–6 dBi), la potencia TX conducida máxima permitida debe ajustarse a ≈ 27,5–28 dBm para cumplir con los límites EIRP. En regiones FCC/SRRC se permite la salida conducida completa de 33 dBm (2 W).

## Modos de lectura y filtrado en el borde

- **Modo en tiempo real:** Escaneo continuo con envío inmediato de datos por TCP/IP o puertos serie.
- **Modo por disparo:** La lectura se activa únicamente ante una señal externa (por ejemplo, corte de barrera óptica), garantizando una alineación temporal exacta del evento.
- **Caché:** La memoria integrada almacena hasta 1.000 EPC únicos, suprimiendo lecturas redundantes de la misma etiqueta dentro del campo de la antena y ahorrando CPU y ancho de banda al host.

## Matriz de alimentación e interfaces

| Fuente de alimentación | Especificación | Nota |
| --- | --- | --- |
| PoE+ (802.3at) | Hasta 30 W por RJ-45 | Recomendada para simplificar el cableado (datos y energía en un solo cable) |
| PoE (802.3af) | Hasta 15,4 W por RJ-45 | Totalmente soportada gracias al bajo consumo del equipo (10,5 W) |
| Adaptador DC | 9–24 VDC (12 V / 3 A nominal) | Alimentación redundante o principal mediante bornero |

La matriz GPIO de 4 entradas / 4 salidas está totalmente optoaislada, protegiendo la lógica del lector frente al ruido eléctrico industrial y picos de tensión de maquinaria externa.

## Preguntas frecuentes (FAQ)

**¿Detecta el URF520 antenas desconectadas o averiadas?**
Sí. El dispositivo detecta automáticamente la presencia y el estado operativo de cada antena conectada. Si se produce una rotura de cable, oxidación de contacto o desadaptación de impedancia, el sistema señala de inmediato el fallo sin necesidad de rastrear el cableado manualmente.

**¿Cómo gestiona el URF520 los duplicados durante la lectura continua?**
La caché hardware de 1.000 etiquetas filtra las lecturas repetidas en el propio lector. Solo se reenvían a la red los datos nuevos o con cambio de estado, ahorrando ancho de banda y recursos del sistema host.

**¿Puede alimentarse el equipo únicamente por PoE sin fuente externa?**
Sí. Su consumo típico es de 10,5 W, lo que encaja holgadamente dentro del presupuesto de 802.3af (15,4 W) y con mayor margen en 802.3at (PoE+, 30 W). Solo se requiere entrada DC separada por redundancia o donde no exista switch PoE.
