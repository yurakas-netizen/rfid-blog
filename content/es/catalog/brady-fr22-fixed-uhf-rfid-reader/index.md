---
title: "Lector fijo RFID UHF Brady FR22 (4 puertos, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Lector fijo modular industrial RAIN UHF RFID de 4 puertos con potencia TX conducida de +30/+33 dBm, sensibilidad de recepción de hasta -84 dBm, velocidad de 1.000 tags/s, PoE+ IEEE 802.3af/at, entorno Linux Docker y antena opcional con direccionamiento de haz integrado."
translationKey: "brady-fr22-fixed-uhf-rfid-reader"
date: 2026-12-03T06:49:00Z
weight: 19
catalogType: "reader"
sku: "B-FR22-EU-4P"
manufacturer: "Brady Corporation"
availability: "order"
image: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "4 puertos de antena externos SMA (50 Ω) con antena en fase integrada opcional controlable por software (referencia FR22+1)"
  - "Potencia TX conducida de hasta +30 dBm (ETSI 865–868 MHz) y +33 dBm (FCC 902–928 MHz) en pasos de 1 dB con lectura pico de 1.000 tags/s"
  - "Ordenador de borde con Linux embebido compatible con contenedores Docker, MQTT, APIs REST, LLRP y Nordic ID NUR API"
  - "Alimentación industrial flexible: PoE IEEE 802.3af, PoE+ IEEE 802.3at o fuente externa de amplio rango de 12–24 VDC"
  - "Bus de expansión modular compatible con módulos acoplables celulares 4G LTE / GPS o interfaces industriales RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865,6–867,6 / 902–928"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia de salida TX conducida"
    value: "0 … +30,0 (ETSI) / 0 … +33,0 (FCC) · pasos de 1 dB"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidad máxima de recepción"
    value: "-84"
    unit: "dBm"
  - group: "Características RF"
    label: "Velocidad máxima de lectura"
    value: "hasta 1.000"
    unit: "tags/s"
  - group: "Características RF"
    label: "Protocolos de interfaz aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Características RF"
    label: "Puertos de antena y opción integrada"
    value: "4 × SMA hembra (50 Ω) + antena integrada opcional (4+1)"
  - group: "Cómputo y software en el borde"
    label: "Sistema operativo y contenedores"
    value: "Linux embebido · Entorno Docker · Interfaz web de gestión"
  - group: "Cómputo y software en el borde"
    label: "Protocolos de integración con host"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Alimentación e interfaces"
    label: "Conectividad de red y local"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Alimentación e interfaces"
    label: "Opciones de alimentación"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Alimentación e interfaces"
    label: "GPIO optoaislado"
    value: "4 × entradas optoaisladas (máx. 24 VDC) · 4 × salidas optoaisladas (máx. 24 VDC / 50 mA)"
  - group: "Alimentación e interfaces"
    label: "Bus de expansión modular"
    value: "Módulos laterales acoplables para 4G LTE / GPS o bus RS-232 / CAN"
  - group: "Mecánica y entorno"
    label: "Grado de protección"
    value: "IP20 (chasis base de aluminio y policarbonato)"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "180 × 125 × 29 · 430 g"
    unit: "mm"
documents:
  - title: "Nordic-ID-FR22-datasheet-1v5"
    docType: "datasheet"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Nordic-ID-FR22-datasheet-1v5.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "BRADY_FR22_RFID_Fixed_Reader_User_Guide"
    docType: "manual"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/BRADY_FR22_RFID_Fixed_Reader_User_Guide.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
  - kind: "case"
    translationKey: "rfid-logistics-implementation-guide"
---
## Descripción técnica y rol en el sistema

El **Brady FR22** (desarrollado sobre la plataforma industrial Nordic ID NUR2) es un lector fijo modular RAIN UHF RFID compacto diseñado para líneas de fabricación inteligente, portales automatizados de almacén, trastiendas comerciales y quioscos industriales a medida. Con unas dimensiones de tan solo **180 × 125 × 29 mm** y un peso de **430 g**, combina un motor RF Gen2v2 de **1.000 tags/s** con un ordenador abierto basado en **Linux embebido** capaz de ejecutar contenedores **Docker** personalizados directamente en el borde.

Disponible tanto en configuración estándar de **4 puertos (`FR22`)** como en la variante **4+1 (`FR22+1`)** con una antena en fase integrada y direccionable por software, el lector también expone un bus de expansión lateral propietario para acoplar módulos **4G LTE / GPS** o **RS-232 / CAN** sin pasarelas externas.

## Presupuesto de enlace RF y arquitectura de conectores SMA

A diferencia de la mayoría de los lectores fijos norteamericanos que estandarizan conectores RP-TNC, el Brady FR22 utiliza **4 conectores coaxiales SMA hembra (50 Ω)**, lo que requiere latiguillos SMA a RP-TNC o SMA a N al conectarlo con antenas de panel estándar de terceros. Bajo la normativa ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), la potencia TX conducida $P_{\text{TX}}$ debe calibrarse en función de la atenuación del cable $L_{\text{cable}}$ y la ganancia de la antena circular $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Ajuste para portales ETSI:** Con un latiguillo LMR-240 de 3 m ($L_{\text{cable}} \approx 0,72\text{ dB}$ a 866 MHz) y una antena de polarización circular de $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ de ganancia lineal efectiva), la salida máxima ETSI de **+30,0 dBm (1 W)** del FR22 entrega $\approx 34,8\text{ dBm EIRP}$, alcanzando el límite legal de 2 W ERP con alimentación **PoE IEEE 802.3af** estándar.
* **Opción de antena integrada FR22+1:** Combina cuatro puertos SMA externos con una antena multielemento integrada controlable por software, permitiendo cubrir un acceso superior con un solo equipo junto con antenas laterales de zona.

## Matriz de alimentación, red, GPIO y expansión modular

El FR22 consolida Ethernet cableado, radios inalámbricas nativas, E/S industriales optoaisladas y expansión modular acoplable en un único chasis de perfil bajo:

| Interfaz / Subsistema | Especificación técnica | Función en la integración industrial |
| :--- | :--- | :--- |
| **Ethernet y PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Enlace al host y alimentación por un solo cable (se recomienda PoE+ con módulos de expansión) |
| **Alimentación auxiliar DC** | Entrada industrial por bornero de 12 … 24 VDC | Conexión directa a armarios PLC de 12 V / 24 V o buses de AGV/carretillas |
| **Conectividad inalámbrica nativa** | Wi-Fi integrado (802.11a/b/g/n) y Bluetooth 4.2 | Despliegue sin cables donde no hay tomas Ethernet disponibles |
| **GPIO optoaislado** | 4 × entradas digitales (máx. 24 VDC) · 4 × salidas digitales (máx. 24 VDC / 50 mA) | Barreras fotoeléctricas, lazos inductivos, balizas luminosas y enclavamientos PLC |
| **Bus de expansión lateral** | Interfaz modular de acoplamiento rápido | Añade conectividad celular **4G LTE + GNSS** o puertos serie **RS-232 / CAN** opcionales |

*Nota ambiental:* El chasis base del FR22 cuenta con grado de protección **IP20**, pensado para instalación en techos interiores, trastiendas o armarios eléctricos NEMA/IP65.

## Cómputo en el borde y ecosistema de software

1. **Entorno de contenedores Docker:** Los integradores pueden desplegar microservicios propios en Python, Node.js, C++ o Go dentro de contenedores Docker aislados en el lector para filtrar EPC, deducir sentido de paso y escribir directamente en bases de datos ERP/WMS.
2. **Protocolos IoT e industriales nativos:** La interfaz web integrada permite publicar en brokers **MQTT**, enviar webhooks **HTTP/REST** y operar por **EPCglobal LLRP** o **Nordic ID NUR API** sin middleware externo.
3. **Gestión de flota:** Compatible con la plataforma en la nube **Brady / Nordic ID RADEA** para telemetría de estado remota, rotación de certificados y actualizaciones de firmware OTA.

## Preguntas frecuentes (FAQ)

### ¿Qué tipo de cables de antena requiere el Brady FR22?

El Brady FR22 utiliza conectores RF **SMA hembra** en lugar de RP-TNC. Al conectar antenas de panel UHF RFID comerciales estándar (que suelen incorporar conectores RP-TNC hembra o tipo N hembra), especifique latiguillos coaxiales con conector **SMA macho** en el extremo del lector.

### ¿Cuándo es obligatorio usar IEEE 802.3at (PoE+) en lugar de PoE 802.3af estándar?

El lector base FR22 opera a plena potencia RF con **PoE IEEE 802.3af** estándar. No obstante, si acopla módulos laterales de alto consumo (como el **módem celular 4G LTE**) o alimenta sensores externos desde el lector, necesitará **PoE+ IEEE 802.3at** (o una fuente externa de 12–24 VDC) para mantener margen eléctrico.

### ¿Cómo se compara el Brady FR22 con el Impinj R700?

Ambos lectores ejecutan Linux embebido con alojamiento de aplicaciones locales, APIs MQTT/REST y LLRP. El **Impinj R700** ofrece mejor sensibilidad de recepción (**-92/-93 dBm**), soporte Impinj Gen2X, Gigabit Ethernet y sellado IP50 para túneles de muelle de alta velocidad. El **Brady FR22** destaca por su flexibilidad modular, aportando contenedores **Docker** nativos, **Wi-Fi/Bluetooth** integrados, módulos acoplables **4G LTE / CAN** y conectores **SMA** en un formato más compacto.
