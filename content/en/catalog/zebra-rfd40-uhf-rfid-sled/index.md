---
title: "Zebra RFD40 UHF RFID Sled (Standard / Premium / Premium Plus)"
slug: "zebra-rfd40-uhf-rfid-sled"
description: "Ergonomic handheld RAIN UHF RFID sled achieving 1,300+ tags/s with eConnex direct-attach interface, optional Wi-Fi 6, Bluetooth 5.3, integrated 2D imager, and 7,000 mAh battery."
translationKey: "zebra-rfd40-uhf-rfid-sled"
date: 2026-11-30T18:51:00Z
weight: 30
catalogType: "handheld"
sku: "RFD4031-G00B700-E8"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-rfd40-uhf-rfid-sled/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Peak read rate exceeding 1,300 tags/s with 0 to +30 dBm EIRP output and 6+ m (20+ ft) nominal read range"
  - "Tool-free eConnex 8-pin direct electro-mechanical mount for Zebra mobile computers plus USB-C host port"
  - "Premium & Premium Plus tiers add Bluetooth 5.3, NFC tap-to-pair, and Wi-Fi 6 (802.11ax) OTA management"
  - "Premium Plus SKU integrates an SE4100 1D/2D barcode imager for non-scanner host devices"
  - "Quick-release 7,000 mAh PowerPrecision+ Li-Ion battery with IP54 sealing and 1.5 m concrete drop rating"
tags:
  - "UHF RFID"
  - "Zebra"
  - "Handheld Sled"
  - "eConnex"
  - "Retail Inventory"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "RF System Output Power"
    value: "0 … +30.0 (EIRP)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Peak Tag Read Rate"
    value: "1,300+"
    unit: "tags/s"
  - group: "RF Characteristics"
    label: "Nominal Read Range"
    value: "6+ (20+ ft)"
    unit: "m"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Hardware Tiers & Connectivity"
    label: "RFD40 Standard (RFD4030)"
    value: "eConnex 8-pin + USB-C (no BT, no Wi-Fi, no barcode)"
  - group: "Hardware Tiers & Connectivity"
    label: "RFD40 Premium (RFD4031)"
    value: "eConnex + USB-C + Bluetooth 5.3 + NFC + Wi-Fi 6 (802.11ax)"
  - group: "Hardware Tiers & Connectivity"
    label: "RFD40 Premium Plus (RFD4031)"
    value: "Premium features + Integrated Zebra SE4100 1D/2D Imager"
  - group: "Power & Ergonomics"
    label: "Battery Capacity"
    value: "7,000 mAh PowerPrecision+ Li-Ion (quick-release)"
    unit: "mAh"
  - group: "Power & Ergonomics"
    label: "User Input & Feedback"
    value: "Tri-function programmable trigger · Decode/Battery LEDs · Beeper"
  - group: "Physical & Environmental"
    label: "Ingress Protection"
    value: "IP54"
  - group: "Physical & Environmental"
    label: "Drop & Tumble Durability"
    value: "1.5 m (5 ft) to concrete · 500 tumbles at 0.5 m"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-10 … +50"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
    value: "151 × 84 × 166.5 · 541 g (556 g Premium Plus)"
    unit: "mm"
documents:
  - title: "Zebra RFD40 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-rfd40-uhf-rfid-sled/rfd40-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The **Zebra RFD40** is a modular UHF RAIN RFID sled engineered to convert standard enterprise mobile computers (such as Zebra TC21/TC26, TC22/TC27, EC50/EC55, or third-party Android/iOS smartphones) into high-speed handheld RFID terminals. Delivering over **1,300 tag reads per second** and up to **+30 dBm EIRP** radiated power, it is widely deployed for retail floor cycle counting, backroom receiving, and item-level Geolocation / Item Finder workflows.

Instead of relying solely on legacy Bluetooth serial pairing, the RFD40 introduces Zebra's **eConnex™** 8-pin electro-mechanical interface—providing a zero-latency wired data bus and pass-through charging between the sled and the docked mobile computer.

## Model Tier Comparison (Standard vs. Premium vs. Premium Plus)

All three RFD40 variants share the exact same UHF RF engine, **7,000 mAh** grip battery, and IP54 mechanical chassis, differing strictly in host connectivity and optical scanning hardware:

| Feature / Hardware Module | RFD40 Standard (`RFD4030`) | RFD40 Premium (`RFD4031`) | RFD40 Premium Plus (`RFD4031`) |
| :--- | :--- | :--- | :--- |
| **eConnex™ 8-Pin Direct Mount** | Yes | Yes | Yes |
| **USB-C Host Interface** | Yes | Yes | Yes |
| **Bluetooth 5.3 + NFC Tap-to-Pair** | No | Yes | Yes |
| **Wi-Fi 6 (802.11ax) OTA Management** | No | Yes | Yes |
| **Integrated 1D/2D Barcode Scanner** | No | No | Yes (Zebra SE4100) |
| **Weight (with 7,000 mAh Battery)** | 541 g | 541 g | 556 g |

*System design note:* Use **RFD40 Standard** when docking Zebra mobile computers that already have a built-in barcode imager via an eConnex adaptor. Choose **RFD40 Premium Plus** when pairing via Bluetooth with consumer iOS/Android phones or tablets that lack an industrial 2D scan engine.

## Tri-Function Trigger & Power Architecture

* **Programmable Tri-Function Trigger:** The primary pistol-grip trigger can be mapped in software across three distinct operational states—for example, upper pull for **UHF RFID inventory**, lower pull for **1D/2D barcode capture**, and auxiliary action for **Item Finder** Geiger-counter mode.
* **Balanced 7,000 mAh Battery:** The quick-release PowerPrecision+ Li-Ion pack sits inside the pistol handle rather than behind the screen, lowering the center of gravity to prevent wrist fatigue during multi-hour inventory shifts.
* **Dual-Device Charging Cups:** Single-slot and 5-slot ShareCradle docks charge both the RFD40 sled and the docked Zebra mobile computer simultaneously through the eConnex pogo pins.

## Host Integration & SDK Ecosystem

1. **Zebra RFID SDK (Android, iOS, Windows):** Provides unified APIs for inventory filtering, tag memory read/write (EPC, TID, User banks), dynamic TX power attenuation (0–30 dBm), and RSSI-driven proximity beeping.
2. **USB-C HID / Serial Emulation:** Allows direct tethered operation with Windows laptops, tablets, or fixed workstation kiosks without wireless pairing.
3. **Wi-Fi 6 Fleet Provisioning (Premium / Premium Plus):** Enables IT administrators to push firmware updates and RF region profiles over-the-air without physically docking each sled.

## Frequently Asked Questions (FAQ)

### Can the RFD40 Standard connect to a smartphone over Bluetooth?

No. The **RFD40 Standard (`RFD4030`)** has no Bluetooth or Wi-Fi radio; it communicates exclusively via the physical **eConnex** adaptor pins or the bottom **USB-C** port. For wireless Bluetooth pairing with Android, iOS, or Windows hosts, you must select the **RFD40 Premium** or **Premium Plus (`RFD4031`)**.

### How does the RFD40 differ from the ultra-rugged Zebra RFD90?

The **RFD40** is designed for retail, hospitality, and light warehouse environments with **IP54** sealing, a **1.5 m** concrete drop rating, and a **6+ m** nominal read range. The **RFD90** targets heavy industrial yards, cold storage (-20 °C), and manufacturing with dual **IP65/IP67** sealing, **1.8 m** drop protection, and extended-range antenna options reaching up to **22 m (75 ft)**.

### Does the sled drain the battery of the docked mobile computer?

No. The RFD40 runs off its own internal **7,000 mAh** PowerPrecision+ battery and does not draw power from the docked terminal. When placed into a Zebra ShareCradle, both devices charge concurrently.
