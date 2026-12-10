---
title: "Stacionárna čítačka RFID UHF CAEN Quattro (model R4321P, 4portová)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktná 4portová stacionárna čítačka RAIN UHF RFID s vedeným výkonom TX až +31,5 dBm (ETSI), citlivosťou príjmu -84 dBm, IEEE 802.3af PoE, vstavaným Debian Linuxom a opticky izolovaným GPIO."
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
  - "4 monostatické anténne porty RP-TNC (50 Ω) dodávajúce až +31,5 dBm (1,4 W) vedeného výkonu TX v pásmach ETSI"
  - "Citlivosť prijímača -84 dBm so správou režimu Gen2 Dense Reader Mode (DRM)"
  - "Napájanie jedným káblom cez IEEE 802.3af PoE (12,95 W) alebo externý zdroj 5 VDC (12 W)"
  - "Procesor Atmel AT91SAM9G25 (ARM9 @ 400 MHz) s Debian Linuxom, skriptovacím enginom a podporou Java"
  - "4 opticky izolované linky GPIO (2 IN / 2 OUT) na 10pólovej skrutkovej svorkovnici v tenkom 27 mm šasi"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Stacionárna čítačka"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF parametre"
    label: "Frekvenčné pásmo (ETSI / FCC)"
    value: "865,600–867,600 (4 kanály) / 902–928 (50 kanálov)"
    unit: "MHz"
  - group: "RF parametre"
    label: "Vedený výstupný výkon TX"
    value: "Až +31,5 (1,4 W ETSI) / Až +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF parametre"
    label: "Max. citlivosť prijímača"
    value: "-84"
    unit: "dBm"
  - group: "Výpočty a softvér"
    label: "Procesor a operačný systém"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · vstavaný Debian Linux"
  - group: "Napájanie a rozhrania"
    label: "Možnosti napájania"
    value: "IEEE 802.3af PoE (12,95 W) alebo 5 VDC (12 W)"
  - group: "Fyzické a environmentálne parametre"
    label: "Rozmery a hmotnosť"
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
## Technický prehľad a rola v systéme

**CAEN Quattro (model R4321P)** je kompaktná 4portová stacionárna čítačka RAIN UHF RFID navrhnutá pre maloobchodné portály, inteligentné regály a skladové priechody. Pri tenkom profile iba **27 mm** dodáva až **+31,5 dBm (1,4 W)** vedeného výstupného výkonu na štyroch monostatických portoch RP-TNC.

Zariadenie beží na procesore **ARM9 @ 400 MHz** so vstavaným systémom **Debian Linux**, vďaka čomu podporuje lokálne aplikácie Java, vlastné skriptovanie aj priame pripojenie periférií cez USB bez nutnosti externého PC.

## Kľúčové špecifikácie a rozhrania

* **RF a napájanie:** Pracuje na frekvenciách ETSI/FCC s výkonom až +31,5 dBm, citlivosťou -84 dBm a štandardným napájaním **IEEE 802.3af PoE** (12,95 W) alebo 5 VDC.
* **Konektivita a I/O:** Ponúka gigabitový Ethernet, porty USB Host/Device a 2 opticky izolované digitálne vstupy / 2 polovodičové reléové výstupy cez skrutkovú svorkovnicu.
* **Prostredie:** Puzdro s krytím IP30 určené do interiéru v rozsahu teplôt -10 °C až +55 °C.

## Často kladené otázky (FAQ)

* **Vyžaduje PoE+ (802.3at)?** Nie, plný výkon +31,5 dBm dosahuje pri štandardnom **IEEE 802.3af PoE** alebo zo zdroja 5 VDC.
* **Na čo slúži port USB Host?** Umožňuje pripojiť externé periférie, napríklad snímače čiarových kódov alebo tlačiarne, priamo k linuxovej čítačke.
* **Ako sa líši od CAEN Lepton4 (R4328P)?** Oba modely majú rovnaké rozmery (210 × 140 × 27 mm), 4 porty RP-TNC a špecifikáciu PoE, zatiaľ čo Lepton4 prechádza na čip Impinj E710 pre lepšiu citlivosť -90 dBm.
