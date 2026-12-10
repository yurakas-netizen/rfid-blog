---
title: "Průmyslové 4portové RAIN RFID čtečky řady Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Podnikové čtečky (R700v1, R700v2, R720) s podporou EPC Gen2v2 a Impinj Gen2X™, edge zpracováním na Linuxu, napájením PoE/PoE+ a rychlostí čtení až 1 100 tagů/s."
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
  - "Podpora standardů EPCglobal UHF Gen2 v2 / ISO 18000-63 a protokolu Impinj Gen2X™"
  - "4 monostatické porty RP-TNC (50 Ω) · rychlost čtení až 1 100 tagů/s"
  - "Flexibilní napájení: PoE (802.3af) nebo PoE+ (802.3at) s vyjednáváním LLDP"
  - "Vestavěný OS Linux s nativní podporou REST API, LLRP a MQTT"
  - "Tělo z tlakově litého hliníku, krytí IP50, odolnost proti rázům a vibracím MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge Processing"
specs:
  - group: "RF architektura"
    label: "Frekvenční pásma"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japonsko: 916,7–920,9"
    unit: "MHz"
  - group: "RF architektura"
    label: "Vedený výstupní výkon TX"
    value: "10 … 33 (krok 0,25 dB, dle regionu)"
    unit: "dBm"
  - group: "RF architektura"
    label: "Citlivost přijímače"
    value: "-93 (Typická CISC 90% PSR), Ideální: -94"
    unit: "dBm"
  - group: "RF architektura"
    label: "Protokoly rádiového rozhraní"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF architektura"
    label: "Anténní porty"
    value: "4 × monostatické RP-TNC (50 Ω)"
  - group: "RF architektura"
    label: "Špičková rychlost čtení"
    value: "až 1 100"
    unit: "tagů/s"
  - group: "Výpočty a paměť"
    label: "Procesor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Výpočty a paměť"
    label: "Paměť"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz u R700v2)"
  - group: "Výpočty a paměť"
    label: "Oddíl pro vlastní aplikace (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Výpočty a paměť"
    label: "Operační systém"
    value: "Bezpečný Linux (jádro 6.6 nebo 5.10) s firmwarem Impinj Octane"
  - group: "Napájení a rozhraní"
    label: "Síť a napájení"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Napájení a rozhraní"
    label: "Konektivita USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Napájení a rozhraní"
    label: "Optoizolované GPIO"
    value: "2 × IN · 3 × OUT (svorkovnice Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mechanika a prostředí"
    label: "Stupeň krytí"
    value: "IP50 (tlakově litý hliník)"
  - group: "Mechanika a prostředí"
    label: "Provozní teplota"
    value: "-20 … +55 (při 31,5 dBm) / -20 … +50 (při 33 dBm)"
    unit: "°C"
  - group: "Mechanika a prostředí"
    label: "Rozměry a hmotnost"
    value: "21,4 × 14,9 × 3,0 (bez držáků) · 0,96"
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
## Technický přehled a role v systému

Řada **Impinj R700** (R700v1, R700v2, R720) představuje podnikové 4portové čtečky RAIN RFID pro vysoce výkonná nasazení IoT. Díky moderním RF jádrům s podporou EPC Gen2v2 a **Impinj Gen2X™** dosahují až **1 100 čtení/sekundu** při typické citlivosti příjmu **-93 dBm**. Vestavěný OS Linux poskytuje bezpečné a rozšiřitelné prostředí pro zpracování dat přímo na čtečce s nativní podporou MQTT, REST API a LLRP bez potřeby robustního middleware.

## Výkonová bilance RF a kalibrace výkonu

Maximální vedený vysílací výkon je **33 dBm (2 W)** při napájení PoE+. V regionech ETSI je zákonný limit vyzařování 2 W ERP ($\approx 35{,}15\text{ dBm EIRP}$ vztaženo k dipólu). Při použití kruhově polarizované antény se ziskem 8 dBiC (efektivní lineární zisk $\approx 5{,}5\text{–}6\text{ dBi}$) musí být vedený výkon snížen na $\approx 29\text{ dBm}$, aby vyhověl limitům EIRP. V regionech FCC/SRRC je povolen plný výstup 33 dBm.

## Matice napájení a GPIO

| Model | PoE (802.3af) | PoE+ (802.3at) | Poznámka |
| --- | --- | --- | --- |
| R700v1 | Podporováno (max. 30 dBm) | Podporováno (max. 33 dBm) | Vyjednávání LLDP |
| R700v2 | Nepodporováno | Vyžadováno (max. 33 dBm) | Vyžaduje PoE+ pro všechny režimy |
| R720 | Podporováno (max. 20 dBm) | Podporováno (max. 33 dBm) | Vyjednávání LLDP |

Rozhraní **GPIO (2 IN / 3 OUT)** je plně opticky izolované (konektor Phoenix Contact 9-pin, rozteč 3,81 mm). Vstupy přijímají 3–30 V (logická 1), výstupy spínají až 1,5 A (Source/Sink).

## Často kladené dotazy (FAQ)

**Lze čtečku napájet přes standardní PoE (802.3af)?**
Ano u modelů R700v1 a R720, ale maximální vysílací výkon bude omezen (na 30 dBm, respektive 20 dBm). Model R700v2 vyžaduje pro jakýkoliv provoz PoE+ (802.3at).

**Co přináší podpora Impinj Gen2X™?**
Jde o rozšíření standardu RAIN, které zrychluje inventarizaci, prodlužuje dosah čtení a efektivně zvládá velké populace tagů bez konfliktů se standardními tagy Gen2.

**Kolik paměti má zařízení pro vlastní aplikace?**
Oddíl *Custom Application Partition* (CAP) poskytuje **256 MB** u R700v1/R720 a **768 MB** u R700v2, což umožňuje provozovat pokročilou logiku zpracování přímo na čtečce.
