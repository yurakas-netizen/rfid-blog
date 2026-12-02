---
title: "CAEN Quattro Fixed UHF RFID Reader (Model R4321P, 4-Port)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Compact 4-port RAIN UHF RFID fixed reader featuring up to +31.5 dBm conducted TX power (ETSI), -84 dBm receive sensitivity, IEEE 802.3af PoE, embedded Debian Linux, and opto-isolated GPIO."
translationKey: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "WR4321PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "4 monostatic RP-TNC antenna ports (50 Ω) delivering up to +31.5 dBm (1.4 W) conducted TX power in ETSI bands"
  - "-84 dBm receiver sensitivity with Gen2 Dense Reader Mode (DRM) management"
  - "Single-cable IEEE 802.3af PoE (12.95 W) or external 5 VDC (12 W) power supply"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor running embedded Debian Linux with internal scripting and Java support"
  - "4 optically isolated GPIO lines (2 IN / 2 OUT) via 10-pole screw terminal block in a slim 27 mm chassis"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Fixed Reader"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Conducted TX Output Power"
    value: "Up to +31.5 (1.4 W ETSI) / Up to +30.0 (1 W FCC)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Max Receive Sensitivity"
    value: "-84"
    unit: "dBm"
  - group: "Compute & Software"
    label: "Processor & Operating System"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Embedded Debian Linux"
  - group: "Power & Interfaces"
    label: "Power Supply Options"
    value: "IEEE 802.3af PoE (12.95 W) or 5 VDC (12 W)"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
    value: "210 × 140 × 27 · 740 g"
    unit: "mm"
documents:
  - title: "CAEN Quattro (R4321P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Caen_R4321P_Quattro_datasheet.pdf"
    lang: "EN"
  - title: "CAEN Quattro (R4321P) — Technical Information Manual (Rev. 05)"
    docType: "manual"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/R4321P_Quattro_Technical-Information-Manual_Rev_05.pdf"
    version: "Rev. 05"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The **CAEN Quattro (Model R4321P)** is a compact, 4-port RAIN UHF RFID fixed reader designed for retail portals, smart shelves, and warehouse choke points. With a slim profile of just **27 mm**, it delivers up to **+31.5 dBm (1.4 W)** of conducted output power across four monostatic RP-TNC ports. 

Running on an **ARM9 @ 400 MHz** processor with embedded **Debian Linux**, the device supports local Java applications, custom scripting, and direct USB peripheral connections without needing an external PC.

## Key Specifications & Interfaces

* **RF & Power:** Operates on ETSI/FCC frequencies with up to +31.5 dBm power, -84 dBm sensitivity, and standard **IEEE 802.3af PoE** (12.95 W) or 5 VDC power.
* **Connectivity & I/O:** Features Gigabit Ethernet, USB Host/Device ports, and 2 optically isolated digital inputs / 2 solid-state relay outputs via a screw terminal.
* **Environment:** Housed in an IP30-rated enclosure built for indoor operation from -10 °C to +55 °C.

## Frequently Asked Questions (FAQ)

* **Does it require PoE+ (802.3at)?** No, full +31.5 dBm power is achieved using standard **IEEE 802.3af PoE** or a 5 VDC supply.
* **What is the USB Host port for?** It allows connecting external peripherals like barcode scanners or printers directly to the Linux-based reader.
* **How does it compare to the CAEN Lepton4 (R4328P)?** Both share identical dimensions (210 × 140 × 27 mm), 4 RP-TNC ports, and PoE specs, while the Lepton4 upgrades to the Impinj E710 chip for improved -90 dBm sensitivity.
