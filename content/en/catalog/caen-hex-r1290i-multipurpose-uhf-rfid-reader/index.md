---
title: "CAEN Hex Multipurpose UHF RFID Reader (Model R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Multipurpose desktop and wall-mount RAIN UHF RFID reader featuring an integrated circularly polarized antenna, external RP-TNC port, OLED display, PoE/USB connectivity, and opto-isolated GPIO."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Integrated circularly polarized antenna paired with 1 external RP-TNC port to extend coverage"
  - "Programmable RF power from 8 dBm to 25 dBm ERP (ETSI) / 8.5 dBm to 25.5 dBm ERP (FCC) in 1 dB steps"
  - "Dual host connectivity: 10/100Base-T Ethernet with IEEE 802.3af PoE and USB 2.0 Hi-Speed"
  - "Built-in monochrome OLED status display, keypad, proximity sensor, multi-color LEDs, and buzzer"
  - "4 optically isolated GPIO lines (2 IN / 2 OUT) for external trigger sensors and indicator relays"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Integrated Reader"
  - "PoE"
  - "Desktop & Wall Mount"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Radiated RF Output Power"
    value: "8 … 25 (ETSI) / 8.5 … 25.5 (FCC)"
    unit: "dBm ERP"
  - group: "RF Characteristics"
    label: "Antennas"
    value: "Integrated Circularly Polarized + 1 × External RP-TNC Female"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Compute & User Interface"
    label: "Host Integration Protocols"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Keyboard Emulation"
  - group: "Compute & User Interface"
    label: "Local Operator Feedback"
    value: "OLED Display · Keypad · Proximity Sensor · 4 Status LEDs · Buzzer"
  - group: "Power & Interfaces"
    label: "Network & USB Interfaces"
    value: "Ethernet (RJ45) with IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Power & Interfaces"
    label: "Power Supply Options"
    value: "IEEE 802.3af PoE or 5 VDC via USB / External Supply"
  - group: "Power & Interfaces"
    label: "Opto-Isolated GPIO"
    value: "2 × Opto-Isolated IN · 2 × Opto-Isolated OUT"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "IP30"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-10 … +55"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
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
## Engineering Overview & System Role

The **CAEN Hex (Model R1290I)** is a slim, multipurpose RAIN UHF RFID reader engineered for short-to-medium range read points—including point-of-sale counters, hospital supply cabinets, document tracking stations, and narrow doorway choke points. Housing an **integrated circularly polarized antenna** inside a 25 mm flat enclosure alongside an **external RP-TNC port**, it can cover both a primary counter surface and a secondary adjacent zone from a single PoE drop.

Unlike bare industrial black-box readers, the Hex integrates a front-panel **OLED display, keypad, proximity sensor, and four color-coded LEDs**, giving operators immediate visual and audible confirmation of tag reads without requiring a connected monitor.

## RF Zone Coverage & Power Calibration

Programmable in **1 dB steps** from **8 dBm to 25 dBm ERP** (ETSI) or **8.5 dBm to 25.5 dBm ERP** (FCC), the Hex prevents stray cross-reads in dense retail backrooms and multi-station packing tables:

* **Internal Circular Antenna:** Optimized for near-field and desktop/wall read zones up to ~1.5–2 m depending on tag size and power attenuation.
* **External Antenna Port (RP-TNC):** Connects an auxiliary linear or circular panel antenna to monitor an opposite door jamb or shelf tier without adding a second networked reader.

## Power, Network & Operator Interface Matrix

| Interface / Feature | Specification | Deployment Role |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Single-cable data and power for fixed wall/cabinet mounts |
| **USB 2.0 Hi-Speed** | USB Device (5 VDC bus-powered) | Plug-and-play desktop workstation or POS terminal connection |
| **Opto-Isolated GPIO** | 2 × Digital IN · 2 × Digital OUT | Light-barrier triggers, pushbuttons, external tower lights |
| **OLED & Keypad** | Monochrome OLED + tactile buttons | Local IP/status diagnostics and standalone batch feedback |
| **Proximity Sensor** | Built-in optical presence detector | Wakes RF field only when an item/operator approaches the pad |

## Software & Host Integration

1. **CAEN Easy2Read Protocol & SDKs:** Full compatibility with CAEN's unified API across C, C#, Java, and Python for seamless integration alongside Quattro and Proton readers.
2. **HID Keyboard Emulation:** Supports direct EPC/ASCII keystroke injection over USB for legacy ERP/POS screens without custom middleware.
3. **Web Configurator:** Built-in HTTP management interface for configuring TX power levels, antenna multiplexing, and GPIO trigger rules.

## Frequently Asked Questions (FAQ)

### Can the CAEN Hex (R1290I) operate solely from USB power without PoE?

Yes. When used as a desktop encoding or POS station, the Hex runs directly off **5 VDC USB** power while communicating over USB 2.0. For wall-mounted or remote fixed points, it switches seamlessly to **IEEE 802.3af PoE** over Ethernet.

### How does the proximity sensor help in desktop and kiosk deployments?

In continuous-read desktop setups, constant RF emission can accidentally read nearby tagged items or cause heat buildup. The built-in **proximity sensor** keeps the RF stage idle until an object or hand enters the read zone, triggering instant inventory capture.

### Can I connect an external long-range antenna to the Hex?

The Hex includes one external **RP-TNC** connector alongside its internal antenna. However, because its maximum output is capped at **25 dBm ERP** (medium range), full-width warehouse dock portals (+31.5 dBm conducted) should use the **CAEN Quattro (R4321P)** or **Proton (R4320P)** instead.
