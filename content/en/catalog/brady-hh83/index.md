---
title: "Brady HH83 UHF Reader (1-Port, IP65)"
slug: "brady-hh83"
description: ">-"
translationKey: "brady-hh83"
date: 2026-11-29T09:00:00Z
weight: 10
catalogType: "reader"
manufacturer: "Brady"
availability: "in_stock"
image: "/uploads/catalog/brady-hh83/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "1 antenna port · up to +33 dBm conducted TX output"
  - "-80 dBm receiver sensitivity · peak read rate 1,000 tags/s"
  - "Interfaces: WiFi, BLE, USB"
  - "Air protocols: EPC Gen2v2, ISO 18000-63, RAIN RFID · Host API: NUR API"
  - "Enclosure rating: IP65"
tags:
  - "UHF RFID"
  - "RAIN RFID"
  - "IP65"
  - "NUR API"
specs:
  - group: "RF Architecture"
    label: "Frequency Band"
    value: "902–928 MHz"
    unit: "MHz"
  - group: "RF Architecture"
    label: "Conducted TX Output Power"
    value: "up to +33"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Receiver Sensitivity"
    value: "-80"
    unit: "dBm"
  - group: "RF Architecture"
    label: "Air Interface Protocols"
    value: "EPC Gen2v2 · ISO 18000-63 · RAIN RFID"
  - group: "RF Architecture"
    label: "Antenna Ports"
    value: "1 × RF port"
  - group: "RF Architecture"
    label: "Peak Read Rate"
    value: "up to 1,000"
    unit: "tags/s"
  - group: "RF Architecture"
    label: "Reference Read Range"
    value: "up to 15.2"
    unit: "m"
  - group: "Edge Compute & Memory"
    label: "SoC / OS / Memory"
    value: "Octa-core ARM Cortex-A53 1.8GHz · Android 10 · 2 GB RAM"
  - group: "Edge Compute & Memory"
    label: "Host Integration Protocols"
    value: "NUR API"
  - group: "Power & Interfaces"
    label: "Host & Network Interfaces"
    value: "WiFi · BLE · USB"
  - group: "Power & Interfaces"
    label: "Battery Capacity"
    value: "6700"
    unit: "mAh"
  - group: "Mechanical & Environmental"
    label: "Ingress Protection"
    value: "IP65"
  - group: "Mechanical & Environmental"
    label: "Dimensions & Weight"
    value: "212×83×133 mm"
documents:
  - title: "PDF Get High-Performance RFID & Barcode Scanning"
    docType: "datasheet"
    file: "https://4041669.fs1.hubspotusercontent-na1.net/hubfs/4041669/Code/Brady_HH83_HH85_RFID_Datasheet.pdf"
    lang: "EN"
  - title: "PDF The Futureproof and Durable Choice for Data Collection - Nordic Id Hh83"
    docType: "datasheet"
    file: "https://www.nordicid.com/wp-content/uploads/Nordic_ID_HH83-_datasheet_1v3.pdf"
    lang: "EN"
---
## Technical Overview & System Role

**Brady HH83** (Brady) is a handheld uhf reader compliant with EPC Gen2v2 / ISO 18000-63 / RAIN RFID equipped with 1 RF antenna port.

Peak inventory throughput: **1,000 tags/s**. Receiver sensitivity: **-80 dBm**. Reference read distance: **up to 15.2 m**.

## RF Link Budget & Regulatory Alignment

Under ETSI EN 302 208 (865.6–867.6 MHz), maximum radiated power is limited to 2 W ERP (≈ 35.15 dBm EIRP); under FCC Part 15.247 (902–928 MHz), the limit is 36.0 dBm EIRP:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Maximum conducted TX output on **Brady HH83** is **+33 dBm**. With a 3 m LMR-240 feedline (~0.7 dB loss) and an 8.5 dBiC circular antenna (~5.5 dBi linear gain), conducted TX must be capped at **+30.25 dBm** for ETSI compliance.

## Specification Matrix

| Group | Parameter | Value |
| :--- | :--- | :--- |
| RF Architecture | Frequency Band | 902–928 MHz MHz |
| RF Architecture | Conducted TX Output Power | up to +33 dBm |
| RF Architecture | Receiver Sensitivity | -80 dBm |
| RF Architecture | Air Interface Protocols | EPC Gen2v2 · ISO 18000-63 · RAIN RFID |
| RF Architecture | Antenna Ports | 1 × RF port |
| RF Architecture | Peak Read Rate | up to 1,000 tags/s |
| RF Architecture | Reference Read Range | up to 15.2 m |
| Edge Compute & Memory | SoC / OS / Memory | Octa-core ARM Cortex-A53 1.8GHz · Android 10 · 2 GB RAM |
| Edge Compute & Memory | Host Integration Protocols | NUR API |
| Power & Interfaces | Host & Network Interfaces | WiFi · BLE · USB |
| Power & Interfaces | Battery Capacity | 6700 mAh |
| Mechanical & Environmental | Ingress Protection | IP65 |
| Mechanical & Environmental | Dimensions & Weight | 212×83×133 mm |

## Host & Hardware Interfaces

* **Physical Interfaces:** WiFi, BLE, USB
* **Host / Edge Protocols:** NUR API
