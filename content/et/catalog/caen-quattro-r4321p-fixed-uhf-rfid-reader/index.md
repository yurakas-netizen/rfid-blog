---
title: "CAEN Quattro statsionaarne UHF RFID-luger (mudel R4321P, 4 porti)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktne 4-pordiline statsionaarne RAIN UHF RFID-luger juhtiva TX-võimsusega kuni +31,5 dBm (ETSI), -84 dBm vastuvõtutundlikkusega, IEEE 802.3af PoE, manustatud Debian Linuxi ja optoisoleeritud GPIO-ga."
translationKey: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "WR4321PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "4 monostaatilist RP-TNC antenniporti (50 Ω), mis annavad ETSI sagedusalas kuni +31,5 dBm (1,4 W) juhtivat TX-võimsust"
  - "-84 dBm vastuvõtutundlikkus koos Gen2 Dense Reader Mode (DRM) haldusega"
  - "Ühe kaabliga IEEE 802.3af PoE (12,95 W) või väline 5 VDC (12 W) toiteallikas"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) protsessor manustatud Debian Linuxi, sisemise skriptimise ja Java toega"
  - "4 optoisoleeritud GPIO liini (2 IN / 2 OUT) 10-pooluselise kruviklemmploki kaudu õhukeses 27 mm korpuses"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Statsionaarne luger"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF-arhitektuur"
    label: "Sagedusala (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-arhitektuur"
    label: "Juhtiv TX-väljundvõimsus"
    value: "Kuni +31,5 (1,4 W ETSI) / Kuni +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-arhitektuur"
    label: "Maks. vastuvõtutundlikkus"
    value: "-84"
    unit: "dBm"
  - group: "Arvutus & Tarkvara"
    label: "Protsessor & Operatsioonisüsteem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Manustatud Debian Linux"
  - group: "Toide & Liidesed"
    label: "Toitevalikud"
    value: "IEEE 802.3af PoE (12,95 W) või 5 VDC (12 W)"
  - group: "Mehaanika & Keskkond"
    label: "Mõõtmed & Kaal"
    value: "210 × 140 × 27 · 740 g"
    unit: "mm"
documents:
  - title: "CAEN Quattro (R4321P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Caen_R4321P_Quattro_datasheet.pdf"
    lang: "EN"
  - title: "CAEN Quattro (R4321P) — Technical Information Manual (Rev. 05)"
    docType: "manual"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/R4321P_Quattro_Technical-Information-Manual_Rev_05.pdf"
    version: "Rev. 05"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Tehniline ülevaade ja süsteemi roll

**CAEN Quattro (mudel R4321P)** on kompaktne 4-pordiline statsionaarne RAIN UHF RFID-luger, mis on loodud jaemüügiportaalidele, nutiriiulitele ja lao läbipääsupunktidele. Vaid **27 mm** õhukese profiiliga annab see kuni **+31,5 dBm (1,4 W)** juhtivat väljundvõimsust nelja monostaatilise RP-TNC pordi kaudu.

Töötades **ARM9 @ 400 MHz** protsessoril manustatud **Debian Linuxiga**, toetab seade kohalikke Java-rakendusi, kohandatud skripte ja otseseid USB-lisaseadmete ühendusi ilma välist arvutit vajamata.

## Põhispetsifikatsioonid ja liidesed

* **RF & Toide:** Töötab ETSI/FCC sagedustel kuni +31,5 dBm võimsuse, -84 dBm tundlikkuse ja standardse **IEEE 802.3af PoE** (12,95 W) või 5 VDC toitega.
* **Ühenduvus & I/O:** Sisaldab Gigabit Ethernetti, USB Host/Device porte ja 2 optoisoleeritud digitaalsisendit / 2 pooljuhtrelee väljundit kruviklemmi kaudu.
* **Keskkond:** IP30 kaitseklassiga korpus, loodud sisetööks temperatuurivahemikus -10 °C kuni +55 °C.

## Korduma kippuvad küsimused (KKK)

* **Kas see vajab PoE+ (802.3at) toidet?** Ei, täielik +31,5 dBm võimsus saavutatakse tavalise **IEEE 802.3af PoE** või 5 VDC toiteallikaga.
* **Milleks on USB Host port?** See võimaldab ühendada väliseid lisaseadmeid, näiteks vöötkoodiskannereid või printereid, otse Linuxipõhise lugeriga.
* **Kuidas erineb see mudelist CAEN Lepton4 (R4328P)?** Mõlemal on identsed mõõtmed (210 × 140 × 27 mm), 4 RP-TNC porti ja PoE näitajad, kuid Lepton4 on varustatud Impinj E710 kiibiga parema -90 dBm tundlikkuse saavutamiseks.
