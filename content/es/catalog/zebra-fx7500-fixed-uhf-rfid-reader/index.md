---
title: "Lector fijo UHF RFID Zebra FX7500 (2/4 puertos, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Lector fijo compacto RAIN UHF RFID de 2 y 4 puertos con sensibilidad monoestática de -82 dBm, alimentación PoE/PoE+, certificación Plenum y arquitectura Linux embebida."
translationKey: "zebra-fx7500-fixed-uhf-rfid-reader"
date: 2026-11-30T18:08:00Z
weight: 25
catalogType: "reader"
sku: "FX7500-42325A50-WR"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/Image01_1.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ud."
commentsMode: "all"
math: true
highlights:
  - "2 o 4 puertos de antena monoestáticos RP-TNC (50 Ω) con sensibilidad de -82 dBm y hasta 1.200+ tags/s (FM0)"
  - "Salida RF conducida de hasta +31,5 dBm (vía PoE+ 802.3at o 12–48 VDC) y +30,0 dBm vía PoE estándar (802.3af)"
  - "Procesador ARM TI AM3505 (600 MHz) con 256 MB DRAM / 512 MB Flash bajo Linux embebido"
  - "2 entradas optoaisladas y 3 salidas optoaisladas mediante bornero industrial"
  - "Chasis compacto apto para plenum (IP53) con fijación tipo ojo de cerradura y soporte VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Portal retail"
  - "Apto para plenum"
specs:
  - group: "Características RF"
    label: "Banda de frecuencia (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Características RF"
    label: "Potencia TX conducida (PoE+ / DC)"
    value: "+10,0 … +31,5"
    unit: "dBm"
  - group: "Características RF"
    label: "Potencia TX conducida (PoE 802.3af)"
    value: "+10,0 … +30,0"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidad máxima de recepción"
    value: "-82 (monoestática)"
    unit: "dBm"
  - group: "Características RF"
    label: "Velocidad máxima de lectura"
    value: "1.200+ (modo FM0)"
    unit: "tags/s"
  - group: "Características RF"
    label: "Protocolos de interfaz aérea"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Características RF"
    label: "Puertos de antena"
    value: "2 o 4 × RP-TNC hembra (50 Ω)"
  - group: "Cómputo y software"
    label: "Procesador y memoria"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Cómputo y software"
    label: "Sistema operativo y APIs"
    value: "Linux embebido · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Cómputo y software"
    label: "Seguridad de red"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Alimentación y conectividad"
    label: "Interfaces de red y USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB Host (Tipo A) · USB Client (Tipo B)"
  - group: "Alimentación y conectividad"
    label: "Opciones de alimentación"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (rango 12–48 VDC)"
  - group: "Alimentación y conectividad"
    label: "GPIO optoaislado"
    value: "2 × IN · 3 × OUT (bornero)"
  - group: "Mecánica y entorno"
    label: "Grado de protección y certificación"
    value: "IP53 · Certificado UL 2043 Plenum Area"
  - group: "Mecánica y entorno"
    label: "Temperatura de funcionamiento"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mecánica y entorno"
    label: "Dimensiones y peso"
    value: "195,6 × 149,9 × 43,2 · 0,86 kg"
    unit: "mm"
documents:
  - title: "Zebra FX7500 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fx7500-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Descripción técnica y rol en el sistema

El **Zebra FX7500** es un lector RAIN UHF RFID compacto de perfil bajo diseñado para trastiendas interiores, puertas de tiendas retail, armarios de suministros sanitarios e instalaciones en techo. Certificado bajo la norma **UL 2043 Plenum Area**, puede montarse directamente en plenums de climatización y falsos techos sin envolventes ignífugas adicionales.

Disponible en configuraciones monoestáticas de **2 puertos (`FX7500-2`)** y **4 puertos (`FX7500-4`)**, ejecuta la misma arquitectura de cómputo Linux **TI AM3505 a 600 MHz** que el industrial FX9600, soportando deduplicación en el lector, **Zebra IoT Connector** (MQTT/HTTP) y **LLRP** reduciendo tamaño y coste por punto de lectura.

## Escalado de potencia RF y presupuesto normativo de enlace

El FX7500 limita su potencia de transmisión conducida a **+31,5 dBm** (frente a +33,0 dBm en el FX9600) y ajusta el techo máximo según la fuente de alimentación conectada:

* **PoE+ (IEEE 802.3at) o DC externo (12–48 VDC):** Entrega el rango completo de **+10,0 dBm a +31,5 dBm** en todos los puertos.
* **PoE estándar (IEEE 802.3af):** Limita la salida RF conducida máxima a **+30,0 dBm** (1 W).

Al calibrar portales bajo ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), considere la pérdida por inserción del coaxial $L_{\text{cable}}$ y la ganancia de antena circular $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Con un latiguillo corto LMR-195 de 2 m ($L_{\text{cable}} \approx 0,75\text{ dB}$ a 866 MHz) y una antena de panel de polarización circular de $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ de ganancia lineal efectiva), fijar $P_{\text{TX}} = +30,0\text{ dBm}$ alcanza el máximo ERP legal con **PoE 802.3af** estándar sin necesidad de actualizar a switches PoE+.

## Matriz de alimentación, red y GPIO optoaislado

Todas las conexiones están agrupadas en un mismo lateral para montaje en pared, VESA ($75 \times 75\text{ mm}$) o sobre falso techo:

| Interfaz | Tipo de conector | Especificación eléctrica / de protocolo | Función en la integración |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Datos hacia el host (LLRP / MQTT / REST) y alimentación PoE principal |
| **Alimentación DC aux.** | Bornero / Jack | +24 VDC nominal (12 … 48 VDC) | Alimentación externa donde no existen switches PoE |
| **GPI (2 entradas)** | Bornero | Entradas optoaisladas | Sensores de movimiento en puerta, disparadores por barrera óptica |
| **GPO (3 salidas)** | Bornero | Salidas optoaisladas | Indicadores LED de puerta/EAS, zumbadores acústicos |
| **USB Host / Client** | USB Tipo A / Tipo B | USB 2.0 Host y Device | Dongles USB Wi-Fi/Bluetooth homologados o configuración local |

*Nota sobre el chasis:* A diferencia del FX9600, el FX7500 prescinde del puerto serie RS-232 DB9 y reduce el GPIO a 2 entradas / 3 salidas para mantener su formato compacto de $195,6 \times 149,9\text{ mm}$.

## Software en el borde y gestión de flotas

1. **Zebra IoT Connector:** Agente embebido que formatea las lecturas filtradas en cargas JSON y las transmite por **MQTT** o **HTTP/HTTPS POST** directamente a plataformas cloud o brókeres locales.
2. **LLRP y Zebra RFID3 SDK:** Soporte estándar EPCglobal LLRP junto con SDKs para C, .NET y Java destinados a aplicaciones de inventario a medida.
3. **123RFID Desktop:** Utilidad Windows de puesta en marcha para perfilar potencia por puerto, probar tasas de lectura y actualizar firmware.

## Preguntas frecuentes (FAQ)

### ¿Cuándo elegir el Zebra FX7500 en lugar del FX9600?

Elija el **FX7500** para tiendas minoristas interiores, oficinas, armarios hospitalarios y portales en techo donde primen el tamaño compacto, menor coste, certificación **UL 2043 Plenum** y operación con **PoE 802.3af** estándar (+30,0 dBm). Elija el **FX9600** para muelles de almacén exigentes que requieran 8 puertos de antena, mayor sensibilidad (-86 dBm frente a -82 dBm), salida de +33,0 dBm o integración RS-232 con PLC.

### ¿Puede funcionar el FX7500 a plena potencia con un switch PoE 802.3af estándar?

Con **PoE 802.3af** estándar, el FX7500 entrega hasta **+30,0 dBm** (1 W), suficiente para alcanzar el techo legal de 2 W ERP en regiones ETSI con antenas de 8,5 dBiC y tiradas cortas de coaxial. Alcanzar los **+31,5 dBm** requiere **PoE+ 802.3at** o fuente DC externa.

### ¿Integra el FX7500 Wi-Fi o RS-232 de serie?

No. De fábrica la conectividad de red es Ethernet 10/100BaseT y carece de puerto serie DB9. La conectividad inalámbrica (Wi-Fi y Bluetooth) puede añadirse mediante dongles USB compatibles en el puerto USB Tipo A Host.
