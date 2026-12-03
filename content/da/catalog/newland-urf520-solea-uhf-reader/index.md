---
title: "Newland URF520 Solea industriel UHF RFID-læser (4 porte, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Industriel 4-port UHF RFID-læser baseret på Impinj E710-chippen med PoE/PoE+-support, optoisolerede GPIO, 1000-tag edge-cache og automatisk detektion af antennefejl."
translationKey: "newland-urf520-solea-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "URF520-SOLEA-4CH"
manufacturer: "Newland AIDC EMEA"
availability: "order"
image: "/uploads/catalog/newland-urf520-solea-uhf-reader/Image01.webp"
showPrice: false
price: 890
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Impinj E710 RF-kerne · modtagerfølsomhed < -84 dBm · op til 900 tags/s"
  - "4 TNC-porte med automatisk detektion af antennens tilstedeværelse og helbred"
  - "Fleksibel strømforsyning: DC 9–24 V, PoE (802.3af) eller PoE+ (802.3at), 10.5 W forbrug"
  - "Indbygget 1000-tag EPC-cache til duplikatfiltrering på netværkskanten"
  - "Aluminiumslegering IP53-kabinet · -20…+60 °C driftsområde · detektion af omgivende temperatur"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Edge Filtering"
specs:
  - group: "RF-arkitektur"
    label: "Frekvensbånd"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "RF-arkitektur"
    label: "Udgangseffekt"
    value: "5 … 33 (±1 trin)"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Modtagerfølsomhed"
    value: "< -84"
    unit: "dBm"
  - group: "RF-arkitektur"
    label: "Luftgrænsefladeprotokoller"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "RF-arkitektur"
    label: "Antenneporte"
    value: "4 × TNC (50 Ω) med tilstedeværelsesdetektion"
  - group: "RF-arkitektur"
    label: "Nominel læserækkevidde"
    value: "> 14 (med 8 dBi antenne, ALN9740-tag)"
    unit: "m"
  - group: "RF-arkitektur"
    label: "Maksimal læsehastighed"
    value: "≥ 900"
    unit: "tags/s"
  - group: "RF-arkitektur"
    label: "Frekvenstilstand"
    value: "FHSS (frekvenshop) eller FF (fast frekvens)"
  - group: "Databehandling"
    label: "Læsetilstande"
    value: "Realtid (kontinuerlig) eller triggerbaseret"
  - group: "Databehandling"
    label: "Tag-cache"
    value: "1000 (duplikatfiltrering på enheden)"
  - group: "Databehandling"
    label: "Detektion af omgivende temp."
    value: "Indbygget sensor for omgivende temperatur"
  - group: "Grænseflader og strøm"
    label: "Netværk"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Grænseflader og strøm"
    label: "Seriele grænseflader"
    value: "RS-232 · RS-485"
  - group: "Grænseflader og strøm"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Grænseflader og strøm"
    label: "GPIO"
    value: "4 × IN (optokobler) · 4 × OUT (relæ)"
  - group: "Grænseflader og strøm"
    label: "DC-indgang"
    value: "9 … 24 (nominel 12 V / 3 A)"
    unit: "VDC"
  - group: "Grænseflader og strøm"
    label: "Strømforbrug"
    value: "10.5"
    unit: "W"
  - group: "Mekanik og miljø"
    label: "Kabinet"
    value: "Aluminiumslegering (effektiv varmedissipation)"
  - group: "Mekanik og miljø"
    label: "Kapslingsklasse"
    value: "IP53"
  - group: "Mekanik og miljø"
    label: "Driftstemperatur"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mekanik og miljø"
    label: "Opbevaringstemperatur"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mekanik og miljø"
    label: "Fugtighed"
    value: "5–95 (ikke-kondenserende)"
    unit: "%"
  - group: "Mekanik og miljø"
    label: "Mål (B×H×D)"
    value: "227 × 166 × 42 (med beslag: 256 × 166 × 42)"
    unit: "mm"
  - group: "Mekanik og miljø"
    label: "Vægt"
    value: "1.5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk oversigt og systemrolle

Newland URF520 Solea er en kompakt industriel UHF-læser bygget på Impinj E710-chippen, optimeret til selvbetjeningskasser, lagerportaler og transportbånd. Den understøtter samtidig tilslutning af op til 4 antenner via TNC-grænseflader, hvilket muliggør dækning af flere zoner fra én controller. Den indbyggede 1000-EPC hardware-cache filtrerer duplikater på netværkskanten og reducerer belastningen af det centrale netværk. Optoisolerede GPIO-indgange og relæudgange muliggør direkte integration med fotoceller, induktive sløjfer og signallys uden mellemledende PLC'er.

## RF-linkbudget og effektkalibrering

Læserækkevidden >14 m er specificeret for åbent rum med en 8 dBi-antenne og et ALN9740-tag. I ETSI-regioner begrænser lovgivningen den udstrålede effekt til 2 W ERP (≈ 33 dBm ERP eller 35.15 dBm EIRP i forhold til en dipol). For en cirkulært polariseret antenne med 8 dBiC-forstærkning (effektiv lineær forstærkning ≈ 5.5–6 dBi) skal den maksimale tilladte ledede TX-effekt (conducted power) reduceres til ≈ 27.5–28 dBm for at overholde EIRP-grænserne. I FCC/SRRC-regioner er fuld 33 dBm (2 W) ledet output tilladt.

## Læsetilstande og kantfiltrering

- **Realtidstilstand:** Kontinuerlig scanning med øjeblikkelig datapus over TCP-IP eller serielle porte.
- **Triggertilstand:** Scanning aktiveres kun ved et eksternt signal (f.eks. afbrydelse af en lysgardin), hvilket sikrer præcis tidsmæssig justering af læsehændelsen.
- **Caching:** Enhedens interne hukommelse gemmer op til 1000 unikke EPC'er og undertrykker gentagne læsninger af samme tag inden for antennens felt, hvilket sparer båndbredde og værtssystemets CPU-ressourcer.

## Strøm- og grænsefladematrix

| Strømkilde | Specifikation | Bemærk |
| --- | --- | --- |
| PoE+ (802.3at) | Op til 30 W via RJ-45 | Anbefales til forenklet kabelføring (data + strøm i ét kabel) |
| PoE (802.3af) | Op til 15.4 W via RJ-45 | Fuldt understøttet på grund af enhedens lave træk (10.5 W) |
| DC-adapter | 9–24 VDC (nominel 12 V / 3 A) | Redundant eller primær strøm via клеммен блок |

GPIO-matrixen (4 IN / 4 OUT) er fuldt optoisoleret, hvilket beskytter læserens logik mod industriel elektrisk støj og spændingstop fra eksternt maskineri.

## Ofte stillede spørgsmål (FAQ)

**Detekterer URF520 frakoblede eller defekte antenner?**
Ja. Enheden registrerer automatisk tilstedeværelsen og driftsstatus for hver tilsluttet antenne. Hvis et kabelbrud, kontaktoxidation eller impedansmismatch registreres, flagger systemet straks en fejl, hvilket eliminerer behovet for manuel kabelsporing.

**Hvordan håndterer URF520 duplikater under kontinuerlig læsning?**
1000-tag hardware-cachen filtrerer gentagne læsninger på enhedsniveau. Kun nye eller tilstandsændrede tag-data videresendes til netværket, hvilket sparer kanalbåndbredde og værtssystemets behandlingsressourcer.

**Kan enheden strømforsynes udelukkende via PoE uden en ekstern strømforsyning?**
Ja. Det typiske strømforbrug er 10.5 W, hvilket komfortabelt passer inden for 802.3af-budgettet (15.4 W) og let inden for 802.3at (PoE+, 30 W). En separat DC-indgang kræves kun til redundans eller i miljøer, der mangler en PoE-switch.
