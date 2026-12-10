---
title: "Lector industrial UHF RFID de 4 puertos CAEN Proton (Modelo R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Lector fijo robusto RAIN UHF RFID de 4 puertos en carcasa de aluminio IP65 con potencia TX conducida de +31,5 dBm (ETSI), sensibilidad de -84 dBm, alimentación PoE o 9–36 VDC industrial, RS-232 y Debian Linux embebido."
translationKey: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
date: 2026-12-03T00:37:00Z
weight: 16
catalogType: "reader"
sku: "WR4320PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "4 puertos de antena monoestáticos RP-TNC (50 Ω) que entregan hasta +31,5 dBm (1,4 W) de potencia TX conducida en bandas ETSI"
  - "Chasis robusto de aluminio inyectado con sellado IP65 para almacenes con polvo, zonas de lavado y plantas industriales exigentes"
  - "Entrada industrial DC de amplio rango (9–36 VDC) junto con PoE IEEE 802.3af para integración en carretillas o armarios PLC"
  - "Procesador Atmel AT91SAM9G25 (ARM9 a 400 MHz) con Debian Linux embebido, motor de scripting interno y soporte Java"
  - "8 líneas GPIO optoaisladas (4 IN / 4 OUT) más puerto serie RS-232 para control directo de PLCs y líneas automatizadas"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Portal industrial"
  - "PoE"
  - "RS-232"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865,600–867,600 (4 canales) / 902–928 (50 canales)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia de salida TX conducida"
    value: "+10,0 … +31,5 (ETSI) / +10,0 … +30,0 (FCC)"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidad máxima de recepción"
    value: "-84"
    unit: "dBm"
  - group: "Características RF"
    label: "Protocolos de interfaz aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Características RF"
    label: "Puertos de antena"
    value: "4 × RP-TNC hembra (50 Ω)"
  - group: "Cómputo y software"
    label: "Procesador y memoria"
    value: "Atmel AT91SAM9G25 (ARM9 a 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Cómputo y software"
    label: "Sistema operativo y aplicaciones locales"
    value: "Debian Linux embebido · Motor de scripting integrado · Soporte Java"
  - group: "Cómputo y software"
    label: "Protocolos de integración con host"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Interfaz web"
  - group: "Alimentación e interfaces"
    label: "Interfaces de red y serie"
    value: "Ethernet 10/100/1000Base-T · Serie RS-232 · USB 2.0 Host"
  - group: "Alimentación e interfaces"
    label: "Opciones de alimentación"
    value: "PoE IEEE 802.3af (12,95 W máx.) o 9 … 36 VDC (12 W máx.)"
  - group: "Alimentación e interfaces"
    label: "GPIO optoaislado"
    value: "4 × entradas optoaisladas · 4 × salidas optoaisladas (500 mA máx.)"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP65 (carcasa de aluminio hermética al polvo y chorros de agua)"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "256 × 146 × 48 · 1,50 kg"
    unit: "mm"
documents:
  - title: "CAEN Proton (R4320P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El **CAEN Proton (Modelo R4320P)** es el lector fijo robusto de 4 puertos RAIN UHF RFID de referencia dentro de la gama CAEN RFID, concebido específicamente para plantas industriales severas, muelles de carga al aire libre, túneles de cinta transportadora y estaciones de lectura montadas en vehículos o carretillas elevadoras. Aunque comparte el núcleo de cómputo **ARM9 a 400 MHz** con Debian Linux del Quattro (R4321P), el Proton encapsula la electrónica en un chasis de aluminio **IP65** preparado para soportar polvo en suspensión, lavados a presión y temperaturas de trabajo de hasta **-20 °C**.

Más allá de la protección ambiental, el Proton amplía las interfaces de automatización industrial: duplica las líneas optoaisladas hasta **4 entradas / 4 salidas**, añade un puerto serie nativo **RS-232** para integración con PLCs heredados y admite un amplio rango de entrada **9 a 36 VDC** además de **PoE IEEE 802.3af** estándar.

## Presupuesto de enlace RF y calibración de portales

Con hasta **+31,5 dBm (1,4 W)** de potencia conducida en regiones ETSI (+30,0 dBm FCC) y **-84 dBm** de sensibilidad de recepción con filtrado Gen2 Dense Reader Mode (DRM), el Proton admite tiradas coaxiales largas en portales anchos de muelle:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Configuración para portal ancho de muelle:** Bajo ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), al combinar 6 m de cable coaxial LMR-240 ($L_{\text{cable}} \approx 1,45\text{ dB}$ a 866 MHz) con una antena de panel de polarización circular de $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ de ganancia lineal efectiva), puede fijarse $P_{\text{TX}} = +31,0\text{ dBm}$ para alcanzar el máximo ERP legal a ambos lados de una puerta de carga estándar de 3,5 m.
* **Multiplexado de 4 puertos de antena:** Los cuatro puertos RP-TNC hembra pueden planificarse de manera independiente por firmware con tiempos de permanencia, niveles de potencia RF y perfiles de sesión Gen2 (S0–S3) propios para evitar lecturas cruzadas entre zonas.

## Matriz industrial de alimentación, puerto serie y GPIO optoaislado

Diseñado para conectarse directamente a sensores de planta, balizas luminosas y controladores lógicos programables sin módulos de expansión de E/S externos:

| Interfaz | Especificación | Función en la integración industrial |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · PoE IEEE 802.3af | Enlace Gigabit de red y alimentación PoE por un único cable |
| **Entrada DC amplio rango** | 9 … 36 VDC (12 W máx.) | Conexión directa a baterías de carretilla de 12 V / 24 V o buses PLC |
| **GPI (4 entradas)** | Entradas digitales optoaisladas | Fotocélulas dobles de sentido, lazos inductivos en suelo, interruptores de muelle |
| **GPO (4 salidas)** | Relés de estado sólido optoaislados (500 mA máx.) | Semáforos OK/Error, desviadores neumáticos, sirenas acústicas |
| **Serie RS-232** | Interfaz serie industrial | Comunicación directa ASCII/Easy2Read con PLCs heredados y básculas |
| **USB 2.0 Host** | Puerto host USB Tipo A | Dongles Wi-Fi/celulares homologados, lectores de códigos o registro local USB |

## Cómputo en el borde y ecosistema de software

1. **Debian Linux embebido y scripting a bordo:** Ejecuta un sistema Linux completo sobre 256 MB Flash / 128 MB RAM con motor de scripting integrado y entorno Java, permitiendo filtrar etiquetas, aplicar lógica direccional y reenviar HTTP/TCP directamente desde el lector ante caídas de red.
2. **Protocolo CAEN Easy2Read y SDKs:** API unificada en C, C#, Java y Python que garantiza compatibilidad total de código entre las familias Quattro, Lepton4, Hex y Proton.
3. **Configurador web y LLRP:** Puesta en marcha desde navegador para perfiles RF, temporización de antenas y disparos GPIO junto con soporte estándar EPCglobal LLRP para middleware WMS de terceros.

## Preguntas frecuentes (FAQ)

### ¿Cuáles son las principales diferencias entre el CAEN Proton (R4320P) y el Quattro (R4321P)?

Aunque ambos comparten el mismo rendimiento RF (+31,5 dBm conducidos, sensibilidad de -84 dBm) y procesador ARM9 con Debian Linux, el **Proton (R4320P)** eleva la protección ambiental de IP30 a **IP65**, amplía la temperatura mínima de operación de -10 °C a **-20 °C**, duplica el GPIO de 2-in/2-out a **4-in/4-out**, incorpora un puerto **RS-232** y admite alimentación de amplio rango **9–36 VDC** en lugar de 5 VDC fijos.

### ¿Puede montarse el CAEN Proton directamente en una carretilla elevadora o AGV?

Sí. Su entrada de amplio rango de **9–36 VDC** se conecta directamente al sistema eléctrico de 12 V o 24 V del vehículo sin convertidores DC-DC externos, mientras que la carcasa de aluminio **IP65** protege frente a vibraciones, polvo e intemperie.

### ¿Mantiene el Proton los +31,5 dBm completos alimentado por PoE estándar?

Sí. Al igual que el Quattro y el Lepton4, el Proton alcanza toda su potencia conducida de **+31,5 dBm (1,4 W)** mediante **PoE IEEE 802.3af** estándar (12,95 W máx.), sin requerir un switch PoE+ 802.3at.
