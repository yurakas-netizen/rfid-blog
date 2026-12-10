---
title: "Impinj R700 -sarjan teolliset 4-porttiset RAIN RFID -lukijat (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Yritysluokan lukijat (R700v1, R700v2, R720), joissa EPC Gen2v2- ja Impinj Gen2X™ -tuki, Linux-pohjainen reunalaskenta, PoE/PoE+-virransyöttö ja jopa 1 100 tunnistetta/s lukunopeus."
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
  - "Tuki EPCglobal UHF Gen2 v2 / ISO 18000-63- ja Impinj Gen2X™ -protokollille"
  - "4 monostaattista RP-TNC-porttia (50 Ω) · lukunopeus jopa 1 100 tunnistetta/s"
  - "Joustava virta: PoE (802.3af) tai PoE+ (802.3at) LLDP-neuvottelulla"
  - "Sulautettu Linux-käyttöjärjestelmä natiivilla REST API-, LLRP- ja MQTT-tuella"
  - "Painevalettu alumiinirunko, IP50-suojausluokka, iskun- ja tärinänkesto MIL-STD-810G:n mukaan"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge-laskenta"
specs:
  - group: "RF-arkkitehtuuri"
    label: "Taajuuskaistat"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japani: 916.7–920.9"
    unit: "MHz"
  - group: "RF-arkkitehtuuri"
    label: "Johtuva TX-lähtöteho"
    value: "10 … 33 (0,25 dB askel, aluekohtainen)"
    unit: "dBm"
  - group: "RF-arkkitehtuuri"
    label: "Vastaanottoherkkyys"
    value: "-93 (Tyypillinen CISC 90% PSR), Ihanteellinen: -94"
    unit: "dBm"
  - group: "RF-arkkitehtuuri"
    label: "Ilmarajapintaprotokollat"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-arkkitehtuuri"
    label: "Antenniportit"
    value: "4 × monostaattinen RP-TNC (50 Ω)"
  - group: "RF-arkkitehtuuri"
    label: "Huippulukunopeus"
    value: "jopa 1 100"
    unit: "tunnistetta/s"
  - group: "Laskenta ja muisti"
    label: "Suoritin"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Laskenta ja muisti"
    label: "Muisti"
    value: "1 Gt Flash · 1 Gt RAM (LPDDR4 1,6 GHz mallissa R700v2)"
  - group: "Laskenta ja muisti"
    label: "Omien sovellusten osio (CAP)"
    value: "256 Mt (R700v1/R720) · 768 Mt (R700v2)"
  - group: "Laskenta ja muisti"
    label: "Käyttöjärjestelmä"
    value: "Suojattu Linux (6.6 tai 5.10 ydin) Impinj Octane -laiteohjelmistolla"
  - group: "Virransyöttö ja liitännät"
    label: "Verkko ja virta"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Virransyöttö ja liitännät"
    label: "USB-liitännät"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Virransyöttö ja liitännät"
    label: "Optoerotettu GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-napainen 3,81 mm)"
  - group: "Mekaniikka ja ympäristö"
    label: "Kotelointiluokka"
    value: "IP50 (painevalettu alumiini)"
  - group: "Mekaniikka ja ympäristö"
    label: "Käyttölämpötila"
    value: "-20 … +55 (teholla 31,5 dBm) / -20 … +50 (teholla 33 dBm)"
    unit: "°C"
  - group: "Mekaniikka ja ympäristö"
    label: "Mitat ja paino"
    value: "21,4 × 14,9 × 3,0 (ilman kiinnikkeitä) · 0,96"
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
## Tekninen yleiskuvaus ja järjestelmärooli

Impinj R700 -sarja (R700v1, R700v2, R720) koostuu yritysluokan 4-porttisista RAIN RFID -lukijoista vaativiin IoT-käyttöönottoihin. Rakennettuna edistyneiden RF-ydinten ympärille EPC Gen2v2- ja Impinj Gen2X™ -tuella ne tuottavat jopa 1 100 lukua sekunnissa tyypillisellä -93 dBm vastaanottoherkkyydellä. Sulautettu Linux-käyttöjärjestelmä tarjoaa turvallisen ja päivitettävän ympäristön reunalaskentaan natiivilla MQTT-, REST API- ja LLRP-tuella, poistaen raskaan väliohjelmiston tarpeen.

## RF-linkkibudjetti ja tehokalibrointi

Maksimi johtuva lähetysteho on 33 dBm (2 W) PoE+-syötöllä. ETSI-alueilla lakisääteinen säteilyraja on 2 W ERP (≈ 35,15 dBm EIRP dipoliin verrattuna). Käytettäessä ympyräpolarisoitua antennia, jonka vahvistus on 8 dBiC (tehollinen lineaarinen vahvistus ≈ 5,5–6 dBi), johtuvaa tehoa on laskettava tasolle ≈ 29 dBm EIRP-rajojen noudattamiseksi. FCC/SRRC-alueilla täysi 33 dBm johtuva lähtöteho on sallittu.

## Virransyöttö- ja GPIO-matriisi

| Malli | PoE (802.3af) | PoE+ (802.3at) | Huomautus |
| --- | --- | --- | --- |
| R700v1 | Tuettu (maks. 30 dBm) | Tuettu (maks. 33 dBm) | LLDP-neuvottelu |
| R700v2 | Ei tuettu | Vaaditaan (maks. 33 dBm) | Vaatii PoE+:n kaikissa tiloissa |
| R720 | Tuettu (maks. 20 dBm) | Tuettu (maks. 33 dBm) | LLDP-neuvottelu |

GPIO (2 IN / 3 OUT) on täysin optisesti eristetty. Liitin: Phoenix Contact 9-napainen, 3,81 mm jako. Tulot hyväksyvät 3–30 V (logiikka 1), lähdöt kytkevät jopa 1,5 A (Source/Sink).

## Usein kysytyt kysymykset (FAQ)

**Voiko lukijan syöttää virtaa tavallisella PoE:lla (802.3af)?**
Kyllä, malleissa R700v1 ja R720, mutta enimmäislähetysteho rajoittuu (30 dBm ja 20 dBm vastaavasti). R700v2-malli vaatii PoE+:n kaikkeen käyttöön.

**Mitä hyötyä Impinj Gen2X™ -tuesta on?**
Se on RAIN-standardin parannus, joka nopeuttaa inventointia, pidentää lukuetäisyyttä ja hallitsee suuria tunnistejoukkoja tehokkaasti toimien saumattomasti tavallisten Gen2-tunnisteiden rinnalla ilman ristiriitoja.

**Kuinka paljon laitteessa on muistia omille sovelluksille?**
Custom Application Partition (CAP) tarjoaa 256 Mt malleissa R700v1/R720 ja 768 Mt mallissa R700v2, mikä mahdollistaa monipuolisen reunalogiikan suorittamisen suoraan lukijassa.
