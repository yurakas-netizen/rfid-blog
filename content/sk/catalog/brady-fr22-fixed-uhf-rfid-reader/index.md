---
title: "Stacionárna čítačka RFID UHF Brady FR22 (4portová, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulárna priemyselná 4portová stacionárna čítačka RAIN UHF RFID s vedeným výkonom TX +30/+33 dBm, citlivosťou príjmu až -84 dBm, rýchlosťou čítania 1 000 tagov/s, IEEE 802.3af/at PoE+, Linux Docker runtime a voliteľnou integrovanou anténou s riadeným lúčom."
translationKey: "brady-fr22-fixed-uhf-rfid-reader"
date: 2026-12-03T06:49:00Z
weight: 19
catalogType: "reader"
sku: "B-FR22-EU-4P"
manufacturer: "Brady Corporation"
availability: "order"
image: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ks"
commentsMode: "all"
math: true
highlights:
  - "4 externé anténne porty SMA (50 Ω) s voliteľnou integrovanou softvérovo riaditeľnou fázovou anténou (verzia FR22+1)"
  - "Vedený výkon TX až +30 dBm (ETSI 865–868 MHz) a +33 dBm (FCC 902–928 MHz) v krokoch po 1 dB so špičkovou rýchlosťou čítania 1 000 tagov/s"
  - "Vstavaný edge počítač s Linuxom podporujúci Docker kontajnery, MQTT, REST API, LLRP a Nordic ID NUR API"
  - "Flexibilné priemyselné napájanie: IEEE 802.3af PoE, IEEE 802.3at PoE+ alebo širokorozsahový zdroj 12–24 VDC"
  - "Modulárna rozširujúca zbernica pre nasúvacie priemyselné moduly 4G LTE / GPS alebo RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF parametre"
    label: "Frekvenčné pásmo (ETSI / FCC)"
    value: "865,6–867,6 / 902–928"
    unit: "MHz"
  - group: "RF parametre"
    label: "Vedený výstupný výkon TX"
    value: "0 … +30,0 (ETSI) / 0 … +33,0 (FCC) · krok 1 dB"
    unit: "dBm"
  - group: "RF parametre"
    label: "Max. citlivosť prijímača"
    value: "-84"
    unit: "dBm"
  - group: "RF parametre"
    label: "Špičková rýchlosť čítania tagov"
    value: "až 1 000"
    unit: "tagov/s"
  - group: "RF parametre"
    label: "Protokoly rádiového rozhrania"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF parametre"
    label: "Anténne porty a integrovaná verzia"
    value: "4 × SMA Female (50 Ω) + voliteľná integrovaná anténa (4+1)"
  - group: "Výpočty a edge softvér"
    label: "Operačný systém a kontajnery"
    value: "Vstavaný Linux · Docker Container Runtime · Web Management UI"
  - group: "Výpočty a edge softvér"
    label: "Protokoly integrácie s hostiteľom"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Napájanie a rozhrania"
    label: "Sieťová a lokálna konektivita"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Napájanie a rozhrania"
    label: "Možnosti napájania"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Napájanie a rozhrania"
    label: "Opticky izolované GPIO"
    value: "4 × opticky izolovaný IN (max. 24 VDC) · 4 × opticky izolovaný OUT (max. 24 VDC / 50 mA)"
  - group: "Napájanie a rozhrania"
    label: "Modulárna rozširujúca zbernica"
    value: "Nasúvacie bočné moduly pre 4G LTE / GPS alebo zbernicu RS-232 / CAN"
  - group: "Fyzické a environmentálne parametre"
    label: "Stupeň krytia"
    value: "IP20 (základné hliníkové/PC šasi)"
  - group: "Fyzické a environmentálne parametre"
    label: "Prevádzková teplota"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fyzické a environmentálne parametre"
    label: "Rozmery a hmotnosť"
    value: "180 × 125 × 29 · 430 g"
    unit: "mm"
documents:
  - title: "Nordic-ID-FR22-datasheet-1v5"
    docType: "datasheet"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Nordic-ID-FR22-datasheet-1v5.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "BRADY_FR22_RFID_Fixed_Reader_User_Guide"
    docType: "manual"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/BRADY_FR22_RFID_Fixed_Reader_User_Guide.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
  - kind: "case"
    translationKey: "rfid-logistics-implementation-guide"
---
## Technický prehľad a rola v systéme

**Brady FR22** (vyvinutá na priemyselnej platforme Nordic ID NUR2) je kompaktná modulárna stacionárna čítačka RAIN UHF RFID navrhnutá pre inteligentné výrobné linky, automatizované skladové portály, zázemie maloobchodných predajní a špecializované priemyselné kiosky. Pri rozmeroch iba **180 × 125 × 29 mm** a hmotnosti **430 g** spája RF engine Gen2v2 s rýchlosťou **1 000 tagov/s** a otvorený **vstavaný Linux** schopný spúšťať vlastné **Docker** kontajnery priamo na okraji siete.

Je dostupná ako štandardná **4portová (`FR22`)** konfigurácia aj vo variante **4+1 (`FR22+1`)** s integrovanou softvérovo riaditeľnou fázovou anténou. Čítačka navyše ponúka proprietárnu bočnú rozširujúcu zbernicu na pripojenie modulov **4G LTE / GPS** alebo **RS-232 / CAN** bez potreby externých brán.

## Rozpočet RF spoja a architektúra konektorov SMA

Na rozdiel od väčšiny severoamerických stacionárnych čítačiek využívajúcich konektory RP-TNC používa Brady FR22 **4 × SMA Female (50 Ω)** koaxiálne porty — pri pripájaní bežných panelových antén tretích strán sú preto potrebné prepojovacie káble SMA-na-RP-TNC alebo SMA-na-N. Podľa normy ETSI EN 302 208 (max. 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) nakalibrujte vedený výkon TX $P_{\text{TX}}$ vzhľadom na útlm napájača $L_{\text{cable}}$ a zisk kruhovej antény $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Ladenie portálu v pásme ETSI:** S 3 m prepojovacím káblom LMR-240 ($L_{\text{cable}} \approx 0{,}72\text{ dB}$ na 866 MHz) a kruhovo polarizovanou anténou $8{,}5\text{ dBiC}$ (efektívny lineárny zisk $\approx 5{,}5\text{ dBi}$) dosahuje maximálny výkon ETSI modelu FR22 **+30,0 dBm (1 W)** hodnotu $\approx 34{,}8\text{ dBm EIRP}$ — teda tesne po zákonný limit 2 W ERP pri napájaní cez štandardné **IEEE 802.3af PoE**.
* **Variant s integrovanou anténou FR22+1:** Kombinuje štyri externé porty SMA so vstavanou softvérovo riaditeľnou viacprvkovou anténou, čo umožňuje pokrytie prechodu jedným zariadením zo stropu spolu s bočnými zónovými anténami.

## Matice napájania, siete, GPIO a modulárneho rozšírenia

FR22 spája káblový Ethernet, natívne bezdrôtové rádiá, priemyselné opticky izolované I/O a nasúvacie hardvérové moduly do jedného nízkoprofilového šasi:

| Rozhranie / subsystém | Technická špecifikácia | Úloha pri priemyselnej integrácii |
| :--- | :--- | :--- |
| **Ethernet a PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Dáta a napájanie po jednom kábli (s rozširujúcimi modulmi sa odporúča PoE+) |
| **Pomocné DC napájanie** | Priemyselný svorkovnicový vstup 12 … 24 VDC | Priame pripojenie k rozvádzačom PLC 12 V / 24 V alebo napájaniu AGV/vysokozdvižných vozíkov |
| **Natívne bezdrôtové siete** | Vstavané Wi-Fi (802.11a/b/g/n) a Bluetooth 4.2 | Bezdrôtové nasadenie v miestach bez dostupného ethernetu |
| **Opticky izolované GPIO** | 4 × digitálny IN (max. 24 VDC) · 4 × digitálny OUT (max. 24 VDC / 50 mA) | Optické závory, indukčné slučky, LED majáky, blokovania PLC |
| **Bočná rozširujúca zbernica** | Nasúvacie modulárne hardvérové rozhranie | Pridáva voliteľný mobilný modul **4G LTE + GNSS** alebo sériové porty **RS-232 / CAN** |

*Environmentálna poznámka:* Základná jednotka FR22 má krytie **IP20** určené pre interiérové stropy, zázemie predajní alebo elektrické skrine NEMA/IP65.

## Edge výpočty a softvérový ekosystém

1. **Docker Container Runtime:** Integrátori môžu nasadzovať vlastné mikroslužby v jazykoch Python, Node.js, C++ alebo Go priamo do izolovaných kontajnerov Docker v čítačke — pre lokálne filtrovanie EPC, určovanie smeru a zápis do databáz ERP/WMS.
2. **Natívne IoT a priemyselné protokoly:** Vstavané webové rozhranie podporuje publikovanie cez **MQTT**, webhooky **HTTP/REST**, **EPCglobal LLRP** a **Nordic ID NUR API** bez externého middleware.
3. **Správa flotily:** Kompatibilná s cloudovou správou zariadení **Brady / Nordic ID RADEA** pre vzdialenú telemetriu stavu, rotáciu certifikátov a OTA aktualizácie firmvéru.

## Často kladené otázky (FAQ)

### Aké anténne káble sú potrebné pre Brady FR22?

Brady FR22 používa RF konektory **SMA Female** namiesto RP-TNC. Pri pripájaní bežných komerčných UHF RFID panelových antén (ktoré zvyčajne majú konektory RP-TNC Female alebo N-Type Female) vyberte koaxiálne zostavy s konektorom **SMA Male** na strane čítačky.

### Kedy je potrebné IEEE 802.3at (PoE+) namiesto štandardného 802.3af PoE?

Základná čítačka FR22 pracuje na plný RF výkon pri štandardnom **IEEE 802.3af PoE**. Ak však pripojíte energeticky náročnejšie bočné rozširujúce moduly (napr. **mobilný modem 4G LTE**) alebo z čítačky napájate externé snímače, je na zachovanie výkonovej rezervy potrebné **IEEE 802.3at PoE+** alebo externý zdroj 12–24 VDC.

### Ako sa Brady FR22 líši od Impinj R700?

Obe čítačky používajú vstavaný Linux s prevádzkou vlastných aplikácií, MQTT/REST API a LLRP. **Impinj R700** ponúka lepšiu citlivosť prijímača **-92/-93 dBm**, podporu Impinj Gen2X, gigabitový Ethernet a krytie IP50 pre vysokorýchlostné nakládacie tunely. **Brady FR22** vyniká modulárnou flexibilitou — ponúka natívne **Docker** kontajnery, vstavané **Wi-Fi/Bluetooth**, nasúvacie moduly **4G LTE / CAN** a konektory **SMA** v kompaktnejšom vyhotovení.
