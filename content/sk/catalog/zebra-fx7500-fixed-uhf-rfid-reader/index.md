---
title: "Stacionárna čítačka RFID UHF Zebra FX7500 (2/4portová, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompaktná 2portová a 4portová stacionárna čítačka RAIN UHF RFID s monostatickou citlivosťou -82 dBm, napájaním PoE/PoE+, certifikáciou Plenum a vstavanou architektúrou Linux."
translationKey: "zebra-fx7500-fixed-uhf-rfid-reader"
date: 2026-11-30T18:08:00Z
weight: 25
catalogType: "reader"
sku: "FX7500-42325A50-WR"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/Image01_1.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ ks"
commentsMode: "all"
math: true
highlights:
  - "2 alebo 4 monostatické anténne porty RP-TNC (50 Ω) s citlivosťou príjmu -82 dBm a rýchlosťou až 1 200+ tagov/s (FM0)"
  - "Vedený RF výkon až +31,5 dBm (cez PoE+ 802.3at alebo 12–48 VDC) a +30,0 dBm cez štandardné PoE (802.3af)"
  - "ARM procesor TI AM3505 (600 MHz) s 256 MB DRAM / 512 MB Flash bežiaci na vstavanom Linuxe"
  - "2 opticky izolované vstupy a 3 opticky izolované výstupy na priemyselnej svorkovnici"
  - "Kompaktné šasi s certifikáciou Plenum (IP53), kľúčovými otvormi a montážou VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Maloobchodný portál"
  - "Plenum Rated"
specs:
  - group: "RF parametre"
    label: "Frekvenčné pásmo (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF parametre"
    label: "Vedený výkon TX (PoE+ / DC)"
    value: "+10,0 … +31,5"
    unit: "dBm"
  - group: "RF parametre"
    label: "Vedený výkon TX (802.3af PoE)"
    value: "+10,0 … +30,0"
    unit: "dBm"
  - group: "RF parametre"
    label: "Max. citlivosť prijímača"
    value: "-82 (monostatická)"
    unit: "dBm"
  - group: "RF parametre"
    label: "Špičková rýchlosť čítania tagov"
    value: "1 200+ (režim FM0)"
    unit: "tagov/s"
  - group: "RF parametre"
    label: "Protokoly rádiového rozhrania"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF parametre"
    label: "Anténne porty"
    value: "2 alebo 4 × RP-TNC Female (50 Ω)"
  - group: "Výpočty a softvér"
    label: "Procesor a pamäť"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Výpočty a softvér"
    label: "Operačný systém a API"
    value: "Vstavaný Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Výpočty a softvér"
    label: "Zabezpečenie siete"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Napájanie a konektivita"
    label: "Sieťové a USB rozhrania"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Napájanie a konektivita"
    label: "Možnosti napájania"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (rozsah 12–48 VDC)"
  - group: "Napájanie a konektivita"
    label: "Opticky izolované GPIO"
    value: "2 × IN · 3 × OUT (svorkovnica)"
  - group: "Fyzické a environmentálne parametre"
    label: "Krytie a certifikácia"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Fyzické a environmentálne parametre"
    label: "Prevádzková teplota"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fyzické a environmentálne parametre"
    label: "Rozmery a hmotnosť"
    value: "195,6 × 149,9 × 43,2 · 0,86 kg"
    unit: "mm"
documents:
  - title: "Zebra FX7500 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fx7500-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Technický prehľad a rola v systéme

**Zebra FX7500** je kompaktná nízkoprofilová čítačka RAIN UHF RFID navrhnutá pre interiérové zázemie predajní, vstupy v maloobchode, zdravotnícke sklady materiálu a stropné inštalácie. Vďaka certifikácii **UL 2043 Plenum Area** ju možno inštalovať priamo do vzduchotechnických priestorov a nad zavesené podhľady bez prídavných protipožiarnych skríň.

Je dostupná v **2portovej (`FX7500-2`)** a **4portovej (`FX7500-4`)** monostatickej konfigurácii a využíva rovnakú linuxovú výpočtovú architektúru **600 MHz TI AM3505** ako priemyselný model FX9600 — podporuje deduplikáciu tagov priamo v čítačke, **Zebra IoT Connector** (MQTT/HTTP) a **LLRP**, pričom znižuje zástavbové rozmery aj cenu na čítací bod.

## Škálovanie RF výkonu a regulačný rozpočet spoja

FX7500 obmedzuje svoj vedený vysielací výkon na **+31,5 dBm** (oproti +33,0 dBm pri FX9600) a prispôsobuje maximálny strop podľa pripojeného napájania:

* **PoE+ (IEEE 802.3at) alebo externé DC (12–48 VDC):** Poskytuje plný rozsah výstupného výkonu **+10,0 dBm až +31,5 dBm** na všetkých portoch.
* **Štandardné PoE (IEEE 802.3af):** Obmedzuje maximálny vedený RF výkon na **+30,0 dBm** (1 W).

Pri kalibrácii portálov podľa ETSI EN 302 208 (max. 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) zohľadnite vložný útlm koaxiálneho kábla $L_{\text{cable}}$ a zisk kruhovej antény $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Pri použití krátkeho 2 m prepojovacieho kábla LMR-195 ($L_{\text{cable}} \approx 0{,}75\text{ dB}$ na 866 MHz) s kruhovo polarizovanou panelovou anténou $8{,}5\text{ dBiC}$ (efektívny lineárny zisk $\approx 5{,}5\text{ dBi}$) dosahuje nastavenie $P_{\text{TX}} = +30{,}0\text{ dBm}$ maximálne povolené ERP na štandardnom **802.3af PoE** bez nutnosti upgradu prepínača na PoE+.

## Matica napájania, siete a opticky izolovaného GPIO

Všetky pripojenia sú sústredené na jednej hrane na jednoduchú montáž na stenu, VESA ($75 \times 75\text{ mm}$) alebo nad podhľad:

| Rozhranie | Typ konektora | Elektrická / protokolová špecifikácia | Rola pri integrácii |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Hostiteľské dáta (LLRP / MQTT / REST) a hlavné PoE napájanie |
| **Pomocné DC napájanie** | Svorkovnica / Jack | +24 VDC nominálne (12 … 48 VDC) | Externé napájanie tam, kde chýbajú PoE prepínače |
| **GPI (2 vstupy)** | Svorkovnica | Opticky izolované vstupy | Pohybové senzory dverí, spúšťače svetelných závor |
| **GPO (3 výstupy)** | Svorkovnica | Opticky izolované výstupy | LED indikátory EAS/dverí, akustické bzučiaky |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Schválené Wi-Fi/Bluetooth USB adaptéry alebo lokálna konfigurácia |

*Poznámka k vyhotoveniu:* Na rozdiel od modelu FX9600 vynecháva FX7500 sériový port DB9 RS-232 a obmedzuje počet GPIO na 2 vstupy / 3 výstupy na zachovanie kompaktných rozmerov $195{,}6 \times 149{,}9\text{ mm}$.

## Edge softvér a správa flotily

1. **Zebra IoT Connector:** Vstavaný agent formátujúci filtrované čítania tagov do správ JSON a odosielajúci ich cez **MQTT** alebo **HTTP/HTTPS POST** priamo do cloudových platforiem či lokálnych brokerov.
2. **LLRP a Zebra RFID3 SDK:** Štandardná podpora EPCglobal LLRP spolu so SDK pre C, .NET a Java pre vlastné inventarizačné aplikácie.
3. **123RFID Desktop:** Konfiguračný nástroj pre Windows určený na profilovanie výkonu anténnych portov, testovanie rýchlosti čítania tagov a aktualizácie firmvéru.

## Často kladené otázky (FAQ)

### Kedy zvoliť čítačku Zebra FX7500 namiesto modelu FX9600?

Zvoľte **FX7500** pre vnútorné maloobchodné predajne, kancelárie, zdravotnícke sklady a stropné brány, kde sú prioritou kompaktné rozmery, nižšia cena, certifikácia **UL 2043 Plenum** a prevádzka na štandardnom **802.3af PoE** (+30,0 dBm). Model **FX9600** vyberte pre náročné skladové nakládacie brány vyžadujúce 8 anténnych portov, vyššiu citlivosť prijímača (-86 dBm oproti -82 dBm), výstup +33,0 dBm alebo sériovú integráciu PLC cez RS-232.

### Dokáže FX7500 pracovať na plný výkon so štandardným prepínačom 802.3af PoE?

Na štandardnom **802.3af PoE** poskytuje FX7500 až **+30,0 dBm** (1 W) — čo už v kombinácii s bežnými 8,5 dBiC anténami a krátkym koaxiálnym vedením plne stačí na dosiahnutie zákonného stropu 2 W ERP v regiónoch ETSI. Na dosiahnutie **+31,5 dBm** je potrebné **802.3at PoE+** alebo externý DC zdroj.

### Má FX7500 vstavané Wi-Fi alebo RS-232?

Nie. V základnom vyhotovení tvorí sieťovú konektivitu rozhranie 10/100BaseT Ethernet a sériový port DB9 chýba. Bezdrôtovú konektivitu (Wi-Fi a Bluetooth) možno doplniť pomocou podporovaných USB adaptérov pripojených k portu USB Type-A Host.
