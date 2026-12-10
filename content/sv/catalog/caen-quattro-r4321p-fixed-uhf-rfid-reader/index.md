---
title: "CAEN Quattro fast UHF RFID-läsare (modell R4321P, 4-portars)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompakt 4-portars fast RAIN UHF RFID-läsare med upp till +31,5 dBm ledande TX-effekt (ETSI), -84 dBm mottagningskänslighet, IEEE 802.3af PoE, inbyggd Debian Linux och optoisolerad GPIO."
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
  - "4 monostatiska RP-TNC-antennportar (50 Ω) som levererar upp till +31,5 dBm (1,4 W) ledande TX-effekt i ETSI-banden"
  - "-84 dBm mottagningskänslighet med hantering av Gen2 Dense Reader Mode (DRM)"
  - "Enkelkabel IEEE 802.3af PoE (12,95 W) eller extern 5 VDC (12 W) strömförsörjning"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz)-processor med inbyggd Debian Linux, internt skriptstöd och Java"
  - "4 optoisolerade GPIO-linjer (2 IN / 2 UT) via 10-polig skruvplint i ett slimmat 27 mm chassi"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Fast läsare"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledande TX-uteffekt"
    value: "Upp till +31,5 (1,4 W ETSI) / Upp till +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal mottagningskänslighet"
    value: "-84"
    unit: "dBm"
  - group: "Beräkning & Mjukvara"
    label: "Processor & Operativsystem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Inbyggd Debian Linux"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Strömförsörjningsalternativ"
    value: "IEEE 802.3af PoE (12,95 W) eller 5 VDC (12 W)"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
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
## Teknisk översikt och systemroll

**CAEN Quattro (modell R4321P)** är en kompakt, 4-portars fast RAIN UHF RFID-läsare utvecklad för butiksportaler, smarta hyllor och lagerpassager. Med en slimmad profil på bara **27 mm** levererar den upp till **+31,5 dBm (1,4 W)** ledande uteffekt över fyra monostatiska RP-TNC-portar. 

Genom att köra på en **ARM9 @ 400 MHz**-processor med inbyggd **Debian Linux** stöder enheten lokala Java-applikationer, anpassade skript och direktanslutna USB-tillbehör utan behov av en extern PC.

## Viktiga specifikationer och gränssnitt

* **RF & Ström:** Arbetar på ETSI/FCC-frekvenser med upp till +31,5 dBm effekt, -84 dBm känslighet och vanlig **IEEE 802.3af PoE** (12,95 W) eller 5 VDC-matning.
* **Anslutning & I/O:** Har Gigabit Ethernet, USB Host/Device-portar samt 2 optoisolerade digitala ingångar / 2 halvledarreläutgångar via skruvplint.
* **Miljö:** Monterad i en IP30-klassad kapsling byggd för inomhusdrift från -10 °C till +55 °C.

## Vanliga frågor (FAQ)

* **Kräver den PoE+ (802.3at)?** Nej, full +31,5 dBm effekt uppnås med vanlig **IEEE 802.3af PoE** eller en 5 VDC-adapter.
* **Vad används USB Host-porten till?** Den gör det möjligt att ansluta externa tillbehör som streckkodsläsare eller skrivare direkt till den Linux-baserade läsaren.
* **Hur står den sig mot CAEN Lepton4 (R4328P)?** Båda har identiska mått (210 × 140 × 27 mm), 4 RP-TNC-portar och PoE-specifikationer, medan Lepton4 uppgraderar till chippet Impinj E710 för förbättrad -90 dBm känslighet.
