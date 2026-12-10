---
title: "Impinj R700-serien industrielle 4-ports RAIN RFID-lesere (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Lesere i bedriftsklasse (R700v1, R700v2, R720) med støtte for EPC Gen2v2 og Impinj Gen2X™, Linux-basert edge-behandling, PoE/PoE+-strøm og opptil 1 100 tagger/s lesehastighet."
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
  - "Støtte for EPCglobal UHF Gen2 v2 / ISO 18000-63 og protokollen Impinj Gen2X™"
  - "4 monostatiske RP-TNC-porter (50 Ω) · lesehastighet opptil 1 100 tagger/s"
  - "Fleksibel strøm: PoE (802.3af) eller PoE+ (802.3at) med LLDP-forhandling"
  - "Innebygd Linux OS med innebygd støtte for REST API, LLRP og MQTT"
  - "Støpt aluminiumschassis, IP50-tetning, støt- og vibrasjonsbestandig iht. MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge-behandling"
specs:
  - group: "RF-arkitektur"
    label: "Frekvensbånd"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "RF-arkitektur"
    label: "Ledende TX-uteffekt"
    value: "10 … 33 (0,25 dB trinn, regionavhengig)"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Mottakerfølsomhet"
    value: "-93 (Typisk CISC 90% PSR), Ideell: -94"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Luftgrensesnittsprotokoller"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-arkitektur"
    label: "Antenneporter"
    value: "4 × Monostatisk RP-TNC (50 Ω)"
  - group: "RF-arkitektur"
    label: "Maksimal lesehastighet"
    value: "opptil 1 100"
    unit: "tagger/s"
  - group: "Beregning og minne"
    label: "Prosessor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Beregning og minne"
    label: "Minne"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz på R700v2)"
  - group: "Beregning og minne"
    label: "Partisjon for egne apper (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Beregning og minne"
    label: "Operativsystem"
    value: "Sikker Linux (6.6 eller 5.10 kjerne) med Impinj Octane-fastvare"
  - group: "Strøm og grensesnitt"
    label: "Nettverk og strøm"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Strøm og grensesnitt"
    label: "USB-tilkobling"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Strøm og grensesnitt"
    label: "Optoisolert GPIO"
    value: "2 × INN · 3 × UT (Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mekanikk og miljø"
    label: "Kapslingsgrad"
    value: "IP50 (Støpt aluminium)"
  - group: "Mekanikk og miljø"
    label: "Driftstemperatur"
    value: "-20 … +55 (ved 31,5 dBm) / -20 … +50 (ved 33 dBm)"
    unit: "°C"
  - group: "Mekanikk og miljø"
    label: "Dimensjoner og vekt"
    value: "21,4 × 14,9 × 3,0 (uten braketter) · 0,96"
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
## Teknisk oversikt og systemrolle

Impinj R700-serien (R700v1, R700v2, R720) er 4-ports RAIN RFID-lesere i bedriftsklasse utviklet for krevende IoT-installasjoner. Bygget rundt avanserte RF-kjerner med støtte for EPC Gen2v2 og Impinj Gen2X™ leverer de opptil 1 100 lesninger/sekund med en typisk mottakerfølsomhet på -93 dBm. Det innebygde Linux-operativsystemet gir et sikkert, oppgraderbart miljø for edge-databehandling med innebygd MQTT-, REST API- og LLRP-støtte, noe som fjerner behovet for tung mellomvare.

## RF-linkbudsjett og effektkalibrering

Maksimal ledende sendeeffekt er 33 dBm (2 W) ved PoE+-forsyning. I ETSI-regioner er den lovpålagte utstrålte grensen 2 W ERP (≈ 35,15 dBm EIRP relativt til en dipol). Ved bruk av en sirkulærpolarisert antenne med 8 dBiC forsterkning (effektiv lineær forsterkning ≈ 5,5–6 dBi) må ledende effekt reduseres til ≈ 29 dBm for å overholde EIRP-grensene. I FCC/SRRC-regioner er full 33 dBm ledende utgangseffekt tillatt.

## Matrise for strøm og GPIO

| Modell | PoE (802.3af) | PoE+ (802.3at) | Merknad |
| --- | --- | --- | --- |
| R700v1 | Støttes (maks 30 dBm) | Støttes (maks 33 dBm) | LLDP-forhandling |
| R700v2 | Støttes ikke | Påkrevd (maks 33 dBm) | Krever PoE+ i alle moduser |
| R720 | Støttes (maks 20 dBm) | Støttes (maks 33 dBm) | LLDP-forhandling |

GPIO (2 INN / 3 UT) er fullstendig optisk isolert. Kontakt: Phoenix Contact 9-polet, 3,81 mm deling. Innganger aksepterer 3–30 V (logisk 1), utganger bryter opptil 1,5 A (Source/Sink).

## Ofte stilte spørsmål (FAQ)

**Kan leseren strømforsynes via standard PoE (802.3af)?**
Ja, for modellene R700v1 og R720, men maksimal sendeeffekt begrenses (henholdsvis 30 dBm og 20 dBm). Modellen R700v2 krever PoE+ for all drift.

**Hva gir støtten for Impinj Gen2X™?**
Det er en forbedring av RAIN-standarden som øker varetellingshastigheten, utvider leserekkevidden og håndterer store taggpopulasjoner effektivt, samtidig som den virker sømløst sammen med vanlige Gen2-tagger uten konflikter.

**Hvor mye minne på enheten er tilgjengelig for egne applikasjoner?**
Custom Application Partition (CAP) gir 256 MB på R700v1/R720 og 768 MB på R700v2, slik at omfattende edge-logikk kan kjøres direkte på leseren.
