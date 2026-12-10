---
title: "CAEN Proton industriell 4-ports UHF RFID-leser (modell R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Robust 4-ports fast RAIN UHF RFID-leser i IP65 aluminiumskabinett med +31,5 dBm ledende TX-effekt (ETSI), -84 dBm følsomhet, PoE eller 9–36 VDC industristrøm, RS-232 og innebygd Debian Linux."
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
priceUnit: "/ stk."
commentsMode: "all"
math: true
highlights:
  - "4 monostatisk RP-TNC-antenneporter (50 Ω) som leverer opptil +31,5 dBm (1,4 W) ledende TX-effekt i ETSI-bånd"
  - "Robust støpt aluminiumschassis forseglet til IP65 for støvete lagre, spylesoner og tøffe industrigulv"
  - "Bredt industrielt DC-område (9–36 VDC) i tillegg til IEEE 802.3af PoE for truck- eller PLS-skapintegrasjon"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz)-prosessor med innebygd Debian Linux, intern skripting og Java-støtte"
  - "8 optisk isolerte GPIO-linjer (4 INN / 4 UT) pluss RS-232 serieport for direkte PLS- og linjestyring"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industriportal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledende TX-uteffekt"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal mottakerfølsomhet"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Luftgrensesnittsprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaper"
    label: "Antenneporter"
    value: "4 × RP-TNC hunn (50 Ω)"
  - group: "Beregning og programvare"
    label: "Prosessor og minne"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Beregning og programvare"
    label: "Operativsystem og egne apper"
    value: "Innebygd Debian Linux · Innebygd skriptmotor · Java-støtte"
  - group: "Beregning og programvare"
    label: "Vertsintegrasjonsprotokoller"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Nettgrensesnitt"
  - group: "Strøm og grensesnitt"
    label: "Nettverk og serielle grensesnitt"
    value: "10/100/1000Base-T Ethernet · RS-232 seriell · USB 2.0 Host"
  - group: "Strøm og grensesnitt"
    label: "Strømforsyningsalternativer"
    value: "IEEE 802.3af PoE (12,95 W maks) eller 9 … 36 VDC (12 W maks)"
  - group: "Strøm og grensesnitt"
    label: "Optoisolert GPIO"
    value: "4 × optoisolert INN · 4 × optoisolert UT (500 mA maks)"
  - group: "Fysisk og miljø"
    label: "Kapslingsgrad"
    value: "IP65 (støvtett og spylesikkert aluminiumshus)"
  - group: "Fysisk og miljø"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysisk og miljø"
    label: "Dimensjoner og vekt"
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
## Teknisk oversikt og systemrolle

**CAEN Proton (modell R4320P)** er den robuste 4-ports flaggskip-leseren i CAEN RFIDs faste portefølje, spesielt utviklet for krevende industrigulv, åpne lastekaier, transportbåndtunneler og kjøretøy-/truckmonterte lesestasjoner. Mens den deler den velprøvde **ARM9 @ 400 MHz** Debian Linux-kjernen fra Quattro (R4321P), omslutter Proton elektronikken i et kraftig **IP65-klassifisert** aluminiumshus som tåler støv, høytrykksspyling og driftstemperaturer ned til **-20 °C**.

Utover miljøtetningen utvider Proton grensesnittene for industriell automasjon—den dobler antall optisk isolerte I/O-er til **4 innganger / 4 utganger**, legger til en innebygd **RS-232** serieport for eldre PLS-integrasjon og godtar et bredt **9 til 36 VDC** spenningsområde i tillegg til standard **IEEE 802.3af PoE**.

## RF-linkbudsjett og portalkalibrering

Med opptil **+31,5 dBm (1,4 W)** ledende utgangseffekt i ETSI-regioner (+30,0 dBm FCC) og **-84 dBm** mottakerfølsomhet med Gen2 Dense Reader Mode (DRM)-filtrering støtter Proton lange koaksialkabler over brede lasteportaler:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Oppsett av bred lasteportal:** Under ETSI EN 302 208 (maks 2 W ERP $\approx 35.15\text{ dBm EIRP}$) gjør en 6 m LMR-240 koaksialkabel ($L_{\text{cable}} \approx 1.45\text{ dB}$ ved 866 MHz) kombinert med en $8.5\text{ dBiC}$ sirkulærpolarisert panelantenne ($\approx 5.5\text{ dBi}$ effektiv lineær forsterkning) at $P_{\text{TX}} = +31.0\text{ dBm}$ gir maksimal lovlig ERP på begge sider av en standard 3,5 m lasteport.
* **4-ports antennemultipleksing:** Alle fire RP-TNC hunnportene kan tidsstyres uavhengig i fastvare med egne lesetider, RF-effektnivåer og Gen2-øktprofiler (S0–S3) for å hindre krysslesing mellom soner.

## Matrise for industristrøm, seriell port og optoisolert GPIO

Utviklet for direkte tilkobling til fabrikksensorer, signallys og programmerbare logiske styringer uten eksterne I/O-utvidelsesmoduler:

| Grensesnitt | Spesifikasjon | Industriell integrasjonsrolle |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit nettverk og énkabel PoE-strøm |
| **Bredt DC-inngangsområde** | 9 … 36 VDC (12 W maks) | Direkte tilkobling til 12 V / 24 V truckbatterier eller PLS-skinner |
| **GPI (4 innganger)** | Optisk isolerte digitale innganger | Doble retningsfotoceller, induktive gulvsløyfer, portbrytere |
| **GPO (4 utganger)** | Optoisolerte halvlederreléer (500 mA maks) | Go/No-Go signaltårn, pneumatiske utskyvere, lydhorn |
| **RS-232 seriell** | Industrielt serielt grensesnitt | Direkte ASCII/Easy2Read-kommunikasjon med eldre PLS-er og vekter |
| **USB 2.0 Host** | USB Type-A vertsport | Godkjente Wi-Fi/mobildongler, strekkodeskannere eller lokal USB-logging |

## Edge-databehandling og programvareøkosystem

1. **Innebygd Debian Linux og lokal skripting:** Kjører fullt Linux OS på 256 MB Flash / 128 MB RAM med integrert skriptmotor og Java-kjøremiljø—slik at integratører kan utføre taggfiltrering, retningslogikk og HTTP/TCP-videresending direkte på leseren ved nettverksutfall.
2. **CAEN Easy2Read-protokoll og SDK-er:** Enhetlig API på tvers av C, C#, Java og Python, som sikrer 100 % kodekompatibilitet mellom CAENs Quattro, Lepton4, Hex og Proton.
3. **Nettkonfigurator og LLRP:** Nettleserbasert oppsett for RF-profiler, antennetider og GPIO-utløsere sammen med standard EPCglobal LLRP for tredjeparts WMS-mellomvare.

## Ofte stilte spørsmål (FAQ)

### Hva er hovedforskjellene mellom CAEN Proton (R4320P) og Quattro (R4321P)?

Selv om begge deler samme RF-ytelse (+31,5 dBm ledende, -84 dBm følsomhet) og ARM9 Debian Linux-prosessor, oppgraderer **Proton (R4320P)** miljøbeskyttelsen fra IP30 til **IP65**, utvider nedre driftstemperatur fra -10 °C til **-20 °C**, dobler GPIO fra 2-inn/2-ut til **4-inn/4-ut**, legger til en **RS-232**-port og støtter bredt **9–36 VDC**-område i stedet for fast 5 VDC.

### Kan CAEN Proton monteres direkte på en gaffeltruck eller AGV?

Ja. Den brede **9–36 VDC** strøminngangen kobles direkte til 12 V eller 24 V kjøretøyanlegg uten eksterne DC-DC-omformere, mens **IP65** aluminiumshuset beskytter mot vibrasjoner, støv og utendørsvær.

### Støtter Proton full +31,5 dBm utgangseffekt når den forsynes via standard PoE?

Ja. Som Quattro og Lepton4 oppnår Proton sin fulle **+31,5 dBm (1,4 W)** ledende utgangseffekt med standard **IEEE 802.3af PoE** (12,95 W maks), uten å kreve en 802.3at PoE+-svitsj.
