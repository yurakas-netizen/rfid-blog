---
title: "Zebra FX7500 fast UHF RFID-läsare (2/4-portars, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompakt 2-portars och 4-portars fast RAIN UHF RFID-läsare med -82 dBm monostatisk känslighet, PoE/PoE+-matning, Plenum-klassning och inbyggd Linux-arkitektur."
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
priceUnit: "/ st"
commentsMode: "all"
math: true
highlights:
  - "2 eller 4 monostatiska RP-TNC-antennportar (50 Ω) med -82 dBm mottagningskänslighet och upp till 1 200+ taggar/s (FM0)"
  - "Upp till +31,5 dBm ledande RF-uteffekt (via PoE+ 802.3at eller 12–48 VDC) och +30,0 dBm via vanlig PoE (802.3af)"
  - "TI AM3505 (600 MHz) ARM-processor med 256 MB DRAM / 512 MB Flash med inbyggd Linux"
  - "2 optiskt isolerade ingångar och 3 optiskt isolerade utgångar via industriell kopplingsplint"
  - "Plenum Area Rated kompakt chassi (IP53) med integrerat nyckelhålsfäste och 75×75 mm VESA-montering"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Butiksportal"
  - "Plenum-klassad"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledande TX-effekt (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Ledande TX-effekt (802.3af PoE)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal mottagningskänslighet"
    value: "-82 (monostatisk)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal läshastighet"
    value: "1 200+ (FM0-läge)"
    unit: "taggar/s"
  - group: "RF-egenskaper"
    label: "Luftgränssnittsprotokoll"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF-egenskaper"
    label: "Antennportar"
    value: "2 eller 4 × RP-TNC hona (50 Ω)"
  - group: "Beräkning & Mjukvara"
    label: "Processor & Minne"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Beräkning & Mjukvara"
    label: "Operativsystem & API:er"
    value: "Inbyggd Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Beräkning & Mjukvara"
    label: "Nätverkssäkerhet"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Strömförsörjning & Anslutning"
    label: "Nätverk & USB-gränssnitt"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Strömförsörjning & Anslutning"
    label: "Strömförsörjningsalternativ"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (område 12–48 VDC)"
  - group: "Strömförsörjning & Anslutning"
    label: "Optoisolerad GPIO"
    value: "2 × IN · 3 × UT (Kopplingsplint)"
  - group: "Fysiskt & Miljö"
    label: "Kapslingsklass & Klassificering"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Fysiskt & Miljö"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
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
## Teknisk översikt och systemroll

**Zebra FX7500** är en kompakt, lågprofilerad RAIN UHF RFID-läsare utvecklad för inomhuslager, butiksportar, sjukhusförråd och takmonterade installationer. Certifierad enligt **UL 2043 Plenum Area**-standarden kan den monteras direkt i ventilationsutrymmen och ovanför undertak utan extra brandklassade kapslingar.

Tillgänglig i **2-portars (`FX7500-2`)** och **4-portars (`FX7500-4`)** monostatiska varianter kör den samma **600 MHz TI AM3505** Linux-arkitektur som industriella FX9600—med stöd för taggdeduplicering på läsaren, **Zebra IoT Connector** (MQTT/HTTP) och **LLRP** till ett lägre fotavtryck och pris per läspunkt.

## RF-effektskalning och lagstadgad länkbudget

FX7500 begränsar sin ledande sändningseffekt till **+31,5 dBm** (jämfört med +33,0 dBm på FX9600) och skalar maxtaket utifrån ansluten strömkälla:

* **PoE+ (IEEE 802.3at) eller extern DC (12–48 VDC):** Levererar hela **+10,0 dBm till +31,5 dBm** över alla portar.
* **Vanlig PoE (IEEE 802.3af):** Begränsar maximal ledande RF-uteffekt till **+30,0 dBm** (1 W).

Vid kalibrering av portaler enligt ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$) måste man räkna in kabelns dämpning $L_{\text{cable}}$ och den cirkulära antennens förstärkning $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Med en kort 2 m LMR-195-kabel ($L_{\text{cable}} \approx 0.75\text{ dB}$ vid 866 MHz) och en $8.5\text{ dBiC}$ cirkulärpolariserad panelantenn ($\approx 5.5\text{ dBi}$ effektiv linjär förstärkning) uppnår inställningen $P_{\text{TX}} = +30.0\text{ dBm}$ maximal laglig ERP på vanlig **802.3af PoE** utan behov av switchuppgradering till PoE+.

## Matris för ström, nätverk och optoisolerad GPIO

Alla anslutningar är samlade längs en sida för vägg-, VESA- ($75 \times 75\text{ mm}$) eller takmontering:

| Gränssnitt | Kontakttyp | Elektrisk / Protokollspecifikation | Integrationsroll |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Värddata (LLRP / MQTT / REST) och primär PoE-matning |
| **Extra DC-matning** | Kopplingsplint / Uttag | +24 VDC nominellt (12 … 48 VDC) | Extern matning där PoE-switchar saknas |
| **GPI (2 ingångar)** | Kopplingsplint | Optiskt isolerade ingångar | Rörelsesensorer vid dörrar, optiska ljusbommar |
| **GPO (3 utgångar)** | Kopplingsplint | Optiskt isolerade utgångar | EAS-/dörr-LED-indikatorer, akustiska summerlarm |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Godkända Wi-Fi/Bluetooth USB-donglar eller lokal driftsättning |

*Anmärkning om tätning:* Till skillnad från FX9600 utelämnar FX7500 DB9 RS-232-serieporten och minskar GPIO till 2 ingångar / 3 utgångar för att behålla sitt kompakta format på $195.6 \times 149.9\text{ mm}$.

## Edge-mjukvara och flottstyrning

1. **Zebra IoT Connector:** Inbyggd agent som formaterar filtrerade taggläsningar till JSON-nyttolaster och strömmar dem över **MQTT** eller **HTTP/HTTPS POST** direkt till molnplattformar eller lokala brokrar.
2. **LLRP & Zebra RFID3 SDK:** Standardstöd för EPCglobal LLRP tillsammans med C-, .NET- och Java-SDK:er för egna inventeringsappar.
3. **123RFID Desktop:** Windows-verktyg för effektprofilering av antennportar, test av läshastighet och firmware-uppdateringar.

## Vanliga frågor (FAQ)

### När ska jag välja Zebra FX7500 framför FX9600?

Välj **FX7500** för butiker, kontor, vårdskåp och takmonterade portaler där kompakt format, lägre kostnad, **UL 2043 Plenum**-klassning och vanlig **802.3af PoE**-drift (+30,0 dBm) prioriteras. Välj **FX9600** för tunga lastkajportar som kräver 8 antennportar, högre mottagningskänslighet (-86 dBm mot -82 dBm), +33,0 dBm effekt eller RS-232 PLC-integration.

### Kan FX7500 köras med full effekt på en vanlig 802.3af PoE-switch?

På vanlig **802.3af PoE** levererar FX7500 upp till **+30,0 dBm** (1 W)—vilket redan räcker för att nå det lagliga taket på 2 W ERP i ETSI-regioner tillsammans med vanliga 8,5 dBiC-antenner och korta koaxialkablar. För **+31,5 dBm** krävs **802.3at PoE+** eller en extern DC-matning.

### Har FX7500 inbyggt Wi-Fi eller RS-232?

Nej. Ur lådan sker nätverksanslutning via 10/100BaseT Ethernet och det finns ingen DB9-serieport. Trådlös anslutning (Wi-Fi och Bluetooth) kan läggas till via godkända USB-donglar i USB Type-A Host-porten.
