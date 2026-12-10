---
title: "CAEN Quattro kiinteä UHF RFID -lukija (malli R4321P, 4-porttinen)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompakti 4-porttinen kiinteä RAIN UHF RFID -lukija jopa +31,5 dBm johtuvalla TX-teholla (ETSI), -84 dBm vastaanottoherkkyydellä, IEEE 802.3af PoE:lla, sulautetulla Debian Linuxilla ja optoerotetulla GPIO:lla."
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
  - "4 monostaattista RP-TNC-antenniporttia (50 Ω), jotka tuottavat jopa +31,5 dBm (1,4 W) johtuvan TX-tehon ETSI-kaistoilla"
  - "-84 dBm vastaanottoherkkyys Gen2 Dense Reader Mode (DRM) -hallinnalla"
  - "Yhden kaapelin IEEE 802.3af PoE (12,95 W) tai ulkoinen 5 VDC (12 W) virtalähde"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) -suoritin sulautetulla Debian Linuxilla, sisäisellä skriptauksella ja Java-tuella"
  - "4 optisesti erotettua GPIO-linjaa (2 IN / 2 OUT) 10-napaisen ruuviliittimen kautta ohuessa 27 mm kotelossa"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Kiinteä lukija"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF-ominaisuudet"
    label: "Taajuuskaista (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-ominaisuudet"
    label: "Johtuva TX-lähtöteho"
    value: "Jopa +31,5 (1,4 W ETSI) / Jopa +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Maksimi vastaanottoherkkyys"
    value: "-84"
    unit: "dBm"
  - group: "Laskenta ja ohjelmistot"
    label: "Suoritin ja käyttöjärjestelmä"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Sulautettu Debian Linux"
  - group: "Virransyöttö ja liitännät"
    label: "Virtalähdevaihtoehdot"
    value: "IEEE 802.3af PoE (12,95 W) tai 5 VDC (12 W)"
  - group: "Rakenne ja ympäristö"
    label: "Mitat ja paino"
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
## Tekninen yleiskuvaus ja järjestelmärooli

**CAEN Quattro (malli R4321P)** on kompakti, 4-porttinen kiinteä RAIN UHF RFID -lukija myymäläportteihin, älyhyllyihin ja varaston kulkupisteisiin. Vain **27 mm** paksuna se tuottaa jopa **+31,5 dBm (1,4 W)** johtuvan lähtötehon neljän monostaattisen RP-TNC-portin kautta. 

Toimien **ARM9 @ 400 MHz** -suorittimella ja sulautetulla **Debian Linuxilla**, laite tukee paikallisia Java-sovelluksia, räätälöityjä skriptejä ja suoria USB-oheislaiteliitäntöjä ilman ulkoista tietokonetta.

## Keskeiset määritykset ja liitännät

* **RF ja virta:** Toimii ETSI/FCC-taajuuksilla jopa +31,5 dBm teholla, -84 dBm herkkyydellä ja tavallisella **IEEE 802.3af PoE**:lla (12,95 W) tai 5 VDC -virtalähteellä.
* **Yhteydet ja I/O:** Sisältää Gigabit Ethernetin, USB Host/Device -portit sekä 2 optoerotettua digitaalituloa / 2 puolijohderelälähtöä ruuviliittimellä.
* **Ympäristö:** Sijoitettu IP30-luokiteltuun koteloon sisäkäyttöön lämpötiloissa -10 °C … +55 °C.

## Usein kysytyt kysymykset (FAQ)

* **Tarvitseeko se PoE+:n (802.3at)?** Ei, täysi +31,5 dBm teho saavutetaan tavallisella **IEEE 802.3af PoE**:lla tai 5 VDC -virtalähteellä.
* **Mihin USB Host -porttia käytetään?** Sen avulla voidaan liittää ulkoisia laitteita, kuten viivakoodilukijoita tai tulostimia, suoraan Linux-pohjaiseen lukijaan.
* **Miten se vertautuu CAEN Lepton4:ään (R4328P)?** Molemmilla on identtiset mitat (210 × 140 × 27 mm), 4 RP-TNC-porttia ja PoE-määritykset, kun taas Lepton4 päivittyy Impinj E710 -siruun tarjoten paremman -90 dBm herkkyyden.
