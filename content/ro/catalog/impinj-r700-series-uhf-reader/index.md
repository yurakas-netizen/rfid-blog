---
title: "Cititoare industriale RAIN RFID cu 4 porturi seria Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Cititoare de clasă enterprise (R700v1, R700v2, R720) cu suport EPC Gen2v2 și Impinj Gen2X™, procesare edge pe bază de Linux, alimentare PoE/PoE+ și rată de citire de până la 1.100 etichete/s."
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
  - "Suport pentru EPCglobal UHF Gen2 v2 / ISO 18000-63 și protocolul Impinj Gen2X™"
  - "4 porturi RP-TNC monostatice (50 Ω) · rată de citire până la 1.100 etichete/s"
  - "Alimentare flexibilă: PoE (802.3af) sau PoE+ (802.3at) cu negociere LLDP"
  - "SO Linux integrat cu suport nativ REST API, LLRP și MQTT"
  - "Șasiu din aluminiu turnat, grad IP50, rezistență la șoc și vibrații MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Procesare Edge"
specs:
  - group: "Arhitectură RF"
    label: "Benzi de frecvență"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japonia: 916.7–920.9"
    unit: "MHz"
  - group: "Arhitectură RF"
    label: "Putere de ieșire TX condusă"
    value: "10 … 33 (pas de 0,25 dB, în funcție de regiune)"
    unit: "dBm"
  - group: "Arhitectură RF"
    label: "Sensibilitate receptor"
    value: "-93 (Tipic CISC 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "Arhitectură RF"
    label: "Protocoale interfață aeriană"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Arhitectură RF"
    label: "Porturi de antenă"
    value: "4 × RP-TNC monostatice (50 Ω)"
  - group: "Arhitectură RF"
    label: "Rată maximă de citire"
    value: "până la 1.100"
    unit: "etichete/s"
  - group: "Calcul și memorie"
    label: "Procesor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Calcul și memorie"
    label: "Memorie"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz pe R700v2)"
  - group: "Calcul și memorie"
    label: "Partiție aplicații proprii (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Calcul și memorie"
    label: "Sistem de operare"
    value: "Linux securizat (kernel 6.6 sau 5.10) cu firmware Impinj Octane"
  - group: "Alimentare și interfețe"
    label: "Rețea și alimentare"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Alimentare și interfețe"
    label: "Conectivitate USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Alimentare și interfețe"
    label: "GPIO optoizolat"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9 pini 3,81 mm)"
  - group: "Mecanic și mediu"
    label: "Grad de protecție"
    value: "IP50 (Aluminiu turnat)"
  - group: "Mecanic și mediu"
    label: "Temperatură de operare"
    value: "-20 … +55 (la 31,5 dBm) / -20 … +50 (la 33 dBm)"
    unit: "°C"
  - group: "Mecanic și mediu"
    label: "Dimensiuni și greutate"
    value: "21,4 × 14,9 × 3,0 (fără console) · 0,96"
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
## Prezentare inginerească și rol în sistem

Seria Impinj R700 (R700v1, R700v2, R720) cuprinde cititoare RAIN RFID enterprise cu 4 porturi proiectate pentru implementări IoT de înaltă performanță. Construite pe nuclee RF avansate cu suport EPC Gen2v2 și Impinj Gen2X™, livrează până la 1.100 citiri/secundă la o sensibilitate tipică de recepție de -93 dBm. Sistemul de operare Linux integrat oferă un mediu sigur și actualizabil pentru procesarea datelor la nivel edge, cu suport nativ MQTT, REST API și LLRP, eliminând nevoia unui middleware greu.

## Bilanțul legăturii RF și calibrarea puterii

Puterea maximă de transmisie condusă este de 33 dBm (2 W) cu alimentare PoE+. În regiunile ETSI, limita de reglementare radiată este 2 W ERP (≈ 35,15 dBm EIRP față de un dipol). La utilizarea unei antene cu polarizare circulară de 8 dBiC (câștig liniar efectiv ≈ 5,5–6 dBi), puterea condusă trebuie redusă la ≈ 29 dBm pentru a respecta limitele EIRP. În regiunile FCC/SRRC este permisă ieșirea condusă integrală de 33 dBm.

## Matrice de alimentare și GPIO

| Model | PoE (802.3af) | PoE+ (802.3at) | Notă |
| --- | --- | --- | --- |
| R700v1 | Suportat (max. 30 dBm) | Suportat (max. 33 dBm) | Negociere LLDP |
| R700v2 | Nesuportat | Obligatoriu (max. 33 dBm) | Necesită PoE+ în toate modurile |
| R720 | Suportat (max. 20 dBm) | Suportat (max. 33 dBm) | Negociere LLDP |

GPIO (2 IN / 3 OUT) este complet izolat optic. Conector: Phoenix Contact cu 9 pini, pas 3,81 mm. Intrările acceptă 3–30 V (Nivel logic 1), iar ieșirile asigură comutare până la 1,5 A (Source/Sink).

## Întrebări frecvente (FAQ)

**Poate fi alimentat cititorul prin PoE standard (802.3af)?**
Da, pentru modelele R700v1 și R720, însă puterea maximă de transmisie va fi limitată (30 dBm, respectiv 20 dBm). Modelul R700v2 necesită PoE+ pentru orice mod de funcționare.

**Ce aduce suportul Impinj Gen2X™?**
Este o extindere a standardului RAIN care accelerează inventarierea, mărește raza de citire și gestionează eficient populații mari de etichete, funcționând fără conflicte alături de etichetele Gen2 standard.

**Câtă memorie internă este disponibilă pe dispozitiv pentru aplicații proprii?**
Partiția Custom Application Partition (CAP) oferă 256 MB pe R700v1/R720 și 768 MB pe R700v2, permițând implementarea directă pe cititor a unei logici complexe de procesare edge.
