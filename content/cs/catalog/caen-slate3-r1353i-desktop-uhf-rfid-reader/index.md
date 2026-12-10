---
title: "Stolní čtečka RFID UHF CAEN Slate3 (Model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Tenká stolní čtečka RAIN UHF RFID napájená přes USB-C s integrovanou anténou s kruhovou polarizací, RF jádrem Impinj E310 (Lepton3), nativní emulací klávesnice HID, fyzickým/externím spouštěcím vstupem a dosahem až 1 m."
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
  - "Založeno na UHF modulu CAEN Lepton3 (čip Impinj E310) s integrovanou anténou s kruhovou polarizací"
  - "Nastavitelný výstupní RF výkon od -5 do +20 dBm (ETSI ERP) / -3 do +22 dBm (FCC EIRP) pro kontrolované zóny do 1 m"
  - "Jednokabelové napájení ze sběrnice USB 2.0 Type-C a komunikace (5 VDC, bez nutnosti externího adaptéru)"
  - "Dva pracovní profily: bezovladačová emulace klávesnice USB HID a sériový/API protokol CAEN Easy2Read"
  - "Vestavěné spouštěcí tlačítko, 3,5 mm jack pro externí spínač/pedál, dvoutónový bzučák, stavové LED a haptická vibrace"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Stolní čtečka"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF parametry"
    label: "Frekvenční pásmo (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "RF parametry"
    label: "Vyzářený výstupní výkon RF"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF parametry"
    label: "Architektura RF jádra"
    value: "Modul CAEN Lepton3 (RAIN RFID čip Impinj E310)"
  - group: "RF parametry"
    label: "Nominální dosah čtení"
    value: "až 1,0 (dle tagu a výkonu)"
    unit: "m"
  - group: "RF parametry"
    label: "Integrovaná anténa"
    value: "Interní patch anténa s kruhovou polarizací"
  - group: "RF parametry"
    label: "Protokoly rádiového rozhraní"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Výpočty a software"
    label: "Pracovní profily"
    value: "Emulace klávesnice USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Výpočty a software"
    label: "Konfigurace a SDK"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDK"
  - group: "Napájení a rozhraní"
    label: "Hostitelské a napájecí rozhraní"
    value: "USB 2.0 Type-C Device (napájení ze sběrnice 5 VDC, max. 3,5 W)"
  - group: "Napájení a rozhraní"
    label: "Spouštění a odezva operátorovi"
    value: "Vestavěné tlačítko · 3,5mm jack externí spouště · LED · Bzučák · Vibrace"
  - group: "Mechanika a prostředí"
    label: "Stupeň krytí"
    value: "IP30 (nízkoprofilová stolní podložka ABS/polykarbonát)"
  - group: "Mechanika a prostředí"
    label: "Provozní teplota"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mechanika a prostředí"
    label: "Rozměry a hmotnost"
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
## Technický přehled a role v systému

**CAEN Slate3 (Model R1353I)** je mimořádně tenká (**17 mm** výška) stolní čtečka RAIN UHF RFID navržená pro maloobchodní pokladny POS, kódovací pracoviště, knihovní výpůjční pulty a nemocniční příjem/výdej materiálu. Postavena na UHF modulu CAEN **Lepton3** (**čip Impinj E310**) s integrovanou anténou s kruhovou polarizací zajišťuje rychlé čtení jednotlivých položek i menších dávek až do **1,0 m** přes jediný kabel **USB 2.0 Type-C** bez externího napájecího adaptéru.

Protože nestíněné stolní UHF čtečky často zachytávají okolní stojany s oděvy nebo sousední balicí stoly, kombinuje Slate3 hluboký útlum výkonu (až na **-5 dBm ERP**) s **vestavěným dotykovým spouštěcím tlačítkem** a **3,5mm vstupem jack** pro nožní pedál nebo optický snímač — čímž zajistí vyzařování RF výhradně při cíleném přiložení položky na podložku.

## Tvarování zóny RF a útlum výkonu

Na rozdíl od stacionárních bran laděných na maximální daleký dosah je Slate3 kalibrována pro kontrolované zóny blízkého pole a krátkého dosahu na pracovním stole:

* **Široká dynamika útlumu:** Vyzářený výkon je programovatelný po 1 dB krocích od **-5 dBm do +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) nebo **-3 dBm do +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), což dovoluje zúžit čtecí bublinu na pár centimetrů pro zápis jediné etikety nebo ji roztáhnout na ~1,0 m pro košíky s více položkami.
* **Kruhová polarizace:** Interní patch anténa odstraňuje hluchá místa podle orientace tagu, když jsou označené oděvy, dokumenty nebo krabice položeny naplocho i nastojato.

## Matice hardwarových rozhraní, spouštění a odezvy

Komunikace s hostitelem, napájení a externí spouštěcí signály jsou čistě svedeny do tenkého stolního šasi:

| Rozhraní / Funkce | Elektrická / protokolová specifikace | Role na pracovišti a pokladně |
| :--- | :--- | :--- |
| **Port USB Type-C** | USB 2.0 Device · napájení 5 VDC ze sběrnice (max. 3,5 W) | Jednokabelové napájení a data (klávesnice HID nebo Virtual COM) |
| **Vestavěná spoušť** | Hmatové tlačítko na horní ploše | Ruční spouštění čtení / kódování u pokladny POS |
| **Externí jack spouště** | Pomocný vstup TRS 3,5 mm | Připojení průmyslových nožních pedálů nebo optických snímačů |
| **Multimodální odezva** | Stavové LED + dvoutónový bzučák + vibrační motor | Zřetelná zvuková, optická i hmatová odezva v hlučných provozech |

## Pracovní profily a softwarová integrace

1. **Bezovladačová emulace klávesnice USB HID:** Ihned po vybalení se Slate3 hlásí jako standardní USB klávesnice pod Windows, Linuxem, macOS a Androidem — zapisuje formátované řetězce EPC, TID nebo User paměti přímo do aktivního pole ERP, WMS nebo prohlížeče s nastavitelnými prefixy/sufixy a potlačením duplicit.
2. **Protokol CAEN Easy2Read a SDK:** Přepnutí do profilu Virtual COM zpřístupňuje plné binární API **Easy2Read** (nativní knihovny pro C, C#, Java a Python) pro vysokorychlostní komisionování tagů, zápis EPC, zamykání hesly Access/Kill a filtrování podle RSSI.
3. **R1353I Configuration Tool & Easy Controller:** Nástroje pro Windows k testování čtení/zápisu, ladění útlumu RF, nastavení chování spouště a aktualizaci firmwaru přes USB-C.

## Často kladené dotazy (FAQ)

### Jak se CAEN Slate3 (R1353I) liší od CAEN Hex (R1290I)?

**Slate3 (R1353I)** je jednoúčelová **stolní podložka USB-C** s jádrem Impinj E310, bezovladačovou emulací klávesnice HID, vstupy pro tlačítkovou/pedálovou spoušť a haptickou vibrací. **Hex (R1290I)** je víceúčelová nástěnná/stolní čtečka přidávající **Ethernet s PoE**, **externí anténní port RP-TNC**, **4 optoizolované linky GPIO** a **OLED displej**.

### Umí Slate3 zapisovat a zamykat data EPC, nebo je jen pro čtení?

Zatímco výchozí profil **USB HID** je pouze pro čtení formou vkládání znaků klávesnice, přepnutí do sériového režimu **Easy2Read** zpřístupní plné čtení, zápis, zamykání heslem i příkaz kill napříč paměťovými bankami EPC, TID a User.

### Jak zabránit tomu, aby Slate3 četla okolní označené zboží na sousedních regálech?

Můžete zkombinovat dva vestavěné prvky: snížit vyzářený výkon RF směrem k **-5 dBm ERP** v konfiguračním nástroji (zúžení zóny na povrch podložky) a nastavit vysílání RF pouze při stisknutí **vestavěného tlačítka** nebo **externího 3,5mm nožního pedálu**.
