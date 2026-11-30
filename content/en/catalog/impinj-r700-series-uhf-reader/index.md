---
title: "Impinj R700 Series Industrial 4-Port RAIN RFID Readers (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Enterprise-grade readers (R700v1, R700v2, R720) featuring EPC Gen2v2 and Impinj Gen2X™ support, Linux-based edge processing, PoE/PoE+ power, and up to 1100 tags/s read rate."
translationKey: "impinj-r700-series-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "IPJ-R700-341 / IPJ-R700-341-B / IPJ-R720-343"
manufacturer: "Impinj"
availability: "order"
image: "/uploads/catalog/impinj-r700-series-uhf-reader/Image01_1.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "Support for EPCglobal UHF Gen2 v2 / ISO 18000-63 and Impinj Gen2X™ protocol"
  - "4 monostatic RP-TNC ports (50 Ω) · read rate up to 1,100 tags/s"
  - "Flexible power: PoE (802.3af) or PoE+ (802.3at) with LLDP negotiation"
  - "Embedded Linux OS with native REST API, LLRP, and MQTT support"
  - "Die-cast aluminum chassis, IP50 rating, MIL-STD-810G shock/vibration resistance"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge Processing"
specs:
  - group: "RF Architecture"
    label: "Frequency Bands"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "RF Architecture"
    label: "Conducted TX Output Power"
    value: "10 … 33 (0.25 dB step, region dependent)"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Receiver Sensitivity"
    value: "-93 (Typical CISC 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Air Interface Protocols"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF Architecture"
    label: "Antenna Ports"
    value: "4 × Monostatic RP-TNC (50 Ω)"
  - group: "RF Architecture"
    label: "Peak Read Rate"
    value: "up to 1,100"
    unit: "tags/s"
  - group: "Compute & Memory"
    label: "Processor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1.4 GHz ARM"
  - group: "Compute & Memory"
    label: "Memory"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1.6 GHz on R700v2)"
  - group: "Compute & Memory"
    label: "Custom App Partition (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Compute & Memory"
    label: "Operating System"
    value: "Secure Linux (6.6 or 5.10 kernel) with Impinj Octane Firmware"
  - group: "Power & Interfaces"
    label: "Network & Power"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Power & Interfaces"
    label: "USB Connectivity"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Power & Interfaces"
    label: "Opto-Isolated GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pin 3.81 mm)"
  - group: "Mechanical & Environmental"
    label: "Ingress Protection"
    value: "IP50 (Die-cast Aluminum)"
  - group: "Mechanical & Environmental"
    label: "Operating Temperature"
    value: "-20 … +55 (at 31.5 dBm) / -20 … +50 (at 33 dBm)"
    unit: "°C"
  - group: "Mechanical & Environmental"
    label: "Dimensions & Weight"
    value: "21.4 × 14.9 × 3.0 (w/o brackets) · 0.96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series RAIN RFID Readers Datasheet (1)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v1.0"
    lang: "UK"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The Impinj R700 series (R700v1, R700v2, R720) are enterprise-grade 4-port RAIN RFID readers designed for high-performance IoT deployments. Built around advanced RF cores supporting EPC Gen2v2 and Impinj Gen2X™, they deliver up to 1,100 reads/second with a typical receive sensitivity of -93 dBm. The embedded Linux OS provides a secure, upgradable environment for edge data processing with native MQTT, REST API, and LLRP support, eliminating the need for heavy middleware.

## RF Link Budget & Power Calibration

Maximum conducted transmit power is 33 dBm (2 W) under PoE+ supply. In ETSI regions, the regulatory radiated limit is 2 W ERP (≈ 35.15 dBm EIRP relative to a dipole). When using a circularly polarized antenna with 8 dBiC gain (effective linear gain ≈ 5.5–6 dBi), the conducted power must be backed off to ≈ 29 dBm to remain compliant with EIRP limits. In FCC/SRRC regions, the full 33 dBm conducted output is permissible.

## Power & GPIO Matrix

| Model | PoE (802.3af) | PoE+ (802.3at) | Note |
| --- | --- | --- | --- |
| R700v1 | Supported (max 30 dBm) | Supported (max 33 dBm) | LLDP negotiation |
| R700v2 | Not supported | Required (max 33 dBm) | Requires PoE+ for all modes |
| R720 | Supported (max 20 dBm) | Supported (max 33 dBm) | LLDP negotiation |

GPIO (2 IN / 3 OUT) is fully optically isolated. Connector: Phoenix Contact 9-pin, 3.81 mm pitch. Inputs accept 3–30 V (Logic 1), outputs provide switching up to 1.5 A (Source/Sink).

## Frequently Asked Questions (FAQ)

**Can the reader be powered via standard PoE (802.3af)?**
Yes, for R700v1 and R720 models, but maximum transmit power will be limited (30 dBm and 20 dBm, respectively). The R700v2 model requires PoE+ for any operation.

**What does Impinj Gen2X™ support provide?**
It is an enhancement to the RAIN standard that improves inventory speed, increases read range, and efficiently manages large tag populations, operating seamlessly alongside standard Gen2 tags without conflicts.

**How much on-device memory is available for custom applications?**
The Custom Application Partition (CAP) provides 256 MB on R700v1/R720 and 768 MB on R700v2, allowing robust edge-processing logic to be deployed directly on the reader.
