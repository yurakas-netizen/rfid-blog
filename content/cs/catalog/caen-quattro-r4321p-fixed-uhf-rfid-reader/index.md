---
title: "Stacionární čtečka RFID UHF CAEN Quattro (Model R4321P, 4portová)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktní 4portová stacionární čtečka RAIN UHF RFID s vedeným výkonem TX až +31,5 dBm (ETSI), citlivostí přijímače -84 dBm, IEEE 802.3af PoE, vestavěným Debian Linuxem a optoizolovaným GPIO."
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
  - "4 monostatické anténní porty RP-TNC (50 Ω) dodávající až +31,5 dBm (1,4 W) vedeného výkonu v pásmech ETSI"
  - "Citlivost přijímače -84 dBm se správou režimu Gen2 Dense Reader Mode (DRM)"
  - "Napájení jedním kabelem IEEE 802.3af PoE (12,95 W) nebo externím zdrojem 5 VDC (12 W)"
  - "Procesor Atmel AT91SAM9G25 (ARM9 @ 400 MHz) s vestavěným Debian Linuxem, podporou interního skriptování a Java"
  - "4 opticky izolované linky GPIO (2 IN / 2 OUT) přes 10pólovou šroubovací svorkovnici v tenkém 27mm šasi"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Stacionární čtečka"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF parametry"
    label: "Frekvenční pásmo (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF parametry"
    label: "Vedený výstupní výkon TX"
    value: "Až +31,5 (1,4 W ETSI) / Až +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF parametry"
    label: "Max. citlivost přijímače"
    value: "-84"
    unit: "dBm"
  - group: "Výpočty a software"
    label: "Procesor a operační systém"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Vestavěný Debian Linux"
  - group: "Napájení a rozhraní"
    label: "Možnosti napájení"
    value: "IEEE 802.3af PoE (12,95 W) nebo 5 VDC (12 W)"
  - group: "Mechanika a prostředí"
    label: "Rozměry a hmotnost"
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
## Technický přehled a role v systému

**CAEN Quattro (Model R4321P)** je kompaktní 4portová stacionární čtečka RAIN UHF RFID navržená pro maloobchodní brány, chytré regály a skladové kontrolní body. S nízkým profilem pouhých **27 mm** dodává až **+31,5 dBm (1,4 W)** vedeného výstupního výkonu na čtyřech monostatických portech RP-TNC.

Díky procesoru **ARM9 @ 400 MHz** a vestavěnému systému **Debian Linux** podporuje zařízení lokální Java aplikace, vlastní skripty i přímé připojení USB periferií bez potřeby externího PC.

## Klíčové specifikace a rozhraní

* **RF a napájení:** Pracuje na frekvencích ETSI/FCC s výkonem až +31,5 dBm, citlivostí -84 dBm a napájením přes standardní **IEEE 802.3af PoE** (12,95 W) nebo 5 VDC.
* **Konektivita a I/O:** Nabízí Gigabit Ethernet, porty USB Host/Device a 2 opticky izolované digitální vstupy / 2 polovodičové reléové výstupy na šroubovací svorkovnici.
* **Prostředí:** Umístěna v krytu IP30 určeném pro vnitřní provoz při teplotách od -10 °C do +55 °C.

## Často kladené dotazy (FAQ)

* **Vyžaduje napájení PoE+ (802.3at)?** Ne, plný výkon +31,5 dBm je dosažen pomocí standardního **IEEE 802.3af PoE** nebo zdroje 5 VDC.
* **K čemu slouží port USB Host?** Umožňuje připojit externí periferie, jako jsou snímače čárových kódů či tiskárny, přímo ke čtečce s Linuxem.
* **Jak se srovnává s CAEN Lepton4 (R4328P)?** Oba modely mají totožné rozměry (210 × 140 × 27 mm), 4 porty RP-TNC a parametry PoE, zatímco Lepton4 přechází na čip Impinj E710 pro lepší citlivost -90 dBm.
