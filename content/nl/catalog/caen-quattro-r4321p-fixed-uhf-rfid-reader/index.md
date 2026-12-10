---
title: "CAEN Quattro vaste UHF RFID-lezer (Model R4321P, 4-poorts)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Compacte 4-poorts RAIN UHF RFID vaste lezer met tot +31,5 dBm geleid TX-vermogen (ETSI), -84 dBm ontvangstgevoeligheid, IEEE 802.3af PoE, embedded Debian Linux en opto-geïsoleerde GPIO."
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
  - "4 monostatische RP-TNC-antennepoorten (50 Ω) met tot +31,5 dBm (1,4 W) geleid TX-vermogen in ETSI-banden"
  - "-84 dBm ontvangergevoeligheid met Gen2 Dense Reader Mode (DRM)-beheer"
  - "Enkelkabel IEEE 802.3af PoE (12,95 W) of externe 5 VDC (12 W) voeding"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor met embedded Debian Linux, interne scripting en Java-ondersteuning"
  - "4 optisch geïsoleerde GPIO-lijnen (2 IN / 2 OUT) via 10-polig schroefklemmenblok in een slank 27 mm chassis"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Vaste Lezer"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF-kenmerken"
    label: "Frequentieband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan.) / 902–928 (50 kan.)"
    unit: "MHz"
  - group: "RF-kenmerken"
    label: "Geleid TX-uitgangsvermogen"
    value: "Tot +31,5 (1,4 W ETSI) / Tot +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Max. ontvangstgevoeligheid"
    value: "-84"
    unit: "dBm"
  - group: "Compute en software"
    label: "Processor en besturingssysteem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Embedded Debian Linux"
  - group: "Voeding en interfaces"
    label: "Voedingsopties"
    value: "IEEE 802.3af PoE (12,95 W) of 5 VDC (12 W)"
  - group: "Fysiek en omgeving"
    label: "Afmetingen en gewicht"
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
## Technisch overzicht en systeemrol

De **CAEN Quattro (Model R4321P)** is een compacte 4-poorts RAIN UHF RFID vaste lezer voor winkelportalen, slimme schappen en magazijndoorgangen. Met een slank profiel van slechts **27 mm** levert hij tot **+31,5 dBm (1,4 W)** geleid uitgangsvermogen over vier monostatische RP-TNC-poorten.

Draaiend op een **ARM9 @ 400 MHz**-processor met embedded **Debian Linux** ondersteunt het apparaat lokale Java-applicaties, eigen scripting en directe USB-randapparatuur zonder dat een externe pc nodig is.

## Belangrijkste specificaties en interfaces

* **RF & Voeding:** Werkt op ETSI/FCC-frequenties tot +31,5 dBm vermogen, -84 dBm gevoeligheid en standaard **IEEE 802.3af PoE** (12,95 W) of 5 VDC voeding.
* **Connectiviteit & I/O:** Beschikt over Gigabit Ethernet, USB Host/Device-poorten en 2 optisch geïsoleerde digitale ingangen / 2 solid-state relaisuitgangen via een schroefaansluiting.
* **Omgeving:** Ondergebracht in een IP30-behuizing voor binnengebruik van -10 °C tot +55 °C.

## Veelgestelde vragen (FAQ)

* **Is PoE+ (802.3at) vereist?** Nee, het volledige +31,5 dBm-vermogen wordt bereikt met standaard **IEEE 802.3af PoE** of een 5 VDC-voeding.
* **Waarvoor dient de USB Host-poort?** Hiermee kunnen externe apparaten zoals barcodescanners of printers rechtstreeks op de Linux-lezer worden aangesloten.
* **Hoe verhoudt hij zich tot de CAEN Lepton4 (R4328P)?** Beide hebben identieke afmetingen (210 × 140 × 27 mm), 4 RP-TNC-poorten en PoE-specificaties, terwijl de Lepton4 overstapt op de Impinj E710-chip voor een betere gevoeligheid van -90 dBm.
