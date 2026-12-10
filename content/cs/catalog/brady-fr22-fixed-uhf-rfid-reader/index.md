---
title: "Stacionární čtečka RFID UHF Brady FR22 (4portová, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulární průmyslová 4portová stacionární čtečka RAIN UHF RFID s vedeným výkonem TX +30/+33 dBm, citlivostí až -84 dBm, rychlostí čtení 1 000 tagů/s, napájením PoE/PoE+ IEEE 802.3af/at, prostředím Linux Docker a volitelnou integrovanou anténou se směrováním svazku."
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
  - "4 externí anténní porty SMA (50 Ω) s možností integrované softwarově řiditelné antény (varianta FR22+1)"
  - "Vedený výkon TX až +30 dBm (ETSI 865–868 MHz) a +33 dBm (FCC 902–928 MHz) po 1 dB krocích při rychlosti až 1 000 tagů/s"
  - "Vestavěný edge počítač s Linuxem podporující kontejnery Docker, MQTT, REST API, LLRP a Nordic ID NUR API"
  - "Flexibilní průmyslové napájení: IEEE 802.3af PoE, IEEE 802.3at PoE+ nebo širokorozsahové 12–24 VDC"
  - "Modulární rozšiřující sběrnice podporující nacvakávací moduly 4G LTE / GPS nebo RS-232 / sběrnici CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF parametry"
    label: "Frekvenční pásmo (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF parametry"
    label: "Vedený výstupní výkon TX"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · krok 1 dB"
    unit: "dBm"
  - group: "RF parametry"
    label: "Max. citlivost přijímače"
    value: "-84"
    unit: "dBm"
  - group: "RF parametry"
    label: "Špičková rychlost čtení"
    value: "až 1 000"
    unit: "tagů/s"
  - group: "RF parametry"
    label: "Protokoly rádiového rozhraní"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF parametry"
    label: "Anténní porty a integrovaná možnost"
    value: "4 × SMA zásuvka (50 Ω) + volitelná integrovaná anténa (4+1)"
  - group: "Edge výpočty a software"
    label: "Operační systém a kontejnery"
    value: "Vestavěný Linux · Docker Container Runtime · Webové rozhraní"
  - group: "Edge výpočty a software"
    label: "Hostitelské integrační protokoly"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Napájení a rozhraní"
    label: "Síťová a lokální konektivita"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Napájení a rozhraní"
    label: "Možnosti napájení"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Napájení a rozhraní"
    label: "Opticky izolované GPIO"
    value: "4 × optoizolovaný vstup (max. 24 VDC) · 4 × optoizolovaný výstup (max. 24 VDC / 50 mA)"
  - group: "Napájení a rozhraní"
    label: "Modulární rozšiřující sběrnice"
    value: "Boční nacvakávací moduly 4G LTE / GPS nebo RS-232 / CAN bus"
  - group: "Mechanika a prostředí"
    label: "Stupeň krytí"
    value: "IP20 (hliníkové/polykarbonátové šasi)"
  - group: "Mechanika a prostředí"
    label: "Provozní teplota"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanika a prostředí"
    label: "Rozměry a hmotnost"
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
## Technický přehled a role v systému

**Brady FR22** (vyvinutý na průmyslové platformě Nordic ID NUR2) je kompaktní modulární stacionární čtečka RAIN UHF RFID určená pro chytré výrobní linky, automatizované skladové brány, zázemí maloobchodních prodejen a průmyslové kiosky na míru. Při rozměrech pouhých **180 × 125 × 29 mm** a hmotnosti **430 g** spojuje RF jádro Gen2v2 o rychlosti **1 000 tagů/s** s otevřeným **vestavěným Linux** počítačem schopným spouštět vlastní kontejnery **Docker** přímo na okraji sítě (edge).

Čtečka se dodává jak ve standardní **4portové (`FR22`)**, tak ve variantě **4+1 (`FR22+1`)** s integrovanou softwarově směrovatelnou fázovanou anténou a disponuje boční rozšiřující sběrnicí pro přímé nacvaknutí modulů **4G LTE / GPS** nebo **RS-232 / CAN** bez externích bran.

## Výkonová bilance RF a konektory SMA

Na rozdíl od většiny severoamerických stacionárních čteček se standardem RP-TNC používá Brady FR22 **4 koaxiální porty SMA zásuvka (50 Ω)** — vyžadující propojovací kabely SMA–RP-TNC nebo SMA–N při připojení běžných panelových antén. V režimu ETSI EN 302 208 (limit 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) je nutné nastavit vedený výkon $P_{\text{TX}}$ podle útlumu kabelu $L_{\text{cable}}$ a zisku kruhové antény $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Nastavení brány v ETSI:** S 3 m kabelu LMR-240 ($L_{\text{cable}} \approx 0{,}72\text{ dB}$ při 866 MHz) a panelovou anténou s kruhovou polarizací $8{,}5\text{ dBiC}$ (efektivní lineární zisk $\approx 5{,}5\text{ dBi}$) dosáhne maximální ETSI výstup FR22 **+30,0 dBm (1 W)** hodnoty $\approx 34{,}8\text{ dBm EIRP}$ — plně využívající zákonný limit 2 W ERP při standardním **IEEE 802.3af PoE**.
* **Integrovaná anténa FR22+1:** Kombinuje čtyři externí porty SMA se zabudovanou víceprvkovou anténou řízenou softwarem pro stropní pokrytí průchodu společně s bočními zónovými anténami.

## Matice napájení, sítě, GPIO a modulárních rozšíření

FR22 soustřeďuje kabelový Ethernet, vestavěné bezdrátové technologie, optoizolované průmyslové I/O i nacvakávací hardwarová rozšíření do plochého šasi:

| Rozhraní / Podsystém | Technická specifikace | Průmyslová integrační role |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Přenos dat a napájení jedním kabelem (PoE+ doporučeno s rozšiřujícími moduly) |
| **Pomocné DC napájení** | Průmyslová svorkovnice 12 … 24 VDC | Přímé napojení do rozvaděčů PLC 12 V / 24 V nebo na napájení AGV/vozíků |
| **Vestavěné bezdrátové sítě** | Integrované Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Nasazení bez ethernetové kabeláže tam, kde chybí LAN přípojky |
| **Optoizolované GPIO** | 4 × digitální vstup (max. 24 VDC) · 4 × výstup (max. 24 VDC / 50 mA) | Optické závory, indukční smyčky, světelné sloupy LED, blokace PLC |
| **Boční rozšiřující sběrnice** | Nacvakávací modulární rozhraní | Přidává volitelné **4G LTE + GNSS** připojení nebo porty **RS-232 / CAN** |

*Poznámka k prostředí:* Základní varianta FR22 má krytí **IP20**, vhodné pro vnitřní podhledy, zázemí prodejen nebo elektrické rozvaděče NEMA/IP65.

## Ekosystem edge výpočtů a softwaru

1. **Docker Container Runtime:** Integrátoři mohou nasazovat vlastní mikroslužby v jazycích Python, Node.js, C++ nebo Go přímo do izolovaných kontejnerů Docker na čtečce — pro místní filtrování EPC, vyhodnocení směru pohybu a přímý zápis do ERP/WMS.
2. **Nativní IoT a průmyslové protokoly:** Vestavěné webové rozhraní podporuje publikování přes **MQTT**, webhooky **HTTP/REST**, **EPCglobal LLRP** a **Nordic ID NUR API** bez externího middleware.
3. **Správa flotily:** Kompatibilní s cloudovou platformou **Brady / Nordic ID RADEA** pro vzdálenou telemetrii stavu, rotaci certifikátů a aktualizace firmwaru OTA.

## Často kladené dotazy (FAQ)

### Jaký typ anténních kabelů je pro Brady FR22 potřeba?

Brady FR22 používá RF konektory **SMA zásuvka (Female)** namísto RP-TNC. Při připojování běžných komerčních panelových UHF RFID antén (obvykle zakončených RP-TNC nebo N-Type zásuvkou) použijte koaxiální kabely s konektorem **SMA zástrčka (Male)** na straně čtečky.

### Kdy je nutné napájení IEEE 802.3at (PoE+) místo standardního 802.3af PoE?

Samotná čtečka FR22 pracuje na plný RF výkon i se standardním **IEEE 802.3af PoE**. Pokud však připojíte energeticky náročnější boční moduly (např. **celulární modem 4G LTE**) nebo napájíte ze čtečky externí snímače, je vyžadováno **IEEE 802.3at PoE+** (případně externí zdroj 12–24 VDC).

### Jak si Brady FR22 stojí ve srovnání s Impinj R700?

Obě čtečky běží na vestavěném Linuxu s vlastním aplikačním prostředím, MQTT/REST a LLRP. **Impinj R700** nabízí vyšší citlivost přijímače (**-92/-93 dBm**), podporu Impinj Gen2X, Gigabit Ethernet a krytí IP50 pro rychlé dokovací tunely. **Brady FR22** vyniká modularitou — nativními kontejnery **Docker**, vestavěným **Wi-Fi/Bluetooth**, přídavnými moduly **4G LTE / CAN** a konektory **SMA** v menším těle.
