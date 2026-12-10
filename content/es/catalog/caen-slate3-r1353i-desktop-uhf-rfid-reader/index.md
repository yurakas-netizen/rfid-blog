---
title: "Lector de sobremesa UHF RFID CAEN Slate3 (Modelo R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Lector de sobremesa ultradelgado RAIN UHF RFID alimentado por USB-C con antena de polarización circular integrada, núcleo RF Impinj E310 (Lepton3), emulación nativa de teclado HID, entrada de disparo física/externa y alcance de hasta 1 m."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "Basado en el módulo UHF Lepton3 de CAEN (chip Impinj E310) con antena de polarización circular integrada"
  - "Potencia de salida RF ajustable de -5 a +20 dBm (ETSI ERP) / -3 a +22 dBm (FCC EIRP) para zonas controladas de hasta 1 m"
  - "Alimentación y comunicación por un único cable USB 2.0 Tipo C (5 VDC, sin adaptador de corriente externo)"
  - "Dos perfiles de operación: emulación de teclado USB HID sin drivers y protocolo serie/API CAEN Easy2Read"
  - "Botón físico de disparo integrado, jack externo de 3,5 mm, zumbador bitonal, LEDs de estado y vibración háptica"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lector de sobremesa"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865,600–867,600 (4 canales) / 902–928 (50 canales)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia de salida RF radiada"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Características RF"
    label: "Arquitectura del núcleo RF"
    value: "Módulo CAEN Lepton3 (IC RAIN RFID Impinj E310)"
  - group: "Características RF"
    label: "Alcance nominal de lectura"
    value: "hasta 1,0 (según etiqueta y potencia)"
    unit: "m"
  - group: "Características RF"
    label: "Antena integrada"
    value: "Antena tipo parche interna de polarización circular"
  - group: "Características RF"
    label: "Protocolos de interfaz aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Cómputo y software"
    label: "Perfiles de funcionamiento"
    value: "Emulación de teclado USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Cómputo y software"
    label: "Configuración y SDKs"
    value: "Herramienta R1353I Configuration Tool · Easy Controller · SDKs C / C# / Java / Python"
  - group: "Alimentación e interfaces"
    label: "Interfaz de host y alimentación"
    value: "Dispositivo USB 2.0 Tipo C (alimentado por bus 5 VDC, máx. 3,5 W)"
  - group: "Alimentación e interfaces"
    label: "Disparo y respuesta al operador"
    value: "Pulsador integrado · Jack disparo externo 3,5 mm · LEDs · Zumbador · Vibración"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP30 (base de sobremesa de perfil bajo en ABS/policarbonato)"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El **CAEN Slate3 (Modelo R1353I)** es un lector de sobremesa RAIN UHF RFID ultradelgado (**17 mm** de altura) pensado para mostradores TPV en retail, estaciones de codificación de etiquetas, mostradores de préstamo bibliotecario y puntos de registro sanitario. Basado en el módulo UHF **Lepton3** de CAEN (**chip Impinj E310**) con una antena integrada de polarización circular, realiza lecturas rápidas de un solo artículo o pequeños lotes hasta **1,0 m** mediante un único cable **USB 2.0 Tipo C**, sin fuentes de alimentación externas.

Dado que los lectores UHF de escritorio sin apantallar suelen sufrir lecturas parásitas de percheros cercanos o mesas de empaquetado adyacentes, el Slate3 combina una amplia atenuación de potencia (hasta **-5 dBm ERP**) con un **botón físico táctil de disparo integrado** y un **conector jack de 3,5 mm para disparo externo** mediante pedal o sensor óptico, garantizando que la emisión RF solo se produzca cuando se presenta deliberadamente un artículo sobre la base.

## Conformación de zona RF y atenuación de potencia

A diferencia de los lectores fijos de portal ajustados para alcance lejano, el Slate3 está calibrado para envolventes controladas de campo cercano y corto alcance en mostrador:

* **Amplio rango dinámico de atenuación:** La potencia radiada es programable en pasos de 1 dB desde **-5 dBm hasta +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) o **-3 dBm hasta +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), permitiendo reducir la burbuja de lectura a unos pocos centímetros para codificar una sola etiqueta o ampliarla a ~1,0 m para leer cestas con varios artículos.
* **Polarización circular:** La antena tipo parche interna elimina zonas muertas por orientación cuando se apoyan prendas, documentos o cajas en plano o en vertical sobre la superficie del lector.

## Matriz de interfaces, disparos y respuesta al operador

| Interfaz / Característica | Especificación eléctrica / de protocolo | Función en mostrador y estación de trabajo |
| :--- | :--- | :--- |
| **Puerto USB Tipo C** | Dispositivo USB 2.0 · alimentado por bus 5 VDC (3,5 W máx.) | Alimentación y datos por un solo cable (teclado HID o Virtual COM) |
| **Disparador integrado** | Pulsador táctil en la superficie superior | Control manual pulsar-para-leer o pulsar-para-codificar en caja TPV |
| **Jack de disparo externo** | Entrada auxiliar TRS de 3,5 mm | Conexión de pedales industriales o sensores ópticos de presencia |
| **Respuesta multimodal** | LEDs de estado + Zumbador bitonal + Motor de vibración | Avisos visuales, sonoros y hápticos diferenciados en entornos ruidosos |

## Perfiles de operación e integración de software

1. **Emulación de teclado USB HID sin controladores:** De fábrica, el Slate3 se enumera como teclado USB estándar en Windows, Linux, macOS y Android, inyectando cadenas formateadas de memoria EPC, TID o User directamente en cualquier campo de cursor ERP, WMS o navegador con prefijos, sufijos y temporizador antiduplicados configurables.
2. **Protocolo CAEN Easy2Read y SDKs:** Al cambiar al perfil Virtual COM se expone la API binaria completa **Easy2Read** (con librerías nativas para C, C#, Java y Python), habilitando alta velocidad de comisionado, escritura EPC, bloqueo por contraseña y filtrado por RSSI.
3. **R1353I Configuration Tool y Easy Controller:** Utilidades de escritorio Windows para probar operaciones de lectura/escritura, ajustar la atenuación RF, configurar disparos y actualizar firmware por USB-C.

## Preguntas frecuentes (FAQ)

### ¿En qué se diferencia el CAEN Slate3 (R1353I) del CAEN Hex (R1290I)?

El **Slate3 (R1353I)** es una base dedicada **USB-C de sobremesa** con núcleo RF Impinj E310, emulación HID sin drivers, entrada de disparo físico/pedal y vibración háptica. El **Hex (R1290I)** es un lector multipropósito de pared/mostrador que añade **Ethernet con PoE**, **puerto de antena externo RP-TNC**, **4 líneas GPIO optoaisladas** y **pantalla OLED**.

### ¿Puede el Slate3 escribir y bloquear datos EPC o es solo lectura?

Mientras el perfil predeterminado **USB HID** es de solo lectura para inyección de teclado, al conmutar el lector al modo serie **Easy2Read** ofrece capacidad completa de lectura, escritura, bloqueo con contraseña y comando kill en los bancos EPC, TID y User.

### ¿Cómo evitar que el Slate3 lea inventario etiquetado de estanterías contiguas?

Pueden combinarse dos controles integrados: reducir la potencia RF radiada hacia **-5 dBm ERP** desde la utilidad de configuración para ceñir la zona de lectura a la superficie de la base, y configurar el lector para emitir RF únicamente al pulsar el **botón integrado** o un **pedal externo de 3,5 mm**.
