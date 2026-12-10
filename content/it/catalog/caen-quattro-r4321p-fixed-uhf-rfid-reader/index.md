---
title: "Lettore fisso UHF RFID CAEN Quattro (Modello R4321P, 4 porte)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Lettore fisso compatto RAIN UHF RFID a 4 porte con potenza TX condotta fino a +31,5 dBm (ETSI), sensibilità di ricezione di -84 dBm, IEEE 802.3af PoE, Debian Linux embedded e GPIO optoisolato."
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
  - "4 porte antenna monostatiche RP-TNC (50 Ω) fino a +31,5 dBm (1,4 W) di potenza TX condotta in banda ETSI"
  - "Sensibilità del ricevitore di -84 dBm con gestione Gen2 Dense Reader Mode (DRM)"
  - "Alimentazione su singolo cavo IEEE 802.3af PoE (12,95 W) o sorgente esterna 5 VDC (12 W)"
  - "Processore Atmel AT91SAM9G25 (ARM9 @ 400 MHz) con Debian Linux embedded, scripting interno e supporto Java"
  - "4 linee GPIO optoisolate (2 IN / 2 OUT) su morsettiera a vite a 10 poli in uno chassis sottile da 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lettore fisso"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865,600–867,600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza di uscita TX condotta"
    value: "Fino a +31,5 (1,4 W ETSI) / Fino a +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Sensibilità massima di ricezione"
    value: "-84"
    unit: "dBm"
  - group: "Calcolo e software"
    label: "Processore e sistema operativo"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Debian Linux embedded"
  - group: "Alimentazione e interfacce"
    label: "Opzioni di alimentazione"
    value: "IEEE 802.3af PoE (12,95 W) o 5 VDC (12 W)"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Il **CAEN Quattro (Modello R4321P)** è un lettore fisso compatto RAIN UHF RFID a 4 porte progettato per varchi retail, scaffali intelligenti e punti di controllo in magazzino. Con un profilo sottile di soli **27 mm**, eroga fino a **+31,5 dBm (1,4 W)** di potenza condotta su quattro porte monostatiche RP-TNC.

Basato su processore **ARM9 @ 400 MHz** con **Debian Linux** embedded, supporta applicazioni Java locali, scripting personalizzato e collegamento diretto di periferiche USB senza PC esterno.

## Specifiche principali e interfacce

* **RF e alimentazione:** Opera nelle bande ETSI/FCC fino a +31,5 dBm, con sensibilità di -84 dBm e alimentazione standard **IEEE 802.3af PoE** (12,95 W) o 5 VDC.
* **Connettività e I/O:** Integra Gigabit Ethernet, porte USB Host/Device e 2 ingressi digitali optoisolati / 2 uscite a relè a stato solido su morsettiera a vite.
* **Ambiente:** Custodia IP30 progettata per funzionamento indoor da -10 °C a +55 °C.

## Domande frequenti (FAQ)

* **Richiede PoE+ (802.3at)?** No, la piena potenza di +31,5 dBm si ottiene con **IEEE 802.3af PoE** standard o alimentatore a 5 VDC.
* **A cosa serve la porta USB Host?** Consente di collegare periferiche esterne come lettori barcode o stampanti direttamente al lettore Linux.
* **Come si confronta con il CAEN Lepton4 (R4328P)?** Entrambi condividono dimensioni identiche (210 × 140 × 27 mm), 4 porte RP-TNC e specifiche PoE, mentre il Lepton4 passa al chip Impinj E710 portando la sensibilità a -90 dBm.
