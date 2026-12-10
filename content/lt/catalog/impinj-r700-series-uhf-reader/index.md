---
title: "Impinj R700 serijos pramoniniai 4 prievadų RAIN RFID skaitytuvai (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Verslo klasės skaitytuvai (R700v1, R700v2, R720) su EPC Gen2v2 ir Impinj Gen2X™ palaikymu, Linux periferiniu apdorojimu, PoE/PoE+ maitinimu ir iki 1100 žymų/s skaitymo sparta."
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
  - "EPCglobal UHF Gen2 v2 / ISO 18000-63 ir Impinj Gen2X™ protokolo palaikymas"
  - "4 monostatiniai RP-TNC prievadai (50 Ω) · skaitymo sparta iki 1100 žymų/s"
  - "Lankstus maitinimas: PoE (802.3af) arba PoE+ (802.3at) su LLDP derinimu"
  - "Įterptoji Linux OS su natyviu REST API, LLRP ir MQTT palaikymu"
  - "Lieto aliuminio korpusas, IP50 klasė, MIL-STD-810G atsparumas smūgiams ir vibracijai"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Periferinis apdorojimas"
specs:
  - group: "RF architektūra"
    label: "Dažnių juostos"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japonija: 916,7–920,9"
    unit: "MHz"
  - group: "RF architektūra"
    label: "Laidi TX išėjimo galia"
    value: "10 … 33 (0,25 dB žingsnis, priklauso nuo regiono)"
    unit: "dBm"
  - group: "RF architektūra"
    label: "Imtuvo jautrumas"
    value: "-93 (tipinis CISC 90% PSR), idealus: -94"
    unit: "dBm"
  - group: "RF architektūra"
    label: "Oro sąsajos protokolai"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF architektūra"
    label: "Antenų prievadai"
    value: "4 × monostatinis RP-TNC (50 Ω)"
  - group: "RF architektūra"
    label: "Maksimali skaitymo sparta"
    value: "iki 1100"
    unit: "žymų/s"
  - group: "Skaičiavimai ir atmintis"
    label: "Procesorius"
    value: "R700v1/v2: dviejų branduolių 1 GHz · R720: keturių branduolių 1,4 GHz ARM"
  - group: "Skaičiavimai ir atmintis"
    label: "Atmintis"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz modelyje R700v2)"
  - group: "Skaičiavimai ir atmintis"
    label: "Individualių programų skirsnis (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Skaičiavimai ir atmintis"
    label: "Operacinė sistema"
    value: "Saugi Linux (6.6 arba 5.10 branduolys) su Impinj Octane programine įranga"
  - group: "Maitinimas ir sąsajos"
    label: "Tinklas ir maitinimas"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Maitinimas ir sąsajos"
    label: "USB ryšys"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Maitinimas ir sąsajos"
    label: "Optoizoliuoti GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9 kontaktų 3,81 mm)"
  - group: "Mechanika ir aplinka"
    label: "Apsaugos klasė"
    value: "IP50 (lietas aliuminis)"
  - group: "Mechanika ir aplinka"
    label: "Darbinė temperatūra"
    value: "-20 … +55 (esant 31,5 dBm) / -20 … +50 (esant 33 dBm)"
    unit: "°C"
  - group: "Mechanika ir aplinka"
    label: "Matmenys ir svoris"
    value: "21,4 × 14,9 × 3,0 (be laikiklių) · 0,96"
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
## Inžinerinė apžvalga ir vaidmuo sistemoje

Impinj R700 serija (R700v1, R700v2, R720) — tai verslo klasės 4 prievadų RAIN RFID skaitytuvai, sukurti našiam daiktų interneto (IoT) diegimui. Remiantis pažangiais RF branduoliais su EPC Gen2v2 ir Impinj Gen2X™ palaikymu, jie užtikrina iki 1100 nuskaitymų per sekundę su tipiniu -93 dBm imtuvo jautrumu. Įterptoji Linux OS suteikia saugią, atnaujinamą aplinką duomenų apdorojimui tinklo pakraštyje su natyviu MQTT, REST API ir LLRP palaikymu be sudėtingos tarpinės programinės įrangos.

## RF ryšio biudžetas ir galios kalibravimas

Maksimali laidi siuntimo galia yra 33 dBm (2 W) naudojant PoE+ maitinimą. ETSI regionuose reguliacinė spinduliuotės riba yra 2 W ERP (≈ 35,15 dBm EIRP dipolio atžvilgiu). Naudojant 8 dBiC apskritiminės poliarizacijos anteną (efektyvusis tiesinis stiprinimas ≈ 5,5–6 dBi), laidžią galią būtina sumažinti iki ≈ 29 dBm, kad būtų laikomasi EIRP ribų. FCC/SRRC regionuose leidžiama visa 33 dBm laidi galia.

## Maitinimo ir GPIO matrica

| Modelis | PoE (802.3af) | PoE+ (802.3at) | Pastaba |
| --- | --- | --- | --- |
| R700v1 | Palaikoma (maks. 30 dBm) | Palaikoma (maks. 33 dBm) | LLDP derinimas |
| R700v2 | Nepalaikoma | Būtina (maks. 33 dBm) | PoE+ būtinas visiems režimams |
| R720 | Palaikoma (maks. 20 dBm) | Palaikoma (maks. 33 dBm) | LLDP derinimas |

GPIO (2 IN / 3 OUT) yra visiškai optiškai izoliuoti. Jungtis: Phoenix Contact 9 kontaktų, 3,81 mm žingsnio. Įėjimai priima 3–30 V (Logic 1), išėjimai perjungia iki 1,5 A (Source/Sink).

## Dažniausiai užduodami klausimai (DUK)

**Ar skaitytuvą galima maitinti per standartinį PoE (802.3af)?**
Taip, R700v1 ir R720 modelius, tačiau maksimali siuntimo galia bus apribota (atitinkamai 30 dBm ir 20 dBm). R700v2 modeliui bet kokiam veikimui reikalingas PoE+.

**Ką suteikia Impinj Gen2X™ palaikymas?**
Tai RAIN standarto patobulinimas, pagreitinantis inventorizaciją, padidinantis skaitymo nuotolį ir efektyviai valdantis dideles žymų populiacijas, sklandžiai veikiantis kartu su įprastomis Gen2 žymomis be konfliktų.

**Kiek vidinės atminties skirta individualioms programoms?**
Individualių programų skirsnis (CAP) suteikia 256 MB modeliuose R700v1/R720 ir 768 MB modelyje R700v2, leidžiant diegti pažangią periferinio apdorojimo logiką tiesiai skaitytuve.
