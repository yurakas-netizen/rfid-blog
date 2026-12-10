---
title: "Lector multipropósito UHF RFID CAEN Hex (Modelo R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Lector RAIN UHF RFID multipropósito de sobremesa y pared con antena integrada de polarización circular, puerto RP-TNC externo, pantalla OLED, conectividad PoE/USB y GPIO optoaislado."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "Antena integrada de polarización circular combinada con 1 puerto RP-TNC externo para ampliar la cobertura"
  - "Potencia RF programable de 8 dBm a 25 dBm ERP (ETSI) / 8,5 dBm a 25,5 dBm ERP (FCC) en pasos de 1 dB"
  - "Conectividad dual con host: Ethernet 10/100Base-T con PoE IEEE 802.3af y USB 2.0 Hi-Speed"
  - "Pantalla OLED monocroma de estado integrada, teclado, sensor de proximidad, LEDs multicolores y zumbador"
  - "4 líneas GPIO optoaisladas (2 IN / 2 OUT) para sensores de disparo externos y relés indicadores"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lector integrado"
  - "PoE"
  - "Sobremesa y pared"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865,600–867,600 (4 canales) / 902–928 (50 canales)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia de salida RF radiada"
    value: "8 … 25 (ETSI) / 8,5 … 25,5 (FCC)"
    unit: "dBm ERP"
  - group: "Características RF"
    label: "Antenas"
    value: "Polarización circular integrada + 1 × RP-TNC hembra externo"
  - group: "Características RF"
    label: "Protocolos de interfaz aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Cómputo e interfaz de usuario"
    label: "Protocolos de integración con host"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Emulación de teclado"
  - group: "Cómputo e interfaz de usuario"
    label: "Señalización local al operador"
    value: "Pantalla OLED · Teclado · Sensor de proximidad · 4 LEDs de estado · Zumbador"
  - group: "Alimentación e interfaces"
    label: "Interfaces de red y USB"
    value: "Ethernet (RJ45) con PoE IEEE 802.3af · USB 2.0 Hi-Speed"
  - group: "Alimentación e interfaces"
    label: "Opciones de alimentación"
    value: "PoE IEEE 802.3af o 5 VDC vía USB / fuente externa"
  - group: "Alimentación e interfaces"
    label: "GPIO optoaislado"
    value: "2 × entradas optoaisladas · 2 × salidas optoaisladas"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP30"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El **CAEN Hex (Modelo R1290I)** es un lector RAIN UHF RFID multipropósito estilizado, diseñado para puntos de lectura de corto y medio alcance, como mostradores TPV, armarios de suministros hospitalarios, estaciones de seguimiento documental y pasos estrechos de puerta. Al alojar una **antena de polarización circular integrada** dentro de una carcasa plana de 25 mm junto con un **puerto RP-TNC externo**, cubre tanto la superficie principal del mostrador como una zona secundaria adyacente desde un único enlace PoE.

A diferencia de los lectores industriales sin interfaz visual, el Hex incorpora en su frontal una **pantalla OLED, teclado, sensor de proximidad y cuatro LEDs de colores**, proporcionando confirmación visual y sonora inmediata de cada lectura sin necesidad de un monitor conectado.

## Cobertura de zona RF y calibración de potencia

Programable en **pasos de 1 dB** de **8 dBm a 25 dBm ERP** (ETSI) o de **8,5 dBm a 25,5 dBm ERP** (FCC), el Hex evita lecturas parásitas cruzadas en trastiendas densas y mesas de embalaje contiguas:

* **Antena circular interna:** Optimizada para zonas de lectura en campo cercano, sobremesa o pared de hasta ~1,5–2 m según el tamaño de la etiqueta y la atenuación de potencia.
* **Puerto de antena externo (RP-TNC):** Permite conectar una antena de panel lineal o circular auxiliar para supervisar la jamba opuesta de una puerta o un nivel de estantería sin añadir un segundo lector en red.

## Matriz de alimentación, red e interfaz de operador

| Interfaz / Característica | Especificación | Función en el despliegue |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · PoE IEEE 802.3af | Datos y alimentación por un solo cable para montaje fijo en pared o armario |
| **USB 2.0 Hi-Speed** | Dispositivo USB (alimentado por bus de 5 VDC) | Conexión plug-and-play en puesto de trabajo o terminal TPV |
| **GPIO optoaislado** | 2 × entradas digitales · 2 × salidas digitales | Disparadores por barrera óptica, pulsadores, balizas externas |
| **OLED y teclado** | Pantalla OLED monocroma + botones táctiles | Diagnóstico local de IP/estado y respuesta autónoma por lotes |
| **Sensor de proximidad** | Detector óptico de presencia integrado | Activa el campo RF solo cuando un artículo u operador se acerca a la base |

## Software e integración con host

1. **Protocolo CAEN Easy2Read y SDKs:** Compatibilidad total con la API unificada de CAEN en C, C#, Java y Python para integrarse junto con lectores Quattro y Proton.
2. **Emulación de teclado HID:** Soporta inyección directa de pulsaciones EPC/ASCII por USB hacia pantallas ERP/TPV heredadas sin middleware adicional.
3. **Configurador web:** Interfaz de gestión HTTP integrada para ajustar niveles de potencia TX, multiplexado de antenas y reglas de disparo GPIO.

## Preguntas frecuentes (FAQ)

### ¿Puede el CAEN Hex (R1290I) funcionar únicamente alimentado por USB sin PoE?

Sí. Al utilizarse como estación de codificación de escritorio o TPV, el Hex se alimenta directamente mediante **USB de 5 VDC** mientras transmite datos por USB 2.0. Para puntos fijos en pared o remotos, pasa sin interrupciones a alimentación **PoE IEEE 802.3af** por Ethernet.

### ¿Cómo ayuda el sensor de proximidad en instalaciones de escritorio y quiosco?

En configuraciones de lectura continua sobre mesa, la emisión RF constante puede leer accidentalmente etiquetas cercanas o generar calentamiento. El **sensor de proximidad** integrado mantiene la etapa RF en reposo hasta que un objeto o mano entra en la zona de lectura, disparando el inventario al instante.

### ¿Puedo conectar una antena externa de largo alcance al Hex?

El Hex incluye un conector **RP-TNC** externo junto con su antena interna. No obstante, dado que su potencia máxima está limitada a **25 dBm ERP** (alcance medio), para portales completos de muelle de almacén (+31,5 dBm conducidos) debe utilizarse el **CAEN Quattro (R4321P)** o el **Proton (R4320P)**.
