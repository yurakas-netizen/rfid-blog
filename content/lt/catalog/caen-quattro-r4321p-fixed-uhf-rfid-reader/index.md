---
title: "CAEN Quattro stacionarus UHF RFID skaitytuvas (modelis R4321P, 4 prievadai)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktiškas 4 prievadų stacionarus RAIN UHF RFID skaitytuvas su iki +31,5 dBm laidžia TX galia (ETSI), -84 dBm imtuvo jautrumu, IEEE 802.3af PoE, įterptuoju Debian Linux ir optoizoliuotais GPIO."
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
  - "4 monostatiniai RP-TNC antenų prievadai (50 Ω), užtikrinantys iki +31,5 dBm (1,4 W) laidžią TX galią ETSI juostoje"
  - "-84 dBm imtuvo jautrumas su Gen2 Dense Reader Mode (DRM) valdymu"
  - "Vieno kabelio IEEE 802.3af PoE (12,95 W) arba išorinis 5 VDC (12 W) maitinimo šaltinis"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) procesorius su įterptuoju Debian Linux, vidiniu skriptinimu ir Java palaikymu"
  - "4 optiškai izoliuotos GPIO linijos (2 IN / 2 OUT) per 10 kontaktų sraigtinį gnybtų bloką ploname 27 mm korpuse"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Stacionarus skaitytuvas"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF architektūra"
    label: "Dažnių juosta (ETSI / FCC)"
    value: "865.600–867.600 (4 kan.) / 902–928 (50 kan.)"
    unit: "MHz"
  - group: "RF architektūra"
    label: "Laidi TX išėjimo galia"
    value: "Iki +31,5 (1,4 W ETSI) / Iki +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF architektūra"
    label: "Maks. imtuvo jautrumas"
    value: "-84"
    unit: "dBm"
  - group: "Skaičiavimai ir PĮ"
    label: "Procesorius ir operacinė sistema"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Įterptasis Debian Linux"
  - group: "Maitinimas ir sąsajos"
    label: "Maitinimo parinktys"
    value: "IEEE 802.3af PoE (12,95 W) arba 5 VDC (12 W)"
  - group: "Mechanika ir aplinka"
    label: "Matmenys ir svoris"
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
## Inžinerinė apžvalga ir vaidmuo sistemoje

**CAEN Quattro (modelis R4321P)** yra kompaktiškas 4 prievadų stacionarus RAIN UHF RFID skaitytuvas, sukurtas mažmeninės prekybos vartams, išmaniosioms lentynoms ir sandėlio kontrolės taškams. Turėdamas vos **27 mm** storio profilį, jis tiekia iki **+31,5 dBm (1,4 W)** laidžios išėjimo galios per keturis monostatinius RP-TNC prievadus.

Veikdamas **ARM9 @ 400 MHz** procesoriumi su įterptuoju **Debian Linux**, įrenginys palaiko vietines Java programas, individualius skriptus ir tiesioginį USB periferinių įrenginių prijungimą be išorinio kompiuterio.

## Pagrindinės specifikacijos ir sąsajos

* **RF ir maitinimas:** Veikia ETSI/FCC dažniais su iki +31,5 dBm galia, -84 dBm jautrumu bei standartiniu **IEEE 802.3af PoE** (12,95 W) arba 5 VDC maitinimu.
* **Ryšys ir I/O:** Turi Gigabit Ethernet, USB Host/Device prievadus ir 2 optiškai izoliuotus skaitmeninius įėjimus / 2 puslaidininkinių relių išėjimus per sraigtinį gnybtą.
* **Aplinka:** Talpinamas į IP30 klasės korpusą, skirtą darbui patalpose nuo -10 °C iki +55 °C.

## Dažniausiai užduodami klausimai (DUK)

* **Ar jam būtinas PoE+ (802.3at)?** Ne, pilna +31,5 dBm galia pasiekiama naudojant standartinį **IEEE 802.3af PoE** arba 5 VDC šaltinį.
* **Kam skirtas USB Host prievadas?** Jis leidžia prijungti išorinius įrenginius, pavyzdžiui, brūkšninių kodų skaitytuvus ar spausdintuvus, tiesiogiai prie Linux pagrindu veikiančio skaitytuvo.
* **Kuo jis skiriasi nuo CAEN Lepton4 (R4328P)?** Abiejų matmenys (210 × 140 × 27 mm), 4 RP-TNC prievadai ir PoE parametrai identiški, tačiau Lepton4 atnaujintas Impinj E710 lustu geresniam -90 dBm jautrumui pasiekti.
