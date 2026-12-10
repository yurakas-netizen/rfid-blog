---
title: "CAEN Proton industriell 4-portars UHF RFID-läsare (modell R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Robust 4-portars fast RAIN UHF RFID-läsare i IP65-aluminiumkapsling med +31,5 dBm ledande TX-effekt (ETSI), -84 dBm känslighet, PoE eller 9–36 VDC industrimatning, RS-232 och inbyggd Debian Linux."
translationKey: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
date: 2026-12-03T00:37:00Z
weight: 16
catalogType: "reader"
sku: "WR4320PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ st"
commentsMode: "all"
math: true
highlights:
  - "4 monostatiska RP-TNC-antennportar (50 Ω) med upp till +31,5 dBm (1,4 W) ledande TX-effekt i ETSI-banden"
  - "Robust gjuten aluminiumkapsling tätad till IP65 för dammiga lager, spolzooner och krävande industrigolv"
  - "Brett industriellt DC-område (9–36 VDC) utöver IEEE 802.3af PoE för truck- eller PLC-skåpsintegration"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz)-processor med inbyggd Debian Linux, intern skriptmotor och Java-stöd"
  - "8 optoisolerade GPIO-linjer (4 IN / 4 UT) samt RS-232-serieport för direkt styrning av PLC och automationslinjer"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industriportal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledande TX-uteffekt"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal mottagningskänslighet"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Luftgränssnittsprotokoll"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaper"
    label: "Antennportar"
    value: "4 × RP-TNC hona (50 Ω)"
  - group: "Beräkning & Mjukvara"
    label: "Processor & Minne"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Beräkning & Mjukvara"
    label: "Operativsystem & Egna appar"
    value: "Inbyggd Debian Linux · Inbyggd skriptmotor · Java-stöd"
  - group: "Beräkning & Mjukvara"
    label: "Värdintegrationsprotokoll"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Webbgränssnitt"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Nätverk & Seriell kommunikation"
    value: "10/100/1000Base-T Ethernet · RS-232 seriell · USB 2.0 Host"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Strömförsörjningsalternativ"
    value: "IEEE 802.3af PoE (12,95 W max) eller 9 … 36 VDC (12 W max)"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Optoisolerad GPIO"
    value: "4 × optoisolerad IN · 4 × optoisolerad UT (500 mA max)"
  - group: "Fysiskt & Miljö"
    label: "Kapslingsklass"
    value: "IP65 (dammtät & spolsäker aluminiumkapsling)"
  - group: "Fysiskt & Miljö"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
    value: "256 × 146 × 48 · 1,50 kg"
    unit: "mm"
documents:
  - title: "CAEN Proton (R4320P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Teknisk översikt och systemroll

**CAEN Proton (modell R4320P)** är den robusta flaggskeppsläsaren med 4 portar i CAEN RFID:s fasta sortiment, speciellt konstruerad för krävande industrigolv, öppna lastkajer, transportbandstunnlar och fordons-/truckmonterade lässtationer. Samtidigt som den delar den beprövade Debian Linux-kärnan **ARM9 @ 400 MHz** med Quattro (R4321P), kapslar Proton in elektroniken i ett kraftigt **IP65-klassat** aluminiumhölje som tål damm, spolning och driftstemperaturer ned till **-20 °C**.

Utöver miljöskyddet utökar Proton de industriella automationsgränssnitten—den dubblerar antalet optoisolerade I/O till **4 ingångar / 4 utgångar**, lägger till en inbyggd **RS-232**-serieport för äldre PLC-integration och tar emot ett brett **9 till 36 VDC**-matningsområde utöver vanlig **IEEE 802.3af PoE**.

## RF-länkbudget och portalkalibrering

Med upp till **+31,5 dBm (1,4 W)** ledande uteffekt i ETSI-regioner (+30,0 dBm FCC) och **-84 dBm** mottagningskänslighet med Gen2 Dense Reader Mode (DRM)-filtrering stöder Proton långa koaxialkablar över breda lastportaler:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Bred lastportalsinstallation:** Enligt ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$) möjliggör en 6 m LMR-240 koaxialkabel ($L_{\text{cable}} \approx 1.45\text{ dB}$ vid 866 MHz) tillsammans med en $8.5\text{ dBiC}$ cirkulärpolariserad panelantenn ($\approx 5.5\text{ dBi}$ effektiv linjär förstärkning) inställningen $P_{\text{TX}} = +31.0\text{ dBm}$ för att uppnå maximal laglig ERP på båda sidor av en standard 3,5 m lastport.
* **4-portars antennmultiplexing:** Alla fyra RP-TNC-portarna kan schemaläggas oberoende i firmware med anpassade lästider, RF-effektnivåer och Gen2-sessionsprofiler (S0–S3) för att förhindra överläsning mellan zoner.

## Matris för industrimatning, seriell port och optoisolerad GPIO

Utformad för direktanslutning till fabrikssensorer, signalljus och PLC-enheter utan externa I/O-moduler:

| Gränssnitt | Specifikation | Industriell integrationsroll |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit nätverksanslutning och enkelkabelmatning via PoE |
| **Brett DC-ingångsområde** | 9 … 36 VDC (12 W max) | Direktanslutning till 12 V / 24 V truckbatterier eller PLC-skenor |
| **GPI (4 ingångar)** | Optiskt isolerade digitala ingångar | Dubbla riktningsfotoceller, induktiva golvslingor, portbrytare |
| **GPO (4 utgångar)** | Optoisolerade halvledarreläer (500 mA max) | Go/No-Go signaltorn, pneumatiska avledare, ljudsignaler |
| **RS-232 seriell** | Industriellt seriellt gränssnitt | Direkt ASCII/Easy2Read-kommunikation med äldre PLC:er och vågar |
| **USB 2.0 Host** | USB Type-A värdport | Godkända Wi-Fi/mobildonglar, streckkodsläsare eller lokal USB-loggning |

## Edge-beräkning och mjukvaruekosystem

1. **Inbyggd Debian Linux & lokalt skriptstöd:** Kör fullständigt Linux OS på 256 MB Flash / 128 MB RAM med integrerad skriptmotor och Java-runtime—så att integratörer kan köra taggfiltrering, riktningslogik och HTTP/TCP-vidarebefordran direkt på läsaren vid nätverksavbrott.
2. **CAEN Easy2Read-protokoll & SDK:er:** Enhetligt API för C, C#, Java och Python, vilket säkerställer 100 % kodkompatibilitet mellan CAEN:s Quattro, Lepton4, Hex och Proton.
3. **Webbkonfigurator & LLRP:** Webbläsarbaserad konfiguration av RF-profiler, antenntider och GPIO-utlösare tillsammans med standard EPCglobal LLRP för WMS-mellanvara från tredje part.

## Vanliga frågor (FAQ)

### Vilka är de främsta skillnaderna mellan CAEN Proton (R4320P) och Quattro (R4321P)?

Även om båda delar samma RF-prestanda (+31,5 dBm ledande, -84 dBm känslighet) och ARM9 Debian Linux-processor, uppgraderar **Proton (R4320P)** kapslingsskyddet från IP30 till **IP65**, utökar den nedre driftstemperaturen från -10 °C till **-20 °C**, dubblerar GPIO från 2-in/2-ut till **4-in/4-ut**, lägger till en **RS-232**-port och stöder brett **9–36 VDC**-område istället för fast 5 VDC.

### Kan CAEN Proton monteras direkt på en gaffeltruck eller AGV?

Ja. Dess breda **9–36 VDC**-matning ansluts direkt till 12 V- eller 24 V-fordonssystem utan externa DC-DC-omvandlare, medan **IP65**-aluminiumhöljet skyddar mot vibrationer, damm och utomhusväder.

### Stöder Proton full +31,5 dBm uteffekt vid matning via vanlig PoE?

Ja. Liksom Quattro och Lepton4 uppnår Proton full **+31,5 dBm (1,4 W)** ledande uteffekt med vanlig **IEEE 802.3af PoE** (12,95 W max), utan krav på en 802.3at PoE+-switch.
