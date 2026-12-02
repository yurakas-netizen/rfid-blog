---
title: "CAEN Slate3 skrivebords UHF RFID-læser (model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Slank skrivebords RAIN UHF RFID-læser med USB-C-strøm, integreret cirkulært polariseret antenne, Impinj E310 RF-kerne (Lepton3), indbygget HID-tastaturemulering, fysisk/ekstern triggerindgang og op til 1 m læserækkevidde."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Bygget omkring CAENs Lepton3 UHF-modul (Impinj E310 læser-IC) med integreret cirkulært polariseret antenne"
  - "Justerbar RF-udgangseffekt fra -5 til +20 dBm (ETSI ERP) / -3 til +22 dBm (FCC EIRP) til kontrollerede zoner op til 1 m"
  - "Enkeltkabel USB 2.0 Type-C busstrøm og kommunikation (5 VDC, ingen ekstern strømforsyning påkrævet)"
  - "Dobbelt driftsprofil: driverløs USB HID-tastaturemulering og CAEN Easy2Read seriel/API-protokol"
  - "Indbygget fysisk triggerknap, 3.5 mm ekstern triggerjack, to-tonet summer, status-LED'er og haptisk vibration"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Skrivebordslæser"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF-egenskaber"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kanaler) / 902–928 (50 kanaler)"
    unit: "MHz"
  - group: "RF-egenskaber"
    label: "Udstrålet RF-udgangseffekt"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "RF-kernearkitektur"
    value: "CAEN Lepton3-modul (Impinj E310 RAIN RFID IC)"
  - group: "RF-egenskaber"
    label: "Nominel læserækkevidde"
    value: "op til 1.0 (afhænger af tag og effekt)"
    unit: "m"
  - group: "RF-egenskaber"
    label: "Integreret antenne"
    value: "Intern patch-antenne med cirkulær polarisation"
  - group: "RF-egenskaber"
    label: "Luftgrænsefladeprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Beregning og software"
    label: "Driftsprofiler"
    value: "USB HID-tastaturemulering · CAEN Easy2Read (USB Virtual COM)"
  - group: "Beregning og software"
    label: "Konfiguration og SDK'er"
    value: "R1353I-konfigurationsværktøj · Easy Controller · C / C# / Java / Python SDK'er"
  - group: "Strøm og grænseflader"
    label: "Vært og strømgrænseflade"
    value: "USB 2.0 Type-C-enhed (5 VDC bus-drevet, maks. 3.5 W)"
  - group: "Strøm og grænseflader"
    label: "Trigger og operatørfeedback"
    value: "Indbygget trykknap · 3.5 mm ekstern triggerjack · LED'er · Summer · Vibration"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Kapslingsklasse"
    value: "IP30 (lavprofil skrivebordspude af ABS/polycarbonat)"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Driftstemperatur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Mål og vægt"
    value: "178 × 140 × 17 · 220"
    unit: "g"
documents:
  - title: "CAEN Slate3 (Model R1353I) — Technical Information Manual"
    docType: "manual"
    file: "https://manuals.plus"
    version: "Rev 0"
    lang: "EN"
  - title: "Caen_R4320P_Proton_datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk oversigt og systemrolle

**CAEN Slate3 (model R1353I)** er en ultratynd (**17 mm** høj) skrivebords RAIN UHF RFID-læser, der er designet til selvbetjeningskasser i detailhandlen, tag-kodningsarbejdsstationer, biblioteksudlånsskranken og sundhedssektorens check-in/check-out-punkter. Bygget omkring CAENs **Lepton3** UHF-modul (**Impinj E310** læser-IC) og en integreret cirkulært polariseret antenne leverer den hurtige enkeltvare- og småpartilæsninger op til **1.0 m** over et enkelt **USB 2.0 Type-C**-kabel uden at kræve eksterne DC-strømforsyninger.

Da uskærmede skrivebords UHF-læsere ofte lider under utilsigtede læsninger af nærliggende tøjstativer eller tilstødende pakkeborde, kombinerer Slate3 bred effektdæmpning (ned til **-5 dBm ERP**) med en **indbygget taktil triggerknap** og en **3.5 mm ekstern triggerjack** til fodpedaler eller optiske sensorer – hvilket sikrer, at RF-emission kun sker, når en genstand bevidst placeres på puden.

## RF-zoneformning og effektdæmpning

I modsætning til faste portal-læsere, der er indstillet til maksimal langdistance-rækkevidde, er Slate3 kalibreret til kontrollerede nær-felts- og kortdistance-skrivebordsomgivelser:

* **Bredt dæmpningsdynamikområde:** Den udstrålede udgangseffekt kan programmeres i 1 dB-trin fra **-5 dBm til +20 dBm ERP** (ETSI `R1353IE`, 865.6–867.6 MHz) eller **-3 dBm til +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), hvilket giver integratorer mulighed for at krympe læseboblen til få centimeter for enkelt-tag-kodning eller udvide den til ~1.0 m for fler-vare-kurvescanninger.
* **Cirkulær polarisation:** Den interne patch-antenne eliminerer tag-orienterings-døde zoner, når mærket tøj, dokumenter eller kasser lægges fladt eller oprejst på læseroverfladen.

## Hardware-grænseflader, triggere og operatørfeedback-matrix

Al værtskommunikation, strømforsyning og eksterne triggersignaler er samlet pænt på det slanke skrivebordschassis:

| Grænseflade / Funktion | Elektriske / protokolspecifikationer | Rolle i integration med kasser og arbejdsstationer |
| :--- | :--- | :--- |
| **USB Type-C-port** | USB 2.0-enhed · 5 VDC bus-drevet (maks. 3.5 W) | Enkeltkabel strøm og data (HID-tastatur eller Virtual COM) |
| **Indbygget trigger** | Taktil trykknap på overfladen | Manuel tryk-for-at-læse / tryk-for-at-kode kontrol ved kasser |
| **Ekstern triggerjack** | 3.5 mm TRS-hjælpeindgang | Tilslutning af industrielle fodpedaler eller optiske tilstedeværelsessensorer |
| **Multimodal feedback** | Status-LED'er + to-tonet summer + vibrationsmotor | Tydelige lyd-, visuelle og haptiske advarsler i støjende detail-/lagerlokaler |

## Driftsprofiler og softwareintegration

1. **Driverløs USB HID-tastaturemulering:** Ud af kassen kan Slate3 opremses som et standard USB-tastatur på tværs af Windows, Linux, macOS og Android-værter – og injicere formaterede EPC-, TID- eller User-hukommelsesstrenge direkte i ethvert aktivt ERP-, WMS- eller browser-cursorfelt med konfigurerbare præfiks/suffiks-tegn og duplikatlæse-undertrykkelsestimere.
2. **CAEN Easy2Read-protokol og SDK'er:** Skift til Virtual COM-profilen afslører CAENs fulde **Easy2Read** binære API (med native biblioteker til C, C#, Java og Python), hvilket låser op for højhastigheds-tag-kommissionering, EPC-skrivning, adgang/dræb-password-låsning og RSSI-filtrering.
3. **R1353I-konfigurationsværktøj og Easy Controller:** Windows-skrivebordsværktøjer til test af læse/skrive-operationer, tuning af RF-dæmpning, konfiguration af trigger-adfærd og opdatering af firmware over USB-C.

## Ofte stillede spørgsmål (FAQ)

### Hvordan adskiller CAEN Slate3 (R1353I) sig fra CAEN Hex (R1290I)?
**Slate3 (R1353I)** er en dedikeret **USB-C-skrivebordspude**, der har Impinj E310 RF-kernen, driverløs HID-tastaturemulering, fysiske/fodpedal-triggerindgange og haptisk vibration. **Hex (R1290I)** er en væg/skrivebords alsidig læser, der tilføjer **Ethernet med PoE**, en **ekstern RP-TNC-antenneport**, **4 optoisolerede GPIO-linjer** og et **OLED-display**.

### Kan Slate3 skrive og låse EPC-data, eller er den kun til læsning?
Selvom standardprofilen **USB HID** er skrivebeskyttet til tastaturinjektion, giver skift af læseren til **Easy2Read** seriel tilstand fuld læse-, skrive-, password-låse- og dræbefunktioner på tværs af EPC-, TID- og User-hukommelsesbanker.

### Hvordan kan jeg forhindre Slate3 i at læse nærliggende mærket lager på tilstødende hylder?
Du kan kombinere to indbyggede kontroller: sænk den udstrålede RF-effekt ned mod **-5 dBm ERP** ved hjælp af konfigurationsværktøjet for at krympe læsezonen til pudeoverfladen, og konfigurer læseren til kun at udsende RF, når den **indbyggede triggerknap** eller en **ekstern 3.5 mm fodpedal** trykkes ned.
