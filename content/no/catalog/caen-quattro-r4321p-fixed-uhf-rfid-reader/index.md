---
title: "CAEN Quattro fast UHF RFID-leser (modell R4321P, 4-port)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompakt 4-ports fast RAIN UHF RFID-leser med opptil +31,5 dBm ledende TX-effekt (ETSI), -84 dBm mottakerfølsomhet, IEEE 802.3af PoE, innebygd Debian Linux og optoisolert GPIO."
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
  - "4 monostatiske RP-TNC-antenneporter (50 Ω) som leverer opptil +31,5 dBm (1,4 W) ledende TX-effekt i ETSI-bånd"
  - "-84 dBm mottakerfølsomhet med styring av Gen2 Dense Reader Mode (DRM)"
  - "Énkabel IEEE 802.3af PoE (12,95 W) eller ekstern 5 VDC (12 W) strømforsyning"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz)-prosessor med innebygd Debian Linux, intern skripting og Java-støtte"
  - "4 optisk isolerte GPIO-linjer (2 INN / 2 UT) via 10-polet skruklemme i et slankt 27 mm chassis"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Fast leser"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledende TX-uteffekt"
    value: "Opptil +31,5 (1,4 W ETSI) / Opptil +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal mottakerfølsomhet"
    value: "-84"
    unit: "dBm"
  - group: "Beregning og programvare"
    label: "Prosessor og operativsystem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Innebygd Debian Linux"
  - group: "Strøm og grensesnitt"
    label: "Strømforsyningsalternativer"
    value: "IEEE 802.3af PoE (12,95 W) eller 5 VDC (12 W)"
  - group: "Fysisk og miljø"
    label: "Dimensjoner og vekt"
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
## Teknisk oversikt og systemrolle

**CAEN Quattro (modell R4321P)** er en kompakt, 4-ports fast RAIN UHF RFID-leser utviklet for butikkportaler, smarte hyller og sluser på lageret. Med en slank profil på bare **27 mm** leverer den opptil **+31,5 dBm (1,4 W)** ledende utgangseffekt over fire monostatiske RP-TNC-porter. 

Ved å kjøre på en **ARM9 @ 400 MHz**-prosessor med innebygd **Debian Linux** støtter enheten lokale Java-applikasjoner, tilpassede skript og direkte USB-tilkoblet tilleggsutstyr uten behov for en ekstern PC.

## Viktige spesifikasjoner og grensesnitt

* **RF og strøm:** Fungerer på ETSI/FCC-frekvenser med opptil +31,5 dBm effekt, -84 dBm følsomhet og standard **IEEE 802.3af PoE** (12,95 W) eller 5 VDC-strøm.
* **Tilkobling og I/O:** Har Gigabit Ethernet, USB Host/Device-porter og 2 optisk isolerte digitale innganger / 2 halvlederreléutganger via skruklemme.
* **Miljø:** Plassert i et IP30-klassifisert kabinett bygget for innendørs drift fra -10 °C til +55 °C.

## Ofte stilte spørsmål (FAQ)

* **Krever den PoE+ (802.3at)?** Nei, full +31,5 dBm effekt oppnås med standard **IEEE 802.3af PoE** eller en 5 VDC-forsyning.
* **Hva brukes USB Host-porten til?** Den gjør det mulig å koble eksterne enheter som strekkodeskannere eller skrivere direkte til den Linux-baserte leseren.
* **Hvordan skiller den seg fra CAEN Lepton4 (R4328P)?** Begge har identiske mål (210 × 140 × 27 mm), 4 RP-TNC-porter og PoE-spesifikasjoner, mens Lepton4 oppgraderer til chippet Impinj E710 for forbedret -90 dBm følsomhet.
