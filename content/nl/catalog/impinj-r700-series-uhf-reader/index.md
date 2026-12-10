---
title: "Impinj R700-serie industriële 4-poorts RAIN RFID-lezers (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Zakelijke lezers (R700v1, R700v2, R720) met EPC Gen2v2 en Impinj Gen2X™-ondersteuning, Linux-edgeverwerking, PoE/PoE+-voeding en tot 1.100 tags/s leessnelheid."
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
  - "Ondersteuning voor EPCglobal UHF Gen2 v2 / ISO 18000-63 en Impinj Gen2X™-protocol"
  - "4 monostatische RP-TNC-poorten (50 Ω) · leessnelheid tot 1.100 tags/s"
  - "Flexibele voeding: PoE (802.3af) of PoE+ (802.3at) met LLDP-onderhandeling"
  - "Embedded Linux OS met native REST API-, LLRP- en MQTT-ondersteuning"
  - "Gegoten aluminium behuizing, IP50-rating, MIL-STD-810G schok- en trillingsbestendigheid"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge-verwerking"
specs:
  - group: "RF-architectuur"
    label: "Frequentiebanden"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "RF-architectuur"
    label: "Geleid TX-uitgangsvermogen"
    value: "10 … 33 (stap van 0,25 dB, regio-afhankelijk)"
    unit: "dBm"
  - group: "RF-architectuur"
    label: "Ontvangergevoeligheid"
    value: "-93 (Typisch CISC 90% PSR), Ideaal: -94"
    unit: "dBm"
  - group: "RF-architectuur"
    label: "Luchtinterfaceprotocollen"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-architectuur"
    label: "Antennepoorten"
    value: "4 × Monostatisch RP-TNC (50 Ω)"
  - group: "RF-architectuur"
    label: "Piek leessnelheid"
    value: "tot 1.100"
    unit: "tags/s"
  - group: "Compute en geheugen"
    label: "Processor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Compute en geheugen"
    label: "Geheugen"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz op R700v2)"
  - group: "Compute en geheugen"
    label: "Custom App Partition (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Compute en geheugen"
    label: "Besturingssysteem"
    value: "Secure Linux (kernel 6.6 of 5.10) met Impinj Octane Firmware"
  - group: "Voeding en interfaces"
    label: "Netwerk en voeding"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Voeding en interfaces"
    label: "USB-connectiviteit"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Voeding en interfaces"
    label: "Opto-geïsoleerde GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pins 3,81 mm)"
  - group: "Mechanisch en omgeving"
    label: "Beschermingsgraad"
    value: "IP50 (Gegoten aluminium)"
  - group: "Mechanisch en omgeving"
    label: "Bedrijfstemperatuur"
    value: "-20 … +55 (bij 31,5 dBm) / -20 … +50 (bij 33 dBm)"
    unit: "°C"
  - group: "Mechanisch en omgeving"
    label: "Afmetingen en gewicht"
    value: "21,4 × 14,9 × 3,0 (zonder beugels) · 0,96"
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
## Technisch overzicht en systeemrol

De Impinj R700-serie (R700v1, R700v2, R720) omvat hoogwaardige 4-poorts RAIN RFID-lezers ontworpen voor veeleisende IoT-implementaties. Gebouwd rond geavanceerde RF-kernen met ondersteuning voor EPC Gen2v2 en Impinj Gen2X™ leveren zij tot 1.100 uitlezingen per seconde bij een typische ontvangstgevoeligheid van -93 dBm. Het embedded Linux-OS biedt een veilige, opwaardeerbare omgeving voor edge-dataverwerking met native MQTT-, REST API- en LLRP-ondersteuning zonder zware tussenliggende middleware.

## RF-linkbudget en vermogenskalibratie

Het maximale geleide zendvermogen bedraagt 33 dBm (2 W) bij PoE+-voeding. In ETSI-regio's geldt een wettelijke uitgestraalde limiet van 2 W ERP (≈ 35,15 dBm EIRP ten opzichte van een dipool). Bij gebruik van een circulair gepolariseerde antenne met 8 dBiC versterking (effectieve lineaire versterking ≈ 5,5–6 dBi) moet het geleide vermogen worden teruggeschroefd naar ≈ 29 dBm om binnen de EIRP-limiet te blijven. In FCC/SRRC-regio's is het volledige geleide vermogen van 33 dBm toegestaan.

## Matrix voor voeding en GPIO

| Model | PoE (802.3af) | PoE+ (802.3at) | Opmerking |
| --- | --- | --- | --- |
| R700v1 | Ondersteund (max. 30 dBm) | Ondersteund (max. 33 dBm) | LLDP-onderhandeling |
| R700v2 | Niet ondersteund | Vereist (max. 33 dBm) | Vereist PoE+ in alle modi |
| R720 | Ondersteund (max. 20 dBm) | Ondersteund (max. 33 dBm) | LLDP-onderhandeling |

GPIO (2 IN / 3 OUT) is volledig optisch geïsoleerd. Connector: Phoenix Contact 9-pins, 3,81 mm steek. Ingangen accepteren 3–30 V (Logisch 1), uitgangen schakelen tot 1,5 A (Source/Sink).

## Veelgestelde vragen (FAQ)

**Kan de lezer worden gevoed via standaard PoE (802.3af)?**
Ja, voor de modellen R700v1 en R720, maar het maximale zendvermogen wordt dan beperkt (respectievelijk 30 dBm en 20 dBm). Het model R700v2 vereist PoE+ voor elke werking.

**Wat biedt ondersteuning voor Impinj Gen2X™?**
Het is een uitbreiding op de RAIN-standaard die inventarisatie versnelt, leesbereik vergroot en grote tagpopulaties efficiënt beheert, terwijl hij probleemloos naast standaard Gen2-tags opereert.

**Hoeveel intern geheugen is beschikbaar voor eigen applicaties?**
De Custom Application Partition (CAP) biedt 256 MB op de R700v1/R720 en 768 MB op de R700v2, ruim voldoende voor robuuste edge-verwerkingslogica rechtstreeks op de lezer.
