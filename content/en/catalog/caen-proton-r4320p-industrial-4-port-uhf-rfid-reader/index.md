---
title: "CAEN Proton Industrial 4-Port UHF RFID Reader (Model R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Rugged 4-port RAIN UHF RFID fixed reader in an IP65 aluminum enclosure featuring +31.5 dBm conducted TX power (ETSI), -84 dBm sensitivity, PoE or 9–36 VDC industrial power, RS-232, and embedded Debian Linux."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 monostatic RP-TNC antenna ports (50 Ω) delivering up to +31.5 dBm (1.4 W) conducted TX power in ETSI bands"
  - "Rugged die-cast aluminum chassis sealed to IP65 for dusty warehouses, washdown zones, and harsh industrial floors"
  - "Wide-range industrial DC input (9–36 VDC) alongside IEEE 802.3af PoE for forklift or PLC cabinet integration"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor running embedded Debian Linux with internal scripting and Java support"
  - "8 optically isolated GPIO lines (4 IN / 4 OUT) plus RS-232 serial port for direct PLC and automation line control"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industrial Portal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Conducted TX Output Power"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Max Receive Sensitivity"
    value: "-84"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF Characteristics"
    label: "Antenna Ports"
    value: "4 × RP-TNC Female (50 Ω)"
  - group: "Compute & Software"
    label: "Processor & Memory"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Compute & Software"
    label: "Operating System & Custom Apps"
    value: "Embedded Debian Linux · Built-in Scripting Engine · Java Support"
  - group: "Compute & Software"
    label: "Host Integration Protocols"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Web UI"
  - group: "Power & Interfaces"
    label: "Network & Serial Interfaces"
    value: "10/100/1000Base-T Ethernet · RS-232 Serial · USB 2.0 Host"
  - group: "Power & Interfaces"
    label: "Power Supply Options"
    value: "IEEE 802.3af PoE (12.95 W max) or 9 … 36 VDC (12 W max)"
  - group: "Power & Interfaces"
    label: "Opto-Isolated GPIO"
    value: "4 × Opto-Isolated IN · 4 × Opto-Isolated OUT (500 mA max)"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "IP65 (dust-tight & water-jet resistant aluminum housing)"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-20 … +55"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
    value: "256 × 146 × 48 · 1.50 kg"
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
## Engineering Overview & System Role

The **CAEN Proton (Model R4320P)** is the flagship ruggedized 4-port RAIN UHF RFID reader in CAEN RFID's fixed portfolio, engineered specifically for harsh industrial floors, open-air loading bays, conveyor tunnels, and vehicle/forklift-mounted read stations. While sharing the proven **ARM9 @ 400 MHz** Debian Linux compute core of the Quattro (R4321P), the Proton encases the electronics in a heavy-duty **IP65-rated** aluminum chassis capable of withstanding dust storms, water washdowns, and operating temperatures down to **-20 °C**.

Beyond environmental sealing, the Proton expands industrial automation interfaces—doubling the optically isolated I/O count to **4 inputs / 4 outputs**, adding a native **RS-232** serial port for legacy PLC integration, and accepting a wide **9 to 36 VDC** input rail alongside standard **IEEE 802.3af PoE**.

## RF Link Budget & Portal Calibration

Delivering up to **+31.5 dBm (1.4 W)** conducted output power in ETSI regions (+30.0 dBm FCC) and **-84 dBm** receiver sensitivity with Gen2 Dense Reader Mode (DRM) filtering, the Proton supports long coaxial runs across wide dock portals:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Wide Dock Portal Setup:** Under ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$), pairing a 6 m LMR-240 coax cable ($L_{\text{cable}} \approx 1.45\text{ dB}$ at 866 MHz) with an $8.5\text{ dBiC}$ circularly polarized panel antenna ($\approx 5.5\text{ dBi}$ linear effective gain) allows setting $P_{\text{TX}} = +31.0\text{ dBm}$ to achieve maximum legal ERP across both sides of a standard 3.5 m loading bay door.
* **4-Port Antenna Multiplexing:** All four RP-TNC female ports can be scheduled independently in firmware with custom dwell times, RF power levels, and Gen2 session profiles (S0–S3) to prevent cross-zone stray reads.

## Industrial Power, Serial & Opto-Isolated GPIO Matrix

Designed to connect directly to factory floor sensors, traffic beacons, and programmable logic controllers without external I/O expansion modules:

| Interface | Specification | Industrial Integration Role |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit network backhaul and single-cable PoE power |
| **Wide-Range DC Input** | 9 … 36 VDC (12 W max) | Direct connection to 12 V / 24 V forklift batteries or PLC power rails |
| **GPI (4 Inputs)** | Optically isolated digital inputs | Dual-beam direction photo-eyes, inductive floor loops, dock switches |
| **GPO (4 Outputs)** | Opto-isolated solid-state relays (500 mA max) | Go/No-Go stack lights, pneumatic diverter gates, audible horns |
| **RS-232 Serial** | Industrial serial interface | Direct ASCII/Easy2Read communication with legacy PLCs and weighbridges |
| **USB 2.0 Host** | USB Type-A host port | Approved Wi-Fi/cellular dongles, barcode scanners, or local USB logging |

## Edge Compute & Software Ecosystem

1. **Embedded Debian Linux & On-Board Scripting:** Runs a full Linux OS on 256 MB Flash / 128 MB RAM with an integrated scripting engine and Java runtime—allowing integrators to execute tag filtering, directional logic, and HTTP/TCP forwarding directly on the reader during network outages.
2. **CAEN Easy2Read Protocol & SDKs:** Unified API across C, C#, Java, and Python, ensuring 100% code compatibility across CAEN's Quattro, Lepton4, Hex, and Proton hardware families.
3. **Web Configurator & LLRP:** Browser-based setup for RF profiles, antenna timing, and GPIO triggers alongside standard EPCglobal LLRP support for third-party WMS middleware.

## Frequently Asked Questions (FAQ)

### What are the main differences between the CAEN Proton (R4320P) and the Quattro (R4321P)?

While both share the same RF performance (+31.5 dBm conducted, -84 dBm sensitivity) and ARM9 Debian Linux processor, the **Proton (R4320P)** upgrades environmental protection from IP30 to **IP65**, widens the lower operating temperature from -10 °C to **-20 °C**, doubles GPIO from 2-in/2-out to **4-in/4-out**, adds an **RS-232** port, and supports wide-range **9–36 VDC** power instead of fixed 5 VDC.

### Can the CAEN Proton be mounted directly on a forklift or AGV?

Yes. Its **9–36 VDC** wide-range power input connects directly to 12 V or 24 V vehicle electrical systems without external DC-DC step-down converters, while the **IP65** aluminum housing protects against vibration, dust, and outdoor weather exposure.

### Does the Proton support full +31.5 dBm output power when powered via standard PoE?

Yes. Like the Quattro and Lepton4, the Proton achieves its full **+31.5 dBm (1.4 W)** conducted output power using standard **IEEE 802.3af PoE** (12.95 W max), without requiring an 802.3at PoE+ switch.
