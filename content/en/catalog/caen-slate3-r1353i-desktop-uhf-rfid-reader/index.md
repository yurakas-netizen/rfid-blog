---
title: "CAEN Slate3 Desktop UHF RFID Reader (Model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Slim USB-C powered RAIN UHF RFID desktop reader featuring an integrated circularly polarized antenna, Impinj E310 RF core (Lepton3), native HID keyboard emulation, physical/external trigger input, and up to 1 m read range."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Built around CAEN's Lepton3 UHF module (Impinj E310 reader IC) with integrated circularly polarized antenna"
  - "Adjustable RF output power from -5 to +20 dBm (ETSI ERP) / -3 to +22 dBm (FCC EIRP) for controlled zones up to 1 m"
  - "Single-cable USB 2.0 Type-C bus power and communication (5 VDC, no external power brick required)"
  - "Dual operating profiles: driverless USB HID keyboard emulation and CAEN Easy2Read serial/API protocol"
  - "On-board physical trigger button, 3.5 mm external trigger jack, bi-tonal buzzer, status LEDs, and haptic vibration"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Desktop Reader"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Radiated RF Output Power"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "RF Core Architecture"
    value: "CAEN Lepton3 Module (Impinj E310 RAIN RFID IC)"
  - group: "RF Characteristics"
    label: "Nominal Read Range"
    value: "up to 1.0 (tag and power dependent)"
    unit: "m"
  - group: "RF Characteristics"
    label: "Integrated Antenna"
    value: "Circularly Polarized Internal Patch Antenna"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Compute & Software"
    label: "Operating Profiles"
    value: "USB HID Keyboard Emulation · CAEN Easy2Read (USB Virtual COM)"
  - group: "Compute & Software"
    label: "Configuration & SDKs"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDKs"
  - group: "Power & Interfaces"
    label: "Host & Power Interface"
    value: "USB 2.0 Type-C Device (5 VDC bus-powered, 3.5 W max)"
  - group: "Power & Interfaces"
    label: "Trigger & Operator Feedback"
    value: "On-board Pushbutton · 3.5 mm External Trigger Jack · LEDs · Buzzer · Vibration"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "IP30 (low-profile ABS/polycarbonate desktop pad)"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-10 … +55"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (Model R1353I) — Technical Information Manual"
    docType: "manual"
    file: "https://manuals.plus"
    version: "Rev 0"
    lang: "EN"
  - title: "Caen_R4320P_Proton_datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The **CAEN Slate3 (Model R1353I)** is an ultra-slim (**17 mm** height) desktop RAIN UHF RFID reader engineered for retail point-of-sale counters, tag encoding workstations, library circulation desks, and healthcare item check-in/check-out points. Built around CAEN's **Lepton3** UHF module (**Impinj E310** reader IC) and an integrated circularly polarized antenna, it delivers rapid single-item and small-batch reads up to **1.0 m** over a single **USB 2.0 Type-C** cable without requiring external DC power supplies.

Because unshielded desktop UHF readers frequently suffer from stray reads of nearby apparel racks or adjacent packing benches, the Slate3 combines wide power attenuation (down to **-5 dBm ERP**) with an **on-board tactile trigger button** and a **3.5 mm external trigger jack** for foot pedals or optical sensors—ensuring RF emission occurs strictly when an item is intentionally presented on the pad.

## RF Zone Shaping & Power Attenuation

Unlike fixed portal readers tuned for maximum far-field reach, the Slate3 is calibrated for controlled near-field and short-range desktop envelopes:

* **Wide Attenuation Dynamic Range:** Radiated output power is programmable in 1 dB steps from **-5 dBm to +20 dBm ERP** (ETSI `R1353IE`, 865.6–867.6 MHz) or **-3 dBm to +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), letting integrators shrink the read bubble to a few centimeters for single-tag encoding or expand it to ~1.0 m for multi-item basket scans.
* **Circular Polarization:** The internal patch antenna eliminates tag-orientation dead spots when tagged garments, documents, or boxes are dropped flat or upright onto the reader surface.

## Hardware Interfaces, Triggers & Operator Feedback Matrix

All host communication, power delivery, and external trigger signals are consolidated cleanly onto the slim desktop chassis:

| Interface / Feature | Electrical / Protocol Specification | Counter & Workstation Integration Role |
| :--- | :--- | :--- |
| **USB Type-C Port** | USB 2.0 Device · 5 VDC bus-powered (3.5 W max) | Single-cable power and data (HID keyboard or Virtual COM) |
| **On-Board Trigger** | Tactile top-surface pushbutton | Manual push-to-read / push-to-encode control at POS counters |
| **External Trigger Jack** | 3.5 mm TRS auxiliary input | Connects industrial foot pedals or optical presence sensors |
| **Multimodal Feedback** | Status LEDs + Bi-tonal Buzzer + Vibration motor | Distinct audio, visual, and haptic alerts in noisy retail/warehouse rooms |

## Operating Profiles & Software Integration

1. **Driverless USB HID Keyboard Emulation:** Out of the box, the Slate3 can enumerate as a standard USB keyboard across Windows, Linux, macOS, and Android hosts—injecting formatted EPC, TID, or User memory strings directly into any active ERP, WMS, or browser cursor field with configurable prefix/suffix characters and duplicate-read suppression timers.
2. **CAEN Easy2Read Protocol & SDKs:** Switching to the Virtual COM profile exposes CAEN's full **Easy2Read** binary API (with native libraries for C, C#, Java, and Python), unlocking high-speed tag commissioning, EPC writing, access/kill password locking, and RSSI filtering.
3. **R1353I Configuration Tool & Easy Controller:** Windows desktop utilities for testing read/write operations, tuning RF attenuation, configuring trigger behavior, and updating firmware over USB-C.

## Frequently Asked Questions (FAQ)

### How does the CAEN Slate3 (R1353I) differ from the CAEN Hex (R1290I)?

The **Slate3 (R1353I)** is a dedicated **USB-C desktop pad** featuring the Impinj E310 RF core, driverless HID keyboard emulation, physical/foot-pedal trigger inputs, and haptic vibration. The **Hex (R1290I)** is a wall/counter multipurpose reader that adds **Ethernet with PoE**, an **external RP-TNC antenna port**, **4 opto-isolated GPIO lines**, and an **OLED display**.

### Can the Slate3 write and lock EPC data, or is it read-only?

While the default **USB HID** profile is read-only for keyboard injection, switching the reader into **Easy2Read** serial mode provides full read, write, password-lock, and kill capabilities across EPC, TID, and User memory banks.

### How can I prevent the Slate3 from reading nearby tagged inventory on adjacent shelves?

You can combine two built-in controls: lower the radiated RF power down toward **-5 dBm ERP** using the configuration utility to shrink the read zone to the pad surface, and configure the reader to emit RF only when the **on-board trigger button** or an **external 3.5 mm foot pedal** is pressed.
