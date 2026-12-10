---
title: "CAEN Slate3 UHF RFID-bordsläsare (modell R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Tunn USB-C-driven RAIN UHF RFID-bordsläsare med integrerad cirkulärpolariserad antenn, Impinj E310 RF-kärna (Lepton3), inbyggd HID-tangentbordsemulering, fysisk/extern trigger och upp till 1 m läsavstånd."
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
priceUnit: "/ st"
commentsMode: "all"
math: true
highlights:
  - "Byggd kring CAEN:s UHF-modul Lepton3 (Impinj E310 läsarkrets) med integrerad cirkulärpolariserad antenn"
  - "Justerbar RF-uteffekt från -5 till +20 dBm (ETSI ERP) / -3 till +22 dBm (FCC EIRP) för kontrollerade zoner upp till 1 m"
  - "Enkelkabel USB 2.0 Type-C för bussmatning och kommunikation (5 VDC, ingen extern nätadapter krävs)"
  - "Dubbla driftprofiler: drivrutinsfri USB HID-tangentbordsemulering och CAEN Easy2Read seriellt/API-protokoll"
  - "Inbyggd fysisk triggerknapp, 3,5 mm extern triggeringång, tvåtonig summer, status-LED och haptisk vibration"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Bordsläsare"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Utstrålad RF-uteffekt"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "RF-kärnarkitektur"
    value: "CAEN Lepton3-modul (Impinj E310 RAIN RFID IC)"
  - group: "RF-egenskaper"
    label: "Nominellt läsavstånd"
    value: "upp till 1,0 (beroende på tagg och effekt)"
    unit: "m"
  - group: "RF-egenskaper"
    label: "Integrerad antenn"
    value: "Cirkulärpolariserad intern patchantenn"
  - group: "RF-egenskaper"
    label: "Luftgränssnittsprotokoll"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Beräkning & Mjukvara"
    label: "Driftprofiler"
    value: "USB HID-tangentbordsemulering · CAEN Easy2Read (USB Virtual COM)"
  - group: "Beräkning & Mjukvara"
    label: "Konfiguration & SDK:er"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDK"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Värd- & strömgränssnitt"
    value: "USB 2.0 Type-C-enhet (5 VDC bussmatad, 3,5 W max)"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Trigger & Operatörsåterkoppling"
    value: "Inbyggd tryckknapp · 3,5 mm extern triggerport · LED · Summer · Vibration"
  - group: "Fysiskt & Miljö"
    label: "Kapslingsklass"
    value: "IP30 (lågprofils bordsplatta i ABS/polykarbonat)"
  - group: "Fysiskt & Miljö"
    label: "Driftstemperatur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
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
## Teknisk översikt och systemroll

**CAEN Slate3 (modell R1353I)** är en ultratunn (**17 mm** hög) RAIN UHF RFID-bordsläsare utvecklad för butikskassor, taggkodningsstationer, bibliotekslånediskar och in-/utcheckning inom sjukvården. Byggd kring CAEN:s UHF-modul **Lepton3** (**Impinj E310**-läsarkrets) och en integrerad cirkulärpolariserad antenn ger den snabba avläsningar av enstaka objekt och mindre partier upp till **1,0 m** via en enda **USB 2.0 Type-C**-kabel utan extern strömadapter.

Eftersom oskärmade UHF-bordsläsare ofta drabbas av ströläsningar från närliggande klädställningar eller intilliggande packbord kombinerar Slate3 ett brett dämpningsområde (ned till **-5 dBm ERP**) med en **inbyggd taktil triggerknapp** och en **3,5 mm extern triggeringång** för fotpedaler eller optiska sensorer—vilket garanterar att RF-fältet bara aktiveras när ett objekt avsiktligt läggs på plattan.

## RF-zonformning och effektdämpning

Till skillnad från fasta portalläsare som optimeras för maximal räckvidd i fjärrfältet är Slate3 kalibrerad för kontrollerade närfälts- och kortdistanszoner på skrivbord:

* **Brett dynamiskt dämpningsområde:** Utstrålad uteffekt programmeras i steg om 1 dB från **-5 dBm till +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) eller **-3 dBm till +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), så integratörer kan krympa läszonen till några centimeter för kodning av en enda tagg eller utöka den till ~1,0 m för korgskanning.
* **Cirkulär polarisation:** Den interna patchantennen eliminerar döda orienteringsvinklar när märkta plagg, dokument eller kartonger läggs plant eller stående på läsarytan.

## Matris för hårdvarugränssnitt, triggers och återkoppling

All värdkommunikation, strömmatning och externa triggersignaler är prydligt samlade i det tunna bordschassit:

| Gränssnitt / Funktion | Elektrisk / Protokollspecifikation | Roll vid disk & arbetsstation |
| :--- | :--- | :--- |
| **USB Type-C-port** | USB 2.0-enhet · 5 VDC bussmatad (3,5 W max) | Enkelkabelmatning och data (HID-tangentbord eller Virtual COM) |
| **Inbyggd trigger** | Taktil tryckknapp på ovansidan | Manuell tryck-för-att-läsa/koda-styrning vid kassadiskar |
| **Extern triggerport** | 3,5 mm TRS-auxingång | Ansluter industriella fotpedaler eller optiska närvarosensorer |
| **Multimodal återkoppling** | Status-LED + Tvåtonig summer + Vibrationsmotor | Tydliga ljud-, ljus- och vibrationssignaler i bullriga miljöer |

## Driftprofiler och mjukvaruintegration

1. **Drivrutinsfri USB HID-tangentbordsemulering:** Direkt ur lådan kan Slate3 registreras som ett vanligt USB-tangentbord i Windows, Linux, macOS och Android—och mata in formaterade EPC-, TID- eller User-minnessträngar direkt i valfritt ERP-, WMS- eller webbläsarfält med konfigurerbara prefix/suffix och spärrtid mot dubbletter.
2. **CAEN Easy2Read-protokoll & SDK:er:** Genom att växla till Virtual COM-profilen exponeras CAEN:s fullständiga binära **Easy2Read**-API (med bibliotek för C, C#, Java och Python), vilket ger snabb tagginitiering, EPC-skrivning, lösenordslåsning och RSSI-filtrering.
3. **R1353I Configuration Tool & Easy Controller:** Windows-verktyg för att testa läs-/skrivoperationer, justera RF-dämpning, konfigurera triggerbeteende och uppdatera firmware via USB-C.

## Vanliga frågor (FAQ)

### Hur skiljer sig CAEN Slate3 (R1353I) från CAEN Hex (R1290I)?

**Slate3 (R1353I)** är en ren **USB-C-bordsplatta** med Impinj E310 RF-kärna, drivrutinsfri HID-tangentbordsemulering, fysiska/fotpedals-triggeringångar och haptisk vibration. **Hex (R1290I)** är en mångsidig vägg-/diskläsare som lägger till **Ethernet med PoE**, en **extern RP-TNC-antennport**, **4 optoisolerade GPIO-linjer** och en **OLED-display**.

### Kan Slate3 skriva och låsa EPC-data, eller är den bara läsbar?

Standardprofilen **USB HID** är läsläge för tangentbordsinmatning, men när läsaren växlas till seriellt **Easy2Read**-läge får du full funktionalitet för läsning, skrivning, lösenordslåsning och kill-kommandon över EPC-, TID- och User-minnesbankerna.

### Hur förhindrar jag att Slate3 läser intilliggande märkta varor på närliggande hyllor?

Kombinera två inbyggda kontroller: sänk den utstrålade RF-effekten ned mot **-5 dBm ERP** i konfigurationsverktyget för att krympa läszonen till plattans yta, och ställ in läsaren så att den endast sänder RF när den **inbyggda triggerknappen** eller en **extern 3,5 mm fotpedal** hålls intryckt.
