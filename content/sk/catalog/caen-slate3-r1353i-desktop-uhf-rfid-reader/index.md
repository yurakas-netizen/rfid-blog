---
title: "Stolná čítačka RFID UHF CAEN Slate3 (model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Tenká stolná čítačka RAIN UHF RFID napájaná cez USB-C s integrovanou kruhovo polarizovanou anténou, RF jadrom Impinj E310 (Lepton3), natívnou emuláciou klávesnice HID, fyzickým/externým spúšťacím vstupom a dosahom čítania do 1 m."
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
priceUnit: "/ ks"
commentsMode: "all"
math: true
highlights:
  - "Postavené na UHF module CAEN Lepton3 (čip Impinj E310) s integrovanou kruhovo polarizovanou anténou"
  - "Nastaviteľný RF výkon od -5 do +20 dBm (ETSI ERP) / -3 až +22 dBm (FCC EIRP) pre kontrolované zóny do 1 m"
  - "Napájanie a komunikácia jedným káblom cez USB 2.0 Type-C (5 VDC, bez externého napájacieho adaptéra)"
  - "Dva prevádzkové profily: bezovládačová emulácia klávesnice USB HID a sériový/API protokol CAEN Easy2Read"
  - "Integrované fyzické spúšťacie tlačidlo, 3,5 mm konektor pre externú spúšť, dvojtónový bzučiak, stavové LED a haptické vibrácie"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Stolná čítačka"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF parametre"
    label: "Frekvenčné pásmo (ETSI / FCC)"
    value: "865,600–867,600 (4 kanály) / 902–928 (50 kanálov)"
    unit: "MHz"
  - group: "RF parametre"
    label: "Vyžarovaný výstupný RF výkon"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF parametre"
    label: "Architektúra RF jadra"
    value: "Modul CAEN Lepton3 (čip Impinj E310 RAIN RFID)"
  - group: "RF parametre"
    label: "Nominálny dosah čítania"
    value: "až 1,0 (v závislosti od tagu a výkonu)"
    unit: "m"
  - group: "RF parametre"
    label: "Integrovaná anténa"
    value: "Interná kruhovo polarizovaná patch anténa"
  - group: "RF parametre"
    label: "Protokoly rádiového rozhrania"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Výpočty a softvér"
    label: "Prevádzkové profily"
    value: "Emulácia klávesnice USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Výpočty a softvér"
    label: "Konfigurácia a SDK"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDK"
  - group: "Napájanie a rozhrania"
    label: "Rozhranie k hostiteľovi a napájanie"
    value: "USB 2.0 Type-C Device (napájanie zo zbernice 5 VDC, max. 3,5 W)"
  - group: "Napájanie a rozhrania"
    label: "Spúšť a spätná väzba obsluhe"
    value: "Vstavané tlačidlo · 3,5 mm jack pre externú spúšť · LED · bzučiak · vibrácie"
  - group: "Fyzické a environmentálne parametre"
    label: "Stupeň krytia"
    value: "IP30 (nízkoprofilová stolná podložka z ABS/polykarbonátu)"
  - group: "Fyzické a environmentálne parametre"
    label: "Prevádzková teplota"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fyzické a environmentálne parametre"
    label: "Rozmery a hmotnosť"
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
## Technický prehľad a rola v systéme

**CAEN Slate3 (model R1353I)** je ultratenká (**17 mm** výška) stolná čítačka RAIN UHF RFID navrhnutá pre pokladničné pulty v maloobchode, kódovacie pracoviská tagov, výpožičné pulty v knižniciach a zdravotnícke výdajné miesta. Postavená na UHF module **Lepton3** spoločnosti CAEN (**čip Impinj E310**) a integrovanej kruhovo polarizovanej anténe zabezpečuje rýchle čítanie jednotlivých položiek aj menších dávok do vzdialenosti **1,0 m** cez jediný kábel **USB 2.0 Type-C** bez potreby externého napájacieho adaptéra.

Keďže netienené stolné UHF čítačky často trpia nechceným čítaním blízkych stojanov s oblečením alebo susedných baliacich stolov, spája Slate3 široký útlm výkonu (až po **-5 dBm ERP**) s **vstavaným dotykovým spúšťacím tlačidlom** a **3,5 mm konektorom pre externú spúšť** (nožný pedál alebo optický senzor) — RF vyžarovanie tak prebieha výlučne pri priložení položky na podložku.

## Tvarovanie RF zóny a útlm výkonu

Na rozdiel od stacionárnych portálových čítačiek ladených na maximálny dosah vo vzdialenom poli je Slate3 kalibrovaná pre kontrolované blízke pole a krátke stolné pracovné obálky:

* **Široký dynamický rozsah útlmu:** Vyžarovaný výkon je programovateľný v krokoch po 1 dB od **-5 dBm do +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) alebo **-3 dBm až +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), čo integrátorom umožňuje zúžiť čítaciu zónu na niekoľko centimetrov pri kódovaní jedného tagu alebo ju rozšíriť na ~1,0 m pri skenovaní košíkov.
* **Kruhová polarizácia:** Interná patch anténa odstraňuje hluché miesta orientácie, keď sa označené odevy, dokumenty alebo škatule položia naplocho či zvislo na povrch čítačky.

## Matica hardvérových rozhraní, spúští a spätnej väzby obsluhe

Všetka komunikácia s hostiteľom, napájanie aj signály externej spúšte sú čisto sústredené na tenkom stolnom šasi:

| Rozhranie / funkcia | Elektrická / protokolová špecifikácia | Úloha na pulte a pracovisku |
| :--- | :--- | :--- |
| **Port USB Type-C** | USB 2.0 Device · napájanie 5 VDC zo zbernice (max. 3,5 W) | Napájanie a dáta jedným káblom (klávesnica HID alebo Virtual COM) |
| **Vstavaná spúšť** | Dotykové tlačidlo na hornej ploche | Manuálne ovládanie push-to-read / push-to-encode pri pokladniach |
| **Konektor externej spúšte** | 3,5 mm TRS pomocný vstup | Pripája priemyselné nožné pedále alebo optické senzory prítomnosti |
| **Multimodálna spätná väzba** | Stavové LED + dvojtónový bzučiak + vibračný motor | Zreteľná zvuková, vizuálna a haptická signalizácia v hlučnom prostredí |

## Prevádzkové profily a softvérová integrácia

1. **Bezovládačová emulácia klávesnice USB HID:** Po vybalení sa Slate3 prihlási ako štandardná USB klávesnica vo Windows, Linuxe, macOS a Androide — vkladá naformátované reťazce z pamäte EPC, TID alebo User priamo do poľa kurzora v ERP, WMS alebo prehliadači s nastaviteľným prefixom/sufixom a potlačením duplikátov.
2. **Protokol CAEN Easy2Read a SDK:** Prepnutím do profilu Virtual COM získate prístup k plnému binárnemu API **Easy2Read** (s natívnymi knižnicami pre C, C#, Java a Python), čo odomyká rýchle uvádzanie tagov do prevádzky, zápis EPC, zamykanie prístupovým/kill heslom a filtrovanie podľa RSSI.
3. **R1353I Configuration Tool a Easy Controller:** Aplikácie pre Windows na testovanie čítania/zápisu, ladenie RF útlmu, nastavenie správania spúšte a aktualizáciu firmvéru cez USB-C.

## Často kladené otázky (FAQ)

### Ako sa CAEN Slate3 (R1353I) líši od CAEN Hex (R1290I)?

**Slate3 (R1353I)** je jednoúčelová **USB-C stolná podložka** s RF jadrom Impinj E310, bezovládačovou emuláciou klávesnice HID, vstupmi pre fyzickú/pedálovú spúšť a haptickými vibráciami. **Hex (R1290I)** je nástenná/pultová viacúčelová čítačka, ktorá pridáva **Ethernet s PoE**, **externý port antény RP-TNC**, **4 opticky izolované linky GPIO** a **OLED displej**.

### Dokáže Slate3 zapisovať a zamykať dáta EPC, alebo je len na čítanie?

Zatiaľ čo predvolený profil **USB HID** je len na čítanie (vkladanie znakov klávesnice), prepnutím čítačky do sériového režimu **Easy2Read** získate plné možnosti čítania, zápisu, uzamknutia heslom aj zneškodnenia (kill) v pamäťových bankách EPC, TID a User.

### Ako zabránim tomu, aby Slate3 čítala okolité označené zásoby na susedných policiach?

Môžete skombinovať dve vstavané nastavenia: znížte vyžarovaný RF výkon smerom k **-5 dBm ERP** pomocou konfiguračného nástroja na zmenšenie čítacej zóny k povrchu podložky a nastavte čítačku tak, aby vysielala iba pri stlačení **vstavaného spúšťacieho tlačidla** alebo **externého 3,5 mm nožného pedála**.
