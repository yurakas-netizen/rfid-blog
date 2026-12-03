---
title: "Zebra FXR90 Ultra-Rugged Fixed UHF RFID Reader (4/8-Port, IP65/IP67)"
slug: "zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader"
description: "Ultra-rugged 4-port and 8-port RAIN UHF RFID fixed reader with dual IP65/IP67 sealing, optional integrated cross-polarized antenna, Wi-Fi 6, 5G/GPS, and PoE+."
translationKey: "zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader"
date: 2026-11-30T17:26:00Z
weight: 15
catalogType: "reader"
sku: "FXR90-40000A50-WR"
manufacturer: "Zebra Technologies"
availability: "order"
image: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 or 8 monostatic RP-TNC antenna ports (50 Ω) plus optional integrated cross-polarized linear antenna"
  - "Up to +33.0 dBm conducted RF output (via PoE+ 802.3at or 12–24 VDC) with -92 dBm receiver sensitivity"
  - "Dual IP65 and IP67 sealed die-cast aluminum chassis rated for -40 °C to +65 °C outdoor operation"
  - "Native wireless backhaul: Wi-Fi 6 (802.11ax), Bluetooth 5.3, and optional 5G / LTE / CBRS with GPS"
  - "M12 industrial connectors for 1000Base-T Ethernet, auxiliary DC power, and 4-in / 4-out opto-isolated GPIO"
tags:
  - "UHF RFID"
  - "Zebra"
  - "IP67"
  - "Wi-Fi 6"
  - "5G"
  - "Outdoor Portal"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Conducted TX Power (PoE+ / DC)"
    value: "0 … +33.0"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Max Receive Sensitivity"
    value: "-92 (monostatic)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF Characteristics"
    label: "Antenna Ports & Integrated Option"
    value: "4 or 8 × RP-TNC Female (50 Ω) + Optional Internal Antenna"
  - group: "Compute & Wireless"
    label: "Operating System & Edge APIs"
    value: "Embedded Linux · Zebra IoT Connector (MQTT/HTTP) · LLRP · RFID3"
  - group: "Compute & Wireless"
    label: "Wireless Connectivity"
    value: "Wi-Fi 6 (802.11ax) · Bluetooth 5.3 · Optional 5G / 4G LTE / CBRS + GNSS"
  - group: "Compute & Wireless"
    label: "SIM & Cellular Provisioning"
    value: "1 × Nano SIM + 1 × eSIM (cellular SKUs)"
  - group: "Power & Interfaces"
    label: "Ethernet & PoE"
    value: "10/100/1000Base-T (M12 X-coded) · IEEE 802.3af / 802.3at PoE+"
  - group: "Power & Interfaces"
    label: "Auxiliary DC Input"
    value: "12 … 24 (M12 A-coded)"
    unit: "VDC"
  - group: "Power & Interfaces"
    label: "Opto-Isolated GPIO"
    value: "4 × IN · 4 × OUT (M12 industrial connector)"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "Dual IP65 and IP67 (die-cast aluminum + PBT radome)"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-40 … +65"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight (Base)"
    value: "291 × 254 × 52 · 2.50 kg"
    unit: "mm"
documents:
  - title: "Zebra FXR90 — Quick Reference Guide (EN)"
    docType: "manual"
    file: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/FXR90-RFID-Quick-Reference-Guide-EN.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "Zebra FXR90 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/fxr90-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The **Zebra FXR90** is an outdoor-ready, ultra-rugged fixed RAIN RFID reader built for yard gates, open-air loading docks, cold-chain freezers, and washdown manufacturing lines where IP53 indoor readers fail without NEMA enclosures. Sealed to **dual IP65 and IP67** standards and rated down to **-40 °C**, it mounts directly onto exposed gantries and yard poles.

Available in **4-port** and **8-port** variants—as well as SKUs featuring a **factory-integrated cross-polarized linear RFID antenna**—the FXR90 eliminates external coax jumpers on single-point choke points and provides native **Wi-Fi 6** and optional **5G/GPS** backhaul where trenching Ethernet is impractical.

## RF Link Budget & Integrated Antenna Calibration

With a **-92 dBm** monostatic receive sensitivity and up to **+33.0 dBm** conducted transmit power, the FXR90 handles long coax runs to remote portal antennas while maintaining link margin:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **External Antennas:** Under ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$), pairing a 5 m LMR-240 cable ($L_{\text{cable}} \approx 1.2\text{ dB}$ at 866 MHz) with an $8.5\text{ dBiC}$ circularly polarized panel antenna ($\approx 5.5\text{ dBi}$ linear effective gain) allows setting $P_{\text{TX}} = +30.75\text{ dBm}$.
* **Integrated Antenna SKUs:** Models equipped with the built-in cross-polarized antenna have zero external feeder loss ($L_{\text{cable}} = 0\text{ dB}$); conducted power must be stepped down in software to respect regional EIRP limits.

## Industrial M12 Interface & Power Architecture

To preserve IP65/IP67 sealing without cable glands, the FXR90 replaces standard RJ45 and terminal blocks with sealed **M12 circular connectors** alongside RP-TNC RF ports:

| Interface | Connector Standard | Electrical / Protocol Specification | Field Deployment Role |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE+** | M12 X-Coded (8-pin) | 10/100/1000Base-T · IEEE 802.3af / 802.3at | High-speed LAN backhaul and primary PoE+ power |
| **Auxiliary Power** | M12 A-Coded | 12 … 24 VDC isolated industrial input | Primary supply for 5G/Wi-Fi deployments or failover |
| **GPIO (4 IN / 4 OUT)** | M12 A-Coded (12-pin) | Optically isolated inputs & solid-state outputs | Yard gate loop sensors, traffic lights, barrier relays |
| **RF Ports** | 4 or 8 × RP-TNC Female | 50 Ω monostatic · 0 to +33.0 dBm | External circular/linear panel antennas |
| **Wireless / GNSS** | Internal / N-Type (opt.) | Wi-Fi 6 · BT 5.3 · 5G/LTE/CBRS + GPS | Cable-free yard tracking and mobile gantry telemetry |

## Edge Software & Fleet Management

1. **Zebra IoT Connector:** Streams filtered EPC, RSSI, phase, and GNSS location events directly to cloud endpoints or local brokers over **MQTT** or **HTTP/HTTPS POST** without intermediary edge servers.
2. **LLRP & Zebra RFID3 SDK:** Full EPCglobal LLRP compliance and native C/.NET/Java SDK support for custom host applications.
3. **Zero-Touch Provisioning:** Supports **123RFID Desktop** for local commissioning and **Zebra MotionWorks Enterprise** / **Zebra IoT Connector** for remote fleet firmware and configuration updates.

## Frequently Asked Questions (FAQ)

### What is the advantage of the FXR90 SKU with an integrated RFID antenna?

In single-zone choke points (such as a doorway, forklift gate, or conveyor overhang), the integrated cross-polarized linear antenna eliminates external coaxial cables, weatherproofing boots, and separate antenna brackets—cutting installation time and removing the primary point of moisture ingress.

### Does the FXR90 require a wired Ethernet connection to operate?

No. Unlike the FX9600, the FXR90 integrates native **Wi-Fi 6 (802.11ax)** and optional **5G / 4G LTE / CBRS** cellular modems (with Nano SIM + eSIM), allowing full autonomous operation on remote yard poles or mobile vehicles when powered via 12–24 VDC.

### How does the FXR90 differ from the Zebra FX9600?

The FX9600 is an indoor/warehouse reader sealed to **IP53** with RJ45/terminal block connectors and 10/100 Ethernet. The FXR90 upgrades ingress protection to **dual IP65/IP67**, widens operating temperatures to **-40 °C to +65 °C**, improves receive sensitivity from -86 dBm to **-92 dBm**, and adds Gigabit Ethernet, M12 connectors, Wi-Fi 6, and optional 5G/GPS.
