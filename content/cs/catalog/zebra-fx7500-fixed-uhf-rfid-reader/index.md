---
title: "Stacionární čtečka RFID UHF Zebra FX7500 (2/4portová, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompaktní 2portová a 4portová stacionární čtečka RAIN UHF RFID s monostatickou citlivostí -82 dBm, napájením PoE/PoE+, certifikací Plenum a vestavěnou architekturou Linux."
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
  - "2 nebo 4 monostatické anténní porty RP-TNC (50 Ω) s citlivostí příjmu -82 dBm a rychlostí až 1 200+ tagů/s (FM0)"
  - "Vedený RF výkon až +31,5 dBm (přes PoE+ 802.3at nebo 12–48 VDC) a +30,0 dBm přes standardní PoE (802.3af)"
  - "ARM procesor TI AM3505 (600 MHz) s 256 MB DRAM / 512 MB Flash běžící na vestavěném Linuxu"
  - "2 opticky izolované vstupy a 3 opticky izolované výstupy na průmyslové svorkovnici"
  - "Kompaktní šasi s certifikací Plenum (IP53), klíčovými otvory a montáží VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Maloobchodní portál"
  - "Plenum Rated"
specs:
  - group: "RF parametry"
    label: "Frekvenční pásmo (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF parametry"
    label: "Vedený výkon TX (PoE+ / DC)"
    value: "+10,0 … +31,5"
    unit: "dBm"
  - group: "RF parametry"
    label: "Vedený výkon TX (802.3af PoE)"
    value: "+10,0 … +30,0"
    unit: "dBm"
  - group: "RF parametry"
    label: "Max. citlivost přijímače"
    value: "-82 (monostatická)"
    unit: "dBm"
  - group: "RF parametry"
    label: "Špičková rychlost čtení tagů"
    value: "1 200+ (režim FM0)"
    unit: "tagů/s"
  - group: "RF parametry"
    label: "Protokoly rádiového rozhraní"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF parametry"
    label: "Anténní porty"
    value: "2 nebo 4 × RP-TNC Female (50 Ω)"
  - group: "Výpočty a software"
    label: "Procesor a paměť"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Výpočty a software"
    label: "Operační systém a API"
    value: "Vestavěný Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Výpočty a software"
    label: "Zabezpečení sítě"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Napájení a konektivita"
    label: "Síťové a USB rozhraní"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Napájení a konektivita"
    label: "Možnosti napájení"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (rozsah 12–48 VDC)"
  - group: "Napájení a konektivita"
    label: "Opticky izolované GPIO"
    value: "2 × IN · 3 × OUT (svorkovnice)"
  - group: "Fyzické a ekologické parametry"
    label: "Krytí a certifikace"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Fyzické a ekologické parametry"
    label: "Provozní teplota"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fyzické a ekologické parametry"
    label: "Rozměry a hmotnost"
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
## Technický přehled a role v systému

**Zebra FX7500** je kompaktní nízkoprofilová čtečka RAIN UHF RFID navržená pro interiérové zázemí prodejen, vstupy v maloobchodu, zdravotnické sklady materiálu a stropní instalace. Díky certifikaci **UL 2043 Plenum Area** ji lze instalovat přímo do vzduchotechnických prostor a nad zavěšené podhledy bez přídavných protipožárních skříní.

Je dostupná ve **2portové (`FX7500-2`)** a **4portové (`FX7500-4`)** monostatické konfiguraci a využívá stejnou linuxovou výpočetní architekturu **600 MHz TI AM3505** jako průmyslový model FX9600 — podporuje deduplikaci tagů přímo ve čtečce, **Zebra IoT Connector** (MQTT/HTTP) a **LLRP**, přičemž snižuje zástavbové rozměry i cenu na čtecí bod.

## Škálování RF výkonu a regulační rozpočet spoje

FX7500 omezuje svůj vedený vysílací výkon na **+31,5 dBm** (oproti +33,0 dBm u FX9600) a přizpůsobuje maximální strop podle připojeného napájení:

* **PoE+ (IEEE 802.3at) nebo externí DC (12–48 VDC):** Poskytuje plný rozsah výstupního výkonu **+10,0 dBm až +31,5 dBm** na všech portech.
* **Standardní PoE (IEEE 802.3af):** Omezuje maximální vedený RF výkon na **+30,0 dBm** (1 W).

Při kalibraci portálů podle ETSI EN 302 208 (max. 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) zohledněte vložný útlum koaxiálního kabelu $L_{\text{cable}}$ a zisk kruhové antény $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Při použití krátkého 2m propojovacího kabelu LMR-195 ($L_{\text{cable}} \approx 0{,}75\text{ dB}$ na 866 MHz) s kruhově polarizovanou panelovou anténou $8{,}5\text{ dBiC}$ (efektivní lineární zisk $\approx 5{,}5\text{ dBi}$) dosahuje nastavení $P_{\text{TX}} = +30{,}0\text{ dBm}$ maximálního povoleného ERP na standardním **802.3af PoE** bez nutnosti upgradu přepínače na PoE+.

## Matice napájení, sítě a opticky izolovaného GPIO

Všechna připojení jsou soustředěna na jedné hraně pro snadnou montáž na stěnu, VESA ($75 \times 75\text{ mm}$) nebo nad podhled:

| Rozhraní | Typ konektoru | Elektrická / protokolová specifikace | Role při integraci |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Hostitelská data (LLRP / MQTT / REST) a hlavní PoE napájení |
| **Pomocné DC napájení** | Svorkovnice / Jack | +24 VDC nominálně (12 … 48 VDC) | Externí napájení tam, kde chybí PoE přepínače |
| **GPI (2 vstupy)** | Svorkovnice | Opticky izolované vstupy | Pohybové senzory dveří, spouštěče světelných závor |
| **GPO (3 výstupy)** | Svorkovnice | Opticky izolované výstupy | LED indikátory EAS/dveří, akustické bzučáky |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Schválené Wi-Fi/Bluetooth USB adaptéry nebo lokální konfigurace |

*Poznámka k provedení:* Na rozdíl od modelu FX9600 vynechává FX7500 sériový port DB9 RS-232 a omezuje počet GPIO na 2 vstupy / 3 výstupy pro zachování kompaktních rozměrů $195{,}6 \times 149{,}9\text{ mm}$.

## Edge software a správa flotily

1. **Zebra IoT Connector:** Vestavěný agent formátující filtrovaná čtení tagů do JSON zpráv a odesílající je přes **MQTT** nebo **HTTP/HTTPS POST** přímo do cloudových platforem či lokálních brokerů.
2. **LLRP a Zebra RFID3 SDK:** Standardní podpora EPCglobal LLRP spolu s SDK pro C, .NET a Java pro vlastní inventarizační aplikace.
3. **123RFID Desktop:** Konfigurační nástroj pro Windows určený k profilování výkonu anténních portů, testování rychlosti čtení tagů a aktualizacím firmwaru.

## Často kladené dotazy (FAQ)

### Kdy zvolit čtečku Zebra FX7500 místo modelu FX9600?

Zvolte **FX7500** pro vnitřní maloobchodní prodejny, kanceláře, zdravotnické sklady a stropní brány, kde jsou prioritou kompaktní rozměry, nižší cena, certifikace **UL 2043 Plenum** a provoz na standardním **802.3af PoE** (+30,0 dBm). Model **FX9600** vyberte pro náročné skladové nakládací brány vyžadující 8 anténních portů, vyšší citlivost přijímače (-86 dBm oproti -82 dBm), výstup +33,0 dBm nebo sériovou integraci PLC přes RS-232.

### Dokáže FX7500 pracovat na plný výkon se standardním přepínačem 802.3af PoE?

Na standardním **802.3af PoE** poskytuje FX7500 až **+30,0 dBm** (1 W) — což již v kombinaci s běžnými 8,5 dBiC anténami a krátkým koaxiálním vedením plně stačí k dosažení zákonného stropu 2 W ERP v regionech ETSI. Pro dosažení **+31,5 dBm** je nutné **802.3at PoE+** nebo externí DC zdroj.

### Má FX7500 vestavěné Wi-Fi nebo RS-232?

Ne. V základním provedení je síťová konektivita tvořena rozhraním 10/100BaseT Ethernet a sériový port DB9 chybí. Bezdrátovou konektivitu (Wi-Fi a Bluetooth) lze doplnit pomocí podporovaných USB adaptérů připojených k portu USB Type-A Host.
