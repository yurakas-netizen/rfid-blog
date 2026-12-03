---
title: "Newland URF520 Solea Industrial UHF RFID Reader (4-Port, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Industrial 4-port UHF RFID reader based on the Impinj E710 chip, featuring PoE/PoE+ support, opto-isolated GPIO, 1000-tag edge cache, and automatic antenna fault detection."
translationKey: "newland-urf520-solea-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "URF520-SOLEA-4CH"
manufacturer: "Newland AIDC EMEA"
availability: "order"
image: "/uploads/catalog/newland-urf520-solea-uhf-reader/Image01.webp"
showPrice: false
price: 890
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Impinj E710 RF core · receiver sensitivity < -84 dBm · up to 900 tags/s"
  - "4 TNC ports with automatic antenna presence and health detection"
  - "Flexible power: DC 9–24 V, PoE (802.3af), or PoE+ (802.3at), 10.5 W consumption"
  - "Built-in 1000-tag EPC cache for edge-level duplicate filtering"
  - "Aluminium alloy IP53 chassis · -20…+60 °C operating range · ambient temp detection"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Edge Filtering"
specs:
  - group: "RF Architecture"
    label: "Frequency Band"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "RF Architecture"
    label: "Output Power"
    value: "5 … 33 (±1 step)"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Receiver Sensitivity"
    value: "< -84"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Air Interface Protocols"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "RF Architecture"
    label: "Antenna Ports"
    value: "4 × TNC (50 Ω) with presence detection"
  - group: "RF Architecture"
    label: "Nominal Read Range"
    value: "> 14 (with 8 dBi antenna, ALN9740 tag)"
    unit: "m"
  - group: "RF Architecture"
    label: "Peak Read Rate"
    value: "≥ 900"
    unit: "tags/s"
  - group: "RF Architecture"
    label: "Frequency Mode"
    value: "FHSS (Frequency Hopping) or FF (Fixed Frequency)"
  - group: "Data Processing"
    label: "Read Modes"
    value: "Real-time (continuous) or Trigger-based"
  - group: "Data Processing"
    label: "Tag Cache"
    value: "1000 (on-device duplicate filtering)"
  - group: "Data Processing"
    label: "Ambient Temp Detection"
    value: "Built-in environmental temperature sensor"
  - group: "Interfaces & Power"
    label: "Network"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfaces & Power"
    label: "Serial Interfaces"
    value: "RS-232 · RS-485"
  - group: "Interfaces & Power"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfaces & Power"
    label: "GPIO"
    value: "4 × IN (optocoupler) · 4 × OUT (relay)"
  - group: "Interfaces & Power"
    label: "DC Input"
    value: "9 … 24 (nominal 12 V / 3 A)"
    unit: "VDC"
  - group: "Interfaces & Power"
    label: "Power Consumption"
    value: "10.5"
    unit: "W"
  - group: "Mechanical & Environmental"
    label: "Housing"
    value: "Aluminium alloy (effective heat dissipation)"
  - group: "Mechanical & Environmental"
    label: "Ingress Protection"
    value: "IP53"
  - group: "Mechanical & Environmental"
    label: "Operating Temperature"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mechanical & Environmental"
    label: "Storage Temperature"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mechanical & Environmental"
    label: "Humidity"
    value: "5–95 (non-condensing)"
    unit: "%"
  - group: "Mechanical & Environmental"
    label: "Dimensions (W×H×D)"
    value: "227 × 166 × 42 (with bracket: 256 × 166 × 42)"
    unit: "mm"
  - group: "Mechanical & Environmental"
    label: "Weight"
    value: "1.5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The Newland URF520 Solea is a compact industrial UHF reader built on the Impinj E710 chip, optimized for self-service checkouts, warehouse dock doors, and conveyor lines. It supports simultaneous connection of up to 4 antennas via TNC interfaces, enabling multi-zone coverage from a single controller. The built-in 1000-EPC hardware cache filters duplicates at the edge, reducing upstream network load. Opto-isolated GPIO inputs and relay outputs allow direct integration with photo-eyes, inductive loops, and stack lights without requiring intermediate PLCs.

## RF Link Budget & Power Calibration

The >14 m read range is specified for open space using an 8 dBi antenna and an ALN9740 tag. In ETSI regions, regulatory limits cap radiated power at 2 W ERP (≈ 33 dBm ERP or 35.15 dBm EIRP relative to a dipole). For a circularly polarized antenna with 8 dBiC gain (effective linear gain ≈ 5.5–6 dBi), the maximum permitted conducted TX power must be backed off to ≈ 27.5–28 dBm to remain compliant with EIRP limits. In FCC/SRRC regions, full 33 dBm (2 W) conducted output is permitted.

## Read Modes & Edge Filtering

- **Real-time Mode:** Continuous scanning with immediate data push over TCP-IP or serial ports.
- **Trigger Mode:** Scanning activates only upon an external signal (e.g., light curtain break), ensuring precise temporal alignment of the read event.
- **Caching:** On-board memory stores up to 1000 unique EPCs, suppressing redundant reads of the same tag within the antenna's field, thereby conserving host CPU and bandwidth.

## Power & Interface Matrix

| Power Source | Specification | Note |
| --- | --- | --- |
| PoE+ (802.3at) | Up to 30 W via RJ-45 | Recommended for simplified cabling (data + power in one run) |
| PoE (802.3af) | Up to 15.4 W via RJ-45 | Fully supported due to low device draw (10.5 W) |
| DC Adapter | 9–24 VDC (12 V / 3 A nominal) | Redundant or primary power via terminal block |

The 4 IN / 4 OUT GPIO matrix is fully opto-isolated, protecting the reader's logic from industrial electrical noise and voltage spikes from external machinery.

## Frequently Asked Questions (FAQ)

**Does the URF520 detect disconnected or faulty antennas?**
Yes. The device automatically detects the presence and operational status of each connected antenna. If a cable break, contact oxidation, or impedance mismatch is detected, the system immediately flags a fault, eliminating the need for manual cable tracing.

**How does the URF520 handle duplicates during continuous reading?**
The 1000-tag hardware cache filters repeated reads at the device level. Only new or state-changed tag data is forwarded to the network, saving channel bandwidth and host system processing resources.

**Can the device be powered solely via PoE without an external power supply?**
Yes. Typical power consumption is 10.5 W, which comfortably fits within the 802.3af (15.4 W) budget, and easily within 802.3at (PoE+, 30 W). A separate DC input is only required for redundancy or in environments lacking a PoE switch.
