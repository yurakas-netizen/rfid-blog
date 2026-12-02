---
title: "CAEN Quattro stationær UHF RFID-læser (model R4321P, 4 porte)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompakt 4-portet stationær RAIN UHF RFID-læser med op til +31.5 dBm ledet TX-effekt (ETSI), -84 dBm modtagerfølsomhed, IEEE 802.3af PoE, indlejret Debian Linux og optoisolerede GPIO."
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
  - "4 monostatiske RP-TNC-antenneporte (50 Ω), der leverer op til +31.5 dBm (1.4 W) ledet TX-effekt i ETSI-bånd"
  - "-84 dBm modtagerfølsomhed med Gen2 Dense Reader Mode (DRM)-styring"
  - "Enkeltkabel IEEE 802.3af PoE (12.95 W) eller ekstern 5 VDC (12 W) strømforsyning"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor, der kører indlejret Debian Linux med intern scripting og Java-understøttelse"
  - "4 optoisolerede GPIO-linjer (2 IN / 2 OUT) via 10-polet skrueterminalblok i et slankt 27 mm kabinet"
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
  - group: "RF-egenskaber"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kanaler) / 902–928 (50 kanaler)"
    unit: "MHz"
  - group: "RF-egenskaber"
    label: "Ledet TX-udgangseffekt"
    value: "Op til +31.5 (1.4 W ETSI) / Op til +30.0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "Maks. modtagerfølsomhed"
    value: "-84"
    unit: "dBm"
  - group: "Beregning og software"
    label: "Processor og operativsystem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Indlejret Debian Linux"
  - group: "Strøm og grænseflader"
    label: "Strømforsyningsmuligheder"
    value: "IEEE 802.3af PoE (12.95 W) eller 5 VDC (12 W)"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Mål og vægt"
    value: "210 × 140 × 27 · 740"
    unit: "g"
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
## Teknisk oversigt og systemrolle

**CAEN Quattro (model R4321P)** er en kompakt, 4-portet stationær RAIN UHF RFID-læser, der er designet til detailporte, smarte hylder og flaskehalse på lageret. Med en slank profil på kun **27 mm** leverer den op til **+31.5 dBm (1.4 W)** ledet udgangseffekt på tværs af fire monostatiske RP-TNC-porte. 

Drevet af en **ARM9 @ 400 MHz**-processor med indlejret **Debian Linux** understøtter enheden lokale Java-applikationer, brugerdefineret scripting og direkte tilslutning af USB-perifere enheder uden behov for en ekstern pc.

## Nøglespecifikationer og grænseflader

* **RF og strøm:** Kører på ETSI/FCC-frekvenser med op til +31.5 dBm effekt, -84 dBm følsomhed og standard **IEEE 802.3af PoE** (12.95 W) eller 5 VDC-strøm.
* **Konnektivitet og I/O:** Har Gigabit Ethernet, USB Host/Device-porte og 2 optoisolerede digitale indgange / 2 solid-state-relæudgange via en skrueterminal.
* **Miljø:** Indkapslet i et IP30-rated kabinet, der er bygget til indendørs drift fra -10 °C til +55 °C.

## Ofte stillede spørgsmål (FAQ)

* **Kræver den PoE+ (802.3at)?** Nej, fuld +31.5 dBm effekt opnås ved brug af standard **IEEE 802.3af PoE** eller en 5 VDC-forsyning.
* **Hvad bruges USB Host-porten til?** Den giver mulighed for at tilslutte eksterne perifere enheder som stregkodescannere eller printere direkte til den Linux-baserede læser.
* **Hvordan sammenligner den sig med CAEN Lepton4 (R4328P)?** Begge deler identiske dimensioner (210 × 140 × 27 mm), 4 RP-TNC-porte og PoE-specifikationer, mens Lepton4 opgraderer til Impinj E710-chippen for forbedret -90 dBm følsomhed.
