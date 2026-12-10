---
title: "Cititor fix UHF RFID CAEN Quattro (Model R4321P, 4 porturi)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Cititor fix compact RAIN UHF RFID cu 4 porturi, putere TX condusă până la +31,5 dBm (ETSI), sensibilitate de recepție -84 dBm, IEEE 802.3af PoE, Debian Linux integrat și GPIO optoizolat."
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
  - "4 porturi de antenă RP-TNC monostatice (50 Ω) cu până la +31,5 dBm (1,4 W) putere TX condusă în benzile ETSI"
  - "Sensibilitate de recepție -84 dBm cu gestionare Gen2 Dense Reader Mode (DRM)"
  - "Alimentare pe un singur cablu prin IEEE 802.3af PoE (12,95 W) sau sursă externă 5 VDC (12 W)"
  - "Procesor Atmel AT91SAM9G25 (ARM9 @ 400 MHz) cu Debian Linux integrat, scripting intern și suport Java"
  - "4 linii GPIO optoizolate (2 IN / 2 OUT) pe bloc de borne cu 10 pini într-o carcasă subțire de 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Cititor Fix"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "Caracteristici RF"
    label: "Bandă de frecvență (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caracteristici RF"
    label: "Putere de ieșire TX condusă"
    value: "Până la +31,5 (1,4 W ETSI) / Până la +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Sensibilitate maximă de recepție"
    value: "-84"
    unit: "dBm"
  - group: "Calcul și software"
    label: "Procesor și sistem de operare"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Debian Linux integrat"
  - group: "Alimentare și interfețe"
    label: "Opțiuni de alimentare"
    value: "IEEE 802.3af PoE (12,95 W) sau 5 VDC (12 W)"
  - group: "Fizic și mediu"
    label: "Dimensiuni și greutate"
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
## Prezentare inginerească și rol în sistem

**CAEN Quattro (Model R4321P)** este un cititor fix compact cu 4 porturi RAIN UHF RFID proiectat pentru porți retail, rafturi inteligente și puncte de trecere în depozite. Cu un profil subțire de doar **27 mm**, livrează până la **+31,5 dBm (1,4 W)** putere condusă pe patru porturi RP-TNC monostatice.

Rulând pe un procesor **ARM9 @ 400 MHz** cu **Debian Linux** integrat, dispozitivul suportă aplicații Java locale, scripting personalizat și conectarea directă a perifericelor USB fără a necesita un PC extern.

## Specificații principale și interfețe

* **RF și alimentare:** Operează în benzile ETSI/FCC cu putere de până la +31,5 dBm, sensibilitate de -84 dBm și alimentare standard **IEEE 802.3af PoE** (12,95 W) sau 5 VDC.
* **Conectivitate și I/O:** Dispune de Gigabit Ethernet, porturi USB Host/Device și 2 intrări digitale optoizolate / 2 ieșiri cu releu solid-state prin regletă cu șuruburi.
* **Mediu:** Carcasă cu grad de protecție IP30 concepută pentru operare interioară de la -10 °C la +55 °C.

## Întrebări frecvente (FAQ)

* **Necesită PoE+ (802.3at)?** Nu, puterea completă de +31,5 dBm este obținută prin **IEEE 802.3af PoE** standard sau sursă 5 VDC.
* **La ce folosește portul USB Host?** Permite conectarea perifericelor externe precum scanere de coduri de bare sau imprimante direct la cititorul Linux.
* **Cum se compară cu CAEN Lepton4 (R4328P)?** Ambele au dimensiuni identice (210 × 140 × 27 mm), 4 porturi RP-TNC și specificații PoE, în timp ce Lepton4 face trecerea la cipul Impinj E710 pentru o sensibilitate îmbunătățită la -90 dBm.
