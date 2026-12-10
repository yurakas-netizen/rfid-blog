---
title: "CAEN Hex mångsidig UHF RFID-läsare (modell R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Mångsidig RAIN UHF RFID-läsare för bords- och väggmontage med integrerad cirkulärpolariserad antenn, extern RP-TNC-port, OLED-display, PoE/USB-anslutning och optoisolerad GPIO."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ st"
commentsMode: "all"
math: true
highlights:
  - "Integrerad cirkulärpolariserad antenn kombinerad med 1 extern RP-TNC-port för utökad täckning"
  - "Programmerbar RF-effekt från 8 dBm till 25 dBm ERP (ETSI) / 8,5 dBm till 25,5 dBm ERP (FCC) i 1 dB-steg"
  - "Dubbel värdanslutning: 10/100Base-T Ethernet med IEEE 802.3af PoE och USB 2.0 Hi-Speed"
  - "Inbyggd monokrom OLED-statusdisplay, knappsats, närhetssensor, flerfärgs-LED och summer"
  - "4 optoisolerade GPIO-linjer (2 IN / 2 UT) för externa triggersensorer och indikeringsreläer"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Integrerad läsare"
  - "PoE"
  - "Bords- & Väggmontage"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Utstrålad RF-uteffekt"
    value: "8 … 25 (ETSI) / 8,5 … 25,5 (FCC)"
    unit: "dBm ERP"
  - group: "RF-egenskaper"
    label: "Antenner"
    value: "Integrerad cirkulärpolariserad + 1 × extern RP-TNC hona"
  - group: "RF-egenskaper"
    label: "Luftgränssnittsprotokoll"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Beräkning & Användargränssnitt"
    label: "Värdintegrationsprotokoll"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Tangentbordsemulering"
  - group: "Beräkning & Användargränssnitt"
    label: "Lokal operatörsåterkoppling"
    value: "OLED-display · Knappsats · Närhetssensor · 4 status-LED · Summer"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Nätverk & USB-gränssnitt"
    value: "Ethernet (RJ45) med IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Strömförsörjningsalternativ"
    value: "IEEE 802.3af PoE eller 5 VDC via USB / extern matning"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Optoisolerad GPIO"
    value: "2 × optoisolerad IN · 2 × optoisolerad UT"
  - group: "Fysiskt & Miljö"
    label: "Kapslingsklass"
    value: "IP30"
  - group: "Fysiskt & Miljö"
    label: "Driftstemperatur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk översikt och systemroll

**CAEN Hex (modell R1290I)** är en tunn, mångsidig RAIN UHF RFID-läsare utvecklad för korta till medellånga läsavstånd—inklusive kassadiskar, sjukhusskåp, dokumentstationer och smala dörrpassager. Med en **integrerad cirkulärpolariserad antenn** i ett 25 mm platt chassi samt en **extern RP-TNC-port** kan den täcka både en primär bordsyta och en angränsande zon från en enda PoE-kabel.

Till skillnad från rena svarta lådor har Hex en frontmonterad **OLED-display, knappsats, närhetssensor och fyra färgkodade LED-indikatorer**, vilket ger användaren omedelbar visuell och akustisk bekräftelse utan ansluten bildskärm.

## RF-zontäckning och effektkalibrering

Programmerbar i **1 dB-steg** från **8 dBm till 25 dBm ERP** (ETSI) eller **8,5 dBm till 25,5 dBm ERP** (FCC) förhindrar Hex oönskade ströläsningar i täta butikslager och packstationer:

* **Intern cirkulärantenn:** Optimerad för närfält och bords-/väggzoner upp till ~1,5–2 m beroende på taggstorlek och effektdämpning.
* **Extern antennport (RP-TNC):** Ansluter en extra linjär eller cirkulär panelantenn för att övervaka motsatt dörrpost eller hyllplan utan att lägga till ytterligare en nätverksläsare.

## Matris för ström, nätverk och operatörsgränssnitt

| Gränssnitt / Funktion | Specifikation | Roll vid driftsättning |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Enkelkabeldata och ström för vägg-/skåpmontage |
| **USB 2.0 Hi-Speed** | USB-enhet (5 VDC bussmatad) | Plug-and-play för arbetsstation eller kassasystem |
| **Optoisolerad GPIO** | 2 × Digital IN · 2 × Digital UT | Ljusbommar, tryckknappar, externa signaltorn |
| **OLED & Knappsats** | Monokrom OLED + taktila knappar | Lokal IP-/statusdiagnostik och fristående batchåterkoppling |
| **Närhetssensor** | Inbyggd optisk närvarodetektor | Aktiverar RF-fältet först när ett objekt eller en hand närmar sig plattan |

## Mjukvara och värdintegration

1. **CAEN Easy2Read-protokoll & SDK:er:** Full kompatibilitet med CAEN:s enhetliga API för C, C#, Java och Python för smidig samdrift med Quattro och Proton.
2. **HID-tangentbordsemulering:** Stöder direkt EPC/ASCII-inmatning via USB i äldre ERP/POS-gränssnitt utan anpassad mellanvara.
3. **Webbkonfigurator:** Inbyggt HTTP-gränssnitt för inställning av TX-effekt, antennmultiplexing och GPIO-regler.

## Vanliga frågor (FAQ)

### Kan CAEN Hex (R1290I) drivas enbart via USB-ström utan PoE?

Ja. Vid användning som bordsstation eller kassaläsare drivs Hex direkt via **5 VDC USB** samtidigt som den kommunicerar via USB 2.0. För väggmontage eller fasta punkter växlar den sömlöst till **IEEE 802.3af PoE** över Ethernet.

### Hur hjälper närhetssensorn i bords- och kioskmiljöer?

Vid kontinuerlig läsning på en disk kan konstant RF-sändning av misstag läsa närliggande varor eller skapa värme. Den inbyggda **närhetssensorn** håller RF-steget i vila tills ett objekt eller en hand kommer in i zonen, vilket utlöser omedelbar avläsning.

### Kan jag ansluta en extern långdistansantenn till Hex?

Hex har en extern **RP-TNC**-kontakt utöver sin interna antenn. Eftersom maxeffekten är begränsad till **25 dBm ERP** (medellång räckvidd) bör fullstora lagerportaler (+31,5 dBm ledande) istället använda **CAEN Quattro (R4321P)** eller **Proton (R4320P)**.
