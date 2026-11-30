---
title: "Impinj R700 Series industrielle 4-portede RAIN RFID-læsere (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Læsere til virksomhedsbrug (R700v1, R700v2, R720) med support til EPC Gen2v2 og Impinj Gen2X™, Linux-baseret edge-behandling, PoE/PoE+-strøm og op til 1100 tags/s læsehastighed."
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
  - "Support til EPCglobal UHF Gen2 v2 / ISO 18000-63 og Impinj Gen2X™-protokol"
  - "4 monostatiske RP-TNC-porte (50 Ω) · læsehastighed op til 1.100 tags/s"
  - "Fleksibel strøm: PoE (802.3af) eller PoE+ (802.3at) med LLDP-forhandling"
  - "Indlejret Linux OS med native REST API, LLRP og MQTT-support"
  - "Støbt aluminiums-chassis, IP50-klassificering, MIL-STD-810G stød-/vibrationsbestandighed"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge Processing"
specs:
  - group: "RF-arkitektur"
    label: "Frekvensbånd"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "RF-arkitektur"
    label: "Ledet TX-udgangseffekt"
    value: "10 … 33 (0.25 dB trin, regionsafhængig)"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Modtagerfølsomhed"
    value: "-93 (Typisk CISC 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Luftgrænsefladeprotokoller"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-arkitektur"
    label: "Antenneporte"
    value: "4 × Monostatiske RP-TNC (50 Ω)"
  - group: "RF-arkitektur"
    label: "Maksimal læsehastighed"
    value: "op til 1.100"
    unit: "tags/s"
  - group: "Beregning og hukommelse"
    label: "Processor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1.4 GHz ARM"
  - group: "Beregning og hukommelse"
    label: "Hukommelse"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1.6 GHz på R700v2)"
  - group: "Beregning og hukommelse"
    label: "Custom App Partition (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Beregning og hukommelse"
    label: "Operativsystem"
    value: "Sikker Linux (kernel 6.6 eller 5.10) med Impinj Octane Firmware"
  - group: "Strøm og grænseflader"
    label: "Netværk og strøm"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Strøm og grænseflader"
    label: "USB-forbindelse"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Strøm og grænseflader"
    label: "Optoisolerede GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pin 3.81 mm)"
  - group: "Mekanik og miljø"
    label: "Kapslingsklasse"
    value: "IP50 (Støbt aluminium)"
  - group: "Mekanik og miljø"
    label: "Driftstemperatur"
    value: "-20 … +55 (ved 31.5 dBm) / -20 … +50 (ved 33 dBm)"
    unit: "°C"
  - group: "Mekanik og miljø"
    label: "Mål og vægt"
    value: "21.4 × 14.9 × 3.0 (uden beslag) · 0.96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series RAIN RFID Readers Datasheet (1)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v1.0"
    lang: "UK"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk oversigt og systemrolle

Impinj R700-serien (R700v1, R700v2, R720) er 4-portede RAIN RFID-læsere til virksomhedsbrug, designet til højtydende IoT-deployeringer. Bygget omkring avancerede RF-kerner, der understøtter EPC Gen2v2 og Impinj Gen2X™, leverer de op til 1.100 læsninger/sekund med en typisk modtagerfølsomhed på -93 dBm. Det indlejrede Linux OS giver et sikkert, opgraderbart miljø til edge-databehandling med native MQTT-, REST API- og LLRP-understøttelse, hvilket eliminerer behovet for tung middleware.

## RF-linkbudget og effektkalibrering

Maksimal ledet sendeeffekt er 33 dBm (2 W) ved PoE+-strømforsyning. I ETSI-regioner er den lovmæssige udstrålingsgrænse 2 W ERP (≈ 35.15 dBm EIRP i forhold til en dipol). Ved brug af en cirkulært polariseret antenne med 8 dBiC-forstærkning (effektiv lineær forstærkning ≈ 5.5–6 dBi) skal den ledede effekt reduceres til ≈ 29 dBm for at overholde EIRP-grænserne. I FCC/SRRC-regioner er den fulde ledede effekt på 33 dBm tilladt.

## Strøm- og GPIO-matrix

| Model | PoE (802.3af) | PoE+ (802.3at) | Bemærk |
| --- | --- | --- | --- |
| R700v1 | Understøttet (maks. 30 dBm) | Understøttet (maks. 33 dBm) | LLDP-forhandling |
| R700v2 | Ikke understøttet | Påkrævet (maks. 33 dBm) | Kræver PoE+ til alle tilstande |
| R720 | Understøttet (maks. 20 dBm) | Understøttet (maks. 33 dBm) | LLDP-forhandling |

GPIO (2 IN / 3 OUT) er fuldt optoisoleret. Stik: Phoenix Contact 9-pin, 3.81 mm deling. Indgange accepterer 3–30 V (Logic 1), udgange giver switching op til 1.5 A (Source/Sink).

## Ofte stillede spørgsmål (FAQ)

**Kan læseren strømforsynes via standard PoE (802.3af)?**
Ja, for R700v1- og R720-modellerne, men den maksimale sendeeffekt vil være begrænset (henholdsvis 30 dBm og 20 dBm). R700v2-modellen kræver PoE+ til enhver drift.

**Hvad giver support til Impinj Gen2X™?**
Det er en udvidelse af RAIN-standarden, der forbedrer inventariseringshastigheden, øger læserækkevidden og effektivt administrerer store tag-populationer, mens den fungerer sømløst sammen med standard Gen2-tags uden konflikter.

**Hvor meget hukommelse er tilgængelig på enheden til brugerdefinerede applikationer?**
Custom Application Partition (CAP) giver 256 MB på R700v1/R720 og 768 MB på R700v2, hvilket gør det muligt at implementere robust edge-behandlingslogik direkte på læseren.
