---
title: "Brady FR22 Fixed UHF RFID Reader (4-Port, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modular industrial 4-port RAIN UHF RFID fixed reader featuring +30/+33 dBm conducted TX power, up to -84 dBm receive sensitivity, 1,000 tags/s read rate, IEEE 802.3af/at PoE+, Linux Docker runtime, and optional integrated beam-steering antenna."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 external SMA antenna ports (50 Ω) with optional integrated software-steerable phased antenna (FR22+1 SKU)"
  - "Conducted TX power up to +30 dBm (ETSI 865–868 MHz) and +33 dBm (FCC 902–928 MHz) in 1 dB steps with 1,000 tags/s peak read rate"
  - "Embedded Linux edge computer supporting Docker containers, MQTT, REST APIs, LLRP, and Nordic ID NUR API"
  - "Flexible industrial power: IEEE 802.3af PoE, IEEE 802.3at PoE+, or wide-range 12–24 VDC supply"
  - "Modular expansion bus supporting snap-on 4G LTE / GPS cellular or RS-232 / CAN industrial interface modules"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Conducted TX Output Power"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1 dB step"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Max Receive Sensitivity"
    value: "-84"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Peak Tag Read Rate"
    value: "up to 1,000"
    unit: "tags/s"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF Characteristics"
    label: "Antenna Ports & Integrated Option"
    value: "4 × SMA Female (50 Ω) + Optional Integrated Antenna (4+1)"
  - group: "Compute & Edge Software"
    label: "Operating System & Containers"
    value: "Embedded Linux · Docker Container Runtime · Web Management UI"
  - group: "Compute & Edge Software"
    label: "Host Integration Protocols"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Power & Interfaces"
    label: "Network & Local Connectivity"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Power & Interfaces"
    label: "Power Supply Options"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Power & Interfaces"
    label: "Opto-Isolated GPIO"
    value: "4 × Opto-Isolated IN (max 24 VDC) · 4 × Opto-Isolated OUT (max 24 VDC / 50 mA)"
  - group: "Power & Interfaces"
    label: "Modular Expansion Bus"
    value: "Snap-on side modules for 4G LTE / GPS or RS-232 / CAN bus"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "IP20 (base aluminum/PC chassis)"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-20 … +55"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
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
## Engineering Overview & System Role

The **Brady FR22** (developed on the Nordic ID NUR2 industrial platform) is a compact, modular RAIN UHF RFID fixed reader engineered for smart manufacturing lines, automated warehouse portals, retail backrooms, and custom industrial kiosks. Measuring just **180 × 125 × 29 mm** and weighing **430 g**, it pairs a **1,000 tags/s** Gen2v2 RF engine with an open **embedded Linux** computer capable of running custom **Docker** containers directly at the edge.

Available in both a standard **4-port (`FR22`)** configuration and a **4+1 (`FR22+1`)** variant featuring an integrated, software-steerable phased antenna, the reader also exposes a proprietary side expansion bus for snapping on **4G LTE / GPS** or **RS-232 / CAN** modules without external gateways.

## RF Link Budget & SMA Connector Architecture

Unlike most North American fixed readers that standardize on RP-TNC jacks, the Brady FR22 uses **4 × SMA Female (50 Ω)** coaxial ports—requiring SMA-to-RP-TNC or SMA-to-N pigtails when pairing with standard third-party panel antennas. Under ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$), calibrate conducted TX power $P_{\text{TX}}$ against feeder attenuation $L_{\text{cable}}$ and circular antenna gain $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI Portal Tuning:** With a 3 m LMR-240 jumper ($L_{\text{cable}} \approx 0.72\text{ dB}$ at 866 MHz) and an $8.5\text{ dBiC}$ circularly polarized antenna ($\approx 5.5\text{ dBi}$ linear effective gain), the FR22's **+30.0 dBm (1 W)** maximum ETSI output delivers $\approx 34.8\text{ dBm EIRP}$—reaching right up to the legal 2 W ERP limit on standard **IEEE 802.3af PoE**.
* **FR22+1 Integrated Antenna Option:** Combines four external SMA ports with a built-in software-controllable multi-element antenna, allowing overhead single-unit doorway coverage alongside side-mounted zone antennas.

## Power, Network, GPIO & Modular Expansion Matrix

The FR22 consolidates wired Ethernet, native wireless radios, industrial opto-isolated I/O, and snap-on hardware expansion into a single low-profile chassis:

| Interface / Subsystem | Technical Specification | Industrial Integration Role |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Single-cable host backhaul and power (PoE+ recommended with expansion modules) |
| **Auxiliary DC Power** | 12 … 24 VDC industrial terminal input | Direct connection to 12 V / 24 V PLC control cabinets or AGV/forklift rails |
| **Native Wireless** | Built-in Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Cable-free deployment where Ethernet drops are unavailable |
| **Opto-Isolated GPIO** | 4 × Digital IN (max 24 VDC) · 4 × Digital OUT (max 24 VDC / 50 mA) | Photoelectric beam triggers, inductive loops, LED stack lights, PLC interlocks |
| **Side Expansion Bus** | Snap-on modular hardware interface | Adds optional **4G LTE + GNSS** cellular backhaul or **RS-232 / CAN** serial ports |

*Environmental note:* The base FR22 carries an **IP20** rating intended for indoor ceilings, retail backrooms, or NEMA/IP65 electrical enclosures.

## Edge Compute & Software Ecosystem

1. **Docker Container Runtime:** Integrators can deploy custom Python, Node.js, C++, or Go microservices directly inside isolated Docker containers on the reader—performing local EPC filtering, direction inference, and ERP/WMS database writes.
2. **Native IoT & Industrial Protocols:** Built-in web UI supports **MQTT** broker publishing, **HTTP/REST** webhooks, **EPCglobal LLRP**, and the **Nordic ID NUR API** without external middleware.
3. **Fleet Management:** Compatible with **Brady / Nordic ID RADEA** cloud device management for remote health telemetry, certificate rotation, and over-the-air firmware rollouts.

## Frequently Asked Questions (FAQ)

### What type of antenna cables are required for the Brady FR22?

The Brady FR22 uses **SMA Female** RF connectors rather than RP-TNC. When connecting standard commercial UHF RFID panel antennas (which typically terminate in RP-TNC Female or N-Type Female jacks), specify coaxial assemblies with an **SMA Male** plug on the reader end.

### When is IEEE 802.3at (PoE+) required instead of standard 802.3af PoE?

The base FR22 reader operates at full RF output on standard **IEEE 802.3af PoE**. However, if you attach power-hungry side expansion modules (such as the **4G LTE cellular modem**) or power external sensors from the reader, **IEEE 802.3at PoE+** (or a 12–24 VDC external supply) is required to maintain power headroom.

### How does the Brady FR22 compare to the Impinj R700?

Both readers run embedded Linux with custom application hosting, MQTT/REST APIs, and LLRP. The **Impinj R700** offers superior **-92/-93 dBm** receiver sensitivity, Impinj Gen2X support, Gigabit Ethernet, and IP50 sealing for high-speed dock tunnels. The **Brady FR22** excels in modular flexibility—offering native **Docker** containers, built-in **Wi-Fi/Bluetooth**, snap-on **4G LTE / CAN** expansion modules, and **SMA** connectors at a lower hardware footprint.
