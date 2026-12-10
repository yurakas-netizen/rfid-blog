---
title: "Impinj R700-serien industriella 4-portars RAIN RFID-läsare (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Företagsklassade läsare (R700v1, R700v2, R720) med stöd för EPC Gen2v2 och Impinj Gen2X™, Linux-baserad edge-bearbetning, PoE/PoE+-matning och upp till 1 100 taggar/s läshastighet."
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
  - "Stöd för EPCglobal UHF Gen2 v2 / ISO 18000-63 och protokollet Impinj Gen2X™"
  - "4 monostatiska RP-TNC-portar (50 Ω) · läshastighet upp till 1 100 taggar/s"
  - "Flexibel strömförsörjning: PoE (802.3af) eller PoE+ (802.3at) med LLDP-förhandling"
  - "Inbyggt Linux OS med inbyggt stöd för REST API, LLRP och MQTT"
  - "Gjutet aluminiumchassi, kapslingsklass IP50, stöt- och vibrationstålighet enligt MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge-bearbetning"
specs:
  - group: "RF-arkitektur"
    label: "Frekvensband"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "RF-arkitektur"
    label: "Ledande TX-uteffekt"
    value: "10 … 33 (steg om 0,25 dB, regionberoende)"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Mottagningskänslighet"
    value: "-93 (Typisk CISC 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Luftgränssnittsprotokoll"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-arkitektur"
    label: "Antennportar"
    value: "4 × Monostatisk RP-TNC (50 Ω)"
  - group: "RF-arkitektur"
    label: "Maximal läshastighet"
    value: "upp till 1 100"
    unit: "taggar/s"
  - group: "Beräkning & Minne"
    label: "Processor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Beräkning & Minne"
    label: "Minne"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz på R700v2)"
  - group: "Beräkning & Minne"
    label: "Partition för egna appar (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Beräkning & Minne"
    label: "Operativsystem"
    value: "Säker Linux (kärna 6.6 eller 5.10) med Impinj Octane-firmware"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Nätverk & Ström"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Strömförsörjning & Gränssnitt"
    label: "USB-anslutning"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Optoisolerad GPIO"
    value: "2 × IN · 3 × UT (Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mekanik & Miljö"
    label: "Kapslingsklass"
    value: "IP50 (gjuten aluminium)"
  - group: "Mekanik & Miljö"
    label: "Driftstemperatur"
    value: "-20 … +55 (vid 31,5 dBm) / -20 … +50 (vid 33 dBm)"
    unit: "°C"
  - group: "Mekanik & Miljö"
    label: "Mått & Vikt"
    value: "21,4 × 14,9 × 3,0 (utan fästen) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Datasheet (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk översikt och systemroll

Impinj R700-serien (R700v1, R700v2, R720) är företagsklassade 4-portars RAIN RFID-läsare utvecklade för krävande IoT-installationer. Byggda kring avancerade RF-kärnor med stöd för EPC Gen2v2 och Impinj Gen2X™ levererar de upp till 1 100 läsningar/sekund med en typisk mottagningskänslighet på -93 dBm. Det inbyggda Linux-systemet ger en säker, uppgraderingsbar miljö för edge-databearbetning med inbyggt stöd för MQTT, REST API och LLRP, vilket eliminerar behovet av tung mellanvara.

## RF-länkbudget och effektkalibrering

Maximal ledande sändningseffekt är 33 dBm (2 W) vid PoE+-matning. I ETSI-regioner är den lagstadgade utstrålade gränsen 2 W ERP (≈ 35,15 dBm EIRP relativt en dipol). Vid användning av en cirkulärpolariserad antenn med 8 dBiC förstärkning (effektiv linjär förstärkning ≈ 5,5–6 dBi) måste den ledande effekten sänkas till ≈ 29 dBm för att följa EIRP-gränsvärdena. I FCC/SRRC-regioner är full 33 dBm ledande uteffekt tillåten.

## Matris för strömförsörjning och GPIO

| Modell | PoE (802.3af) | PoE+ (802.3at) | Anmärkning |
| --- | --- | --- | --- |
| R700v1 | Stöds (max 30 dBm) | Stöds (max 33 dBm) | LLDP-förhandling |
| R700v2 | Stöds ej | Krävs (max 33 dBm) | Kräver PoE+ i alla lägen |
| R720 | Stöds (max 20 dBm) | Stöds (max 33 dBm) | LLDP-förhandling |

GPIO (2 IN / 3 UT) är helt optiskt isolerad. Kontakt: Phoenix Contact 9-polig, 3,81 mm delning. Ingångarna accepterar 3–30 V (logisk 1), utgångarna bryter upp till 1,5 A (Source/Sink).

## Vanliga frågor (FAQ)

**Kan läsaren drivas via vanlig PoE (802.3af)?**
Ja, för modellerna R700v1 och R720, men den maximala sändningseffekten begränsas (30 dBm respektive 20 dBm). Modellen R700v2 kräver PoE+ för all drift.

**Vad erbjuder stödet för Impinj Gen2X™?**
Det är en förbättring av RAIN-standarden som ökar inventeringshastigheten, förlänger läsavståndet och hanterar stora taggpopulationer effektivt, och fungerar sömlöst parallellt med vanliga Gen2-taggar utan konflikter.

**Hur mycket minne finns tillgängligt på enheten för egna applikationer?**
Partitionen Custom Application Partition (CAP) ger 256 MB på R700v1/R720 och 768 MB på R700v2, vilket gör det möjligt att köra omfattande edge-logik direkt på läsaren.
