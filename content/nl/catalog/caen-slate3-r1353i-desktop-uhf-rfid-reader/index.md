---
title: "CAEN Slate3 desktop UHF RFID-lezer (Model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Slanke USB-C gevoede RAIN UHF RFID-desktop-lezer met geïntegreerde circulair gepolariseerde antenne, Impinj E310 RF-kern (Lepton3), native HID-toetsenbordemulatie, fysieke/externe triggeringang en tot 1 m leesbereik."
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
priceUnit: "/ stuk"
commentsMode: "all"
math: true
highlights:
  - "Gebouwd rond CAEN's Lepton3 UHF-module (Impinj E310 lezer-IC) met geïntegreerde circulair gepolariseerde antenne"
  - "Regelbaar RF-uitgangsvermogen van -5 tot +20 dBm (ETSI ERP) / -3 tot +22 dBm (FCC EIRP) voor begrensde zones tot 1 m"
  - "Enkelkabel USB 2.0 Type-C busvoeding en communicatie (5 VDC, geen externe voedingsadapter nodig)"
  - "Dubbele bedieningsprofielen: driverloze USB HID-toetsenbordemulatie en CAEN Easy2Read serieel/API-protocol"
  - "Geïntegreerde fysieke triggerknop, 3,5 mm externe triggeraansluiting, tweekleurige zoemer, status-LED's en haptische trilling"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Desktop Lezer"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF-kenmerken"
    label: "Frequentieband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan.) / 902–928 (50 kan.)"
    unit: "MHz"
  - group: "RF-kenmerken"
    label: "Uitgestraald RF-uitgangsvermogen"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "RF-kernarchitectuur"
    value: "CAEN Lepton3 Module (Impinj E310 RAIN RFID IC)"
  - group: "RF-kenmerken"
    label: "Nominaal leesbereik"
    value: "tot 1,0 (tag- en vermogensafhankelijk)"
    unit: "m"
  - group: "RF-kenmerken"
    label: "Geïntegreerde antenne"
    value: "Circulair gepolariseerde interne patchantenne"
  - group: "RF-kenmerken"
    label: "Luchtinterfaceprotocollen"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Compute en software"
    label: "Bedrijfsprofielen"
    value: "USB HID-toetsenbordemulatie · CAEN Easy2Read (USB Virtual COM)"
  - group: "Compute en software"
    label: "Configuratie en SDK's"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDK's"
  - group: "Voeding en interfaces"
    label: "Host- en voedingsinterface"
    value: "USB 2.0 Type-C Device (5 VDC busgevoed, max. 3,5 W)"
  - group: "Voeding en interfaces"
    label: "Trigger en operatorfeedback"
    value: "Ingebouwde drukknop · 3,5 mm externe triggerjack · LED's · Zoemer · Trilling"
  - group: "Fysiek en omgeving"
    label: "Beschermingsgraad"
    value: "IP30 (laagprofiel ABS/polycarbonaat desktop-pad)"
  - group: "Fysiek en omgeving"
    label: "Bedrijfstemperatuur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysiek en omgeving"
    label: "Afmetingen en gewicht"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Technisch overzicht en systeemrol

De **CAEN Slate3 (Model R1353I)** is een ultraslanke (**17 mm** hoge) desktop RAIN UHF RFID-lezer ontworpen voor kassa's, tag-codeerwerkstations, bibliotheekbalies en in-/uitcheckpunten in de zorg. Gebouwd rond CAEN's **Lepton3** UHF-module (**Impinj E310** lezer-IC) en een geïntegreerde circulair gepolariseerde antenne, leest hij snel enkelvoudige items en kleine batches tot **1,0 m** via één **USB 2.0 Type-C**-kabel zonder externe netvoeding.

Omdat niet-afgeschermde bureaulezers vaak ongewenst naastgelegen kledingrekken of paktafels meelezen, combineert de Slate3 een diepe vermogensverzwakking (tot **-5 dBm ERP**) met een **ingebouwde triggerknop** en een **3,5 mm externe triggeringang** voor voetpedalen of optische sensoren — zodat RF alleen uitzendt wanneer bewust een item op de leesmat ligt.

## RF-zonevorming en vermogensverzwakking

In tegenstelling tot vaste portaallezers die op maximaal far-field bereik zijn afgesteld, is de Slate3 gekalibreerd voor gecontroleerde near-field en korte desktopzones:

* **Breed verzwakkingsbereik:** Het uitgestraalde vermogen is per 1 dB instelbaar van **-5 dBm tot +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) of **-3 dBm tot +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), waarmee u het leesveld kunt verkleinen tot enkele centimeters voor enkele tags of uitbreiden naar ~1,0 m voor een volledig mandje.
* **Circulaire polarisatie:** De interne patchantenne voorkomt oriëntatiedode hoeken wanneer kledingstukken, dossiers of dozen vlak of rechtop op het leesoppervlak worden gelegd.

## Matrix voor hardware-interfaces, triggers en operatorfeedback

Alle hostcommunicatie, voeding en externe triggersignalen zijn overzichtelijk ondergebracht op de slanke desktopbehuizing:

| Interface / Functie | Elektrische / protocolspecificatie | Balie- en werkstationintegratierol |
| :--- | :--- | :--- |
| **USB Type-C-poort** | USB 2.0 Device · 5 VDC busgevoed (max. 3,5 W) | Enkelkabel voeding en data (HID-toetsenbord of Virtual COM) |
| **Ingebouwde trigger** | Tactiele drukknop op bovenzijde | Handmatige druk-om-te-lezen / coderen bediening aan POS-balies |
| **Externe triggerjack** | 3,5 mm TRS hulpingang | Aansluiting voor industriële voetpedalen of optische aanwezigheidssensoren |
| **Multimodale feedback** | Status-LED's + Tweekleurige zoemer + Trilmotor | Duidelijke audio-, licht- en trilsignalen in rumoerige retail-/magazijnruimtes |

## Bedrijfsprofielen en software-integratie

1. **Driverloze USB HID-toetsenbordemulatie:** Standaard meldt de Slate3 zich aan als USB-toetsenbord op Windows, Linux, macOS en Android — en voegt opgemaakte EPC-, TID- of User-geheugenreeksen direct in het actieve invoerveld van ERP, WMS of browser met instelbare voor-/achtervoegsels en duplicaatonderdrukking.
2. **CAEN Easy2Read-protocol en SDK's:** Omschakelen naar het Virtual COM-profiel ontsluit CAEN's volledige **Easy2Read** binaire API (met bibliotheken voor C, C#, Java en Python) voor snel tag-schrijven, EPC-codering, wachtwoordvergrendeling/kill en RSSI-filtering.
3. **R1353I Configuration Tool & Easy Controller:** Windows-hulpprogramma's om lees-/schrijfbewerkingen te testen, RF-demping in te stellen, triggergedrag te configureren en firmware via USB-C bij te werken.

## Veelgestelde vragen (FAQ)

### Hoe verschilt de CAEN Slate3 (R1353I) van de CAEN Hex (R1290I)?

De **Slate3 (R1353I)** is een dedicated **USB-C desktop-pad** met de Impinj E310 RF-kern, driverloze HID-toetsenbordemulatie, drukknop-/voetpedaaltriggers en haptische trilling. De **Hex (R1290I)** is een veelzijdige wand-/balielezer met **Ethernet en PoE**, een **externe RP-TNC-antennepoort**, **4 opto-geïsoleerde GPIO-lijnen** en een **OLED-display**.

### Kan de Slate3 EPC-data schrijven en vergrendelen, of is hij alleen-lezen?

Hoewel het standaard **USB HID**-profiel alleen-lezen is voor toetsenbordinvoer, biedt omschakeling naar de seriële modus **Easy2Read** volledige lees-, schrijf-, wachtwoordvergrendeling- en kill-functies voor EPC-, TID- en User-geheugenbanken.

### Hoe voorkom ik dat de Slate3 nabijgelegen tags op aangrenzende rekken meeleest?

Combineer twee ingebouwde functies: verlaag het uitgestraalde RF-vermogen richting **-5 dBm ERP** om het leesbereik te beperken tot het padoppervlak, en stel in dat de lezer pas RF uitzendt wanneer de **bovenknop** of een **extern 3,5 mm voetpedaal** wordt ingedrukt.
