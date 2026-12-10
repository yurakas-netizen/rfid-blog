---
title: "Priemyselné 4portové čítačky RAIN RFID série Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Podnikové čítačky (R700v1, R700v2, R720) s podporou EPC Gen2v2 a Impinj Gen2X™, edge spracovaním na Linuxe, napájaním PoE/PoE+ a rýchlosťou čítania až 1 100 tagov/s."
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
  - "Podpora EPCglobal UHF Gen2 v2 / ISO 18000-63 a protokolu Impinj Gen2X™"
  - "4 monostatické porty RP-TNC (50 Ω) · rýchlosť čítania až 1 100 tagov/s"
  - "Flexibilné napájanie: PoE (802.3af) alebo PoE+ (802.3at) s vyjednávaním LLDP"
  - "Vstavaný Linux OS s natívnou podporou REST API, LLRP a MQTT"
  - "Tlakovo liate hliníkové šasi, krytie IP50, odolnosť proti nárazom a vibráciám MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge spracovanie"
specs:
  - group: "RF architektúra"
    label: "Frekvenčné pásma"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japonsko: 916,7–920,9"
    unit: "MHz"
  - group: "RF architektúra"
    label: "Vedený výstupný výkon TX"
    value: "10 … 33 (krok 0,25 dB, v závislosti od regiónu)"
    unit: "dBm"
  - group: "RF architektúra"
    label: "Citlivosť prijímača"
    value: "-93 (typická CISC 90% PSR), ideálna: -94"
    unit: "dBm"
  - group: "RF architektúra"
    label: "Protokoly rádiového rozhrania"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF architektúra"
    label: "Anténne porty"
    value: "4 × monostatické RP-TNC (50 Ω)"
  - group: "RF architektúra"
    label: "Špičková rýchlosť čítania"
    value: "až 1 100"
    unit: "tagov/s"
  - group: "Výpočty a pamäť"
    label: "Procesor"
    value: "R700v1/v2: Dvojjadrový 1 GHz · R720: Štvorjadrový 1,4 GHz ARM"
  - group: "Výpočty a pamäť"
    label: "Pamäť"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz pri R700v2)"
  - group: "Výpočty a pamäť"
    label: "Oddiel pre vlastné aplikácie (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Výpočty a pamäť"
    label: "Operačný systém"
    value: "Zabezpečený Linux (jadro 6.6 alebo 5.10) s firmvérom Impinj Octane"
  - group: "Napájanie a rozhrania"
    label: "Sieť a napájanie"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Napájanie a rozhrania"
    label: "Konektivita USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Napájanie a rozhrania"
    label: "Opticky izolované GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mechanika a prostredie"
    label: "Stupeň krytia"
    value: "IP50 (tlakovo liaty hliník)"
  - group: "Mechanika a prostredie"
    label: "Prevádzková teplota"
    value: "-20 … +55 (pri 31,5 dBm) / -20 … +50 (pri 33 dBm)"
    unit: "°C"
  - group: "Mechanika a prostredie"
    label: "Rozmery a hmotnosť"
    value: "21,4 × 14,9 × 3,0 (bez držiakov) · 0,96"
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
## Technický prehľad a rola v systéme

Séria **Impinj R700** (R700v1, R700v2, R720) predstavuje podnikové 4portové čítačky RAIN RFID určené pre vysoko výkonné nasadenia IoT. Sú postavené na pokročilých RF jadrách s podporou EPC Gen2v2 a Impinj Gen2X™ a dosahujú až 1 100 čítaní za sekundu pri typickej citlivosti príjmu -93 dBm. Vstavaný Linux OS poskytuje bezpečné a aktualizovateľné prostredie na edge spracovanie dát s natívnou podporou MQTT, REST API a LLRP bez potreby ťažkého middleware.

## Rozpočet RF spoja a kalibrácia výkonu

Maximálny vedený vysielací výkon je 33 dBm (2 W) pri napájaní cez PoE+. V regiónoch ETSI je zákonný limit vyžarovaného výkonu 2 W ERP ($\approx 35{,}15\text{ dBm}$ EIRP vzhľadom na dipól). Pri použití kruhovo polarizovanej antény so ziskom 8 dBiC (efektívny lineárny zisk $\approx 5{,}5$–$6\text{ dBi}$) je potrebné vedený výkon znížiť na $\approx 29\text{ dBm}$, aby bol splnený limit EIRP. V regiónoch FCC/SRRC je povolený plný vedený výstup 33 dBm.

## Matica napájania a GPIO

| Model | PoE (802.3af) | PoE+ (802.3at) | Poznámka |
| --- | --- | --- | --- |
| R700v1 | Podporované (max. 30 dBm) | Podporované (max. 33 dBm) | Vyjednávanie LLDP |
| R700v2 | Nepodporované | Vyžadované (max. 33 dBm) | Vyžaduje PoE+ pre všetky režimy |
| R720 | Podporované (max. 20 dBm) | Podporované (max. 33 dBm) | Vyjednávanie LLDP |

GPIO (2 IN / 3 OUT) je plne opticky izolované. Konektor: Phoenix Contact 9-pin, rozstup 3,81 mm. Vstupy prijímajú 3–30 V (log. 1), výstupy zabezpečujú spínanie až do 1,5 A (Source/Sink).

## Často kladené otázky (FAQ)

**Možno čítačku napájať cez štandardné PoE (802.3af)?**
Áno, pri modeloch R700v1 a R720, ale maximálny vysielací výkon bude obmedzený (30 dBm a 20 dBm). Model R700v2 vyžaduje pre akúkoľvek prevádzku PoE+.

**Čo prináša podpora Impinj Gen2X™?**
Ide o rozšírenie štandardu RAIN, ktoré zvyšuje rýchlosť inventúry, predlžuje dosah čítania a efektívne spravuje veľké populácie tagov, pričom bez problémov koexistuje so štandardnými tagmi Gen2.

**Koľko pamäte v zariadení je k dispozícii pre vlastné aplikácie?**
Oddiel Custom Application Partition (CAP) ponúka 256 MB na R700v1/R720 a 768 MB na R700v2, čo umožňuje nasadiť robustnú edge logiku priamo v čítačke.
