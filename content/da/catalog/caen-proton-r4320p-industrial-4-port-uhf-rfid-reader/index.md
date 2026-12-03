---
title: "CAEN Proton industriel 4-portet UHF RFID-læser (model R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Robust 4-portet stationær RAIN UHF RFID-læser i et IP65-aluminiumskabinet med +31.5 dBm ledet TX-effekt (ETSI), -84 dBm følsomhed, PoE- eller 9–36 VDC industriel strømforsyning, RS-232 og indlejret Debian Linux."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 monostatiske RP-TNC-antenneporte (50 Ω), der leverer op til +31.5 dBm (1.4 W) ledet TX-effekt i ETSI-bånd"
  - "Robust kabinet af støbt aluminium med IP65-kapsling til støvede lagre, vaskezoner og barske industrigulve"
  - "Bredbånds industriel DC-strømforsyning (9–36 VDC) sammen med IEEE 802.3af PoE til integration med gaffeltrucks eller PLC-skabe"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor, der kører indlejret Debian Linux med intern scripting og Java-understøttelse"
  - "8 optoisolerede GPIO-linjer (4 IN / 4 OUT) plus RS-232 seriel port til direkte PLC- og automationslinjestyring"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industriel portal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-egenskaber"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kanaler) / 902–928 (50 kanaler)"
    unit: "MHz"
  - group: "RF-egenskaber"
    label: "Ledet TX-udgangseffekt"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "Maks. modtagerfølsomhed"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "Luftgrænsefladeprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaber"
    label: "Antenneporte"
    value: "4 × RP-TNC Female (50 Ω)"
  - group: "Beregning og software"
    label: "Processor og hukommelse"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Beregning og software"
    label: "Operativsystem og brugerdefinerede apps"
    value: "Indlejret Debian Linux · Indbygget scripting-motor · Java-understøttelse"
  - group: "Beregning og software"
    label: "Værtsintegrationsprotokoller"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Webgrænseflade"
  - group: "Strøm og grænseflader"
    label: "Netværks- og seriele grænseflader"
    value: "10/100/1000Base-T Ethernet · Seriel RS-232 · USB 2.0 Host"
  - group: "Strøm og grænseflader"
    label: "Strømforsyningsmuligheder"
    value: "IEEE 802.3af PoE (maks. 12.95 W) eller 9 … 36 VDC (maks. 12 W)"
  - group: "Strøm og grænseflader"
    label: "Optoisolerede GPIO"
    value: "4 × optoisolerede indgange · 4 × optoisolerede udgange (maks. 500 mA)"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Kapslingsklasse"
    value: "IP65 (støvtæt og vandstrålebestandigt aluminiumskabinet)"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Mål og vægt"
    value: "256 × 146 × 48 · 1.50"
    unit: "kg"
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
## Teknisk oversigt og systemrolle

**CAEN Proton (model R4320P)** er den flagskibs robuste 4-portede RAIN UHF RFID-læser i CAEN RFIDs stationære portefølje, designet specifikt til barske industrigulve, udendørs lasteplatforme, transportbåndstunneller og læsestationer monteret på køretøjer eller gaffeltrucks. Mens den deler den samme beviste **ARM9 @ 400 MHz** Debian Linux-computekkerne som Quattro (R4321P), indkapsler Proton elektronikken i et tungt **IP65-klassificeret** aluminiumskabinet, der kan modstå støvstorme, vandvask og driftstemperaturer ned til **-20 °C**.

Ud over miljøforsegling udvider Proton grænsefladerne til industriel automation – den fordobler antallet af optoisolerede I/O til **4 indgange / 4 udgange**, tilføjer en indbygget **RS-232** seriel port til integration med ældre PLC'er og accepterer en bred **9 til 36 VDC** strømskinne sammen med standard **IEEE 802.3af PoE**.

## RF-linkbudget og portalkalibrering

Med op til **+31.5 dBm (1.4 W)** ledet udgangseffekt i ETSI-regioner (+30.0 dBm FCC) og **-84 dBm** modtagerfølsomhed med Gen2 Dense Reader Mode (DRM)-filtrering understøtter Proton lange koaksialkabeltræk på tværs af brede dokportaler:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Bred dokportal-opsætning:** Under ETSI EN 302 208 (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) gør brugen af et 6 m LMR-240-koaksialkabel ($L_{\text{cable}} \approx 1.45\text{ dB}$ ved 866 MHz) parret med en $8.5\text{ dBiC}$ cirkulært polariseret panelantenne ($\approx 5.5\text{ dBi}$ effektiv lineær forstærkning) det muligt at indstille $P_{\text{TX}} = +31.0\text{ dBm}$ for at opnå maksimal lovlig ERP på begge sider af en standard 3.5 m lasteplatformsdør.
* **4-portet antennemultipleksering:** Alle fire RP-TNC Female-porte kan planlægges uafhængigt i firmwaren med brugerdefinerede dvæletider, RF-effektniveauer og Gen2-sessionsprofiler (S0–S3) for at forhindre krydszone-stray-læsninger.

## Industriel strøm, seriel og optoisoleret GPIO-matrix

Designet til at forbinde direkte til fabriksgulvssensorer, trafiklys og programmerbare logiske controllere uden eksterne I/O-udvidelsesmoduler:

| Grænseflade | Specifikation | Rolle i industriel integration |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit netværks-backhaul og enkeltkabel PoE-strøm |
| **Bredbånds DC-indgang** | 9 … 36 VDC (maks. 12 W) | Direkte tilslutning til 12 V / 24 V gaffeltruck-batterier eller PLC-strømskinner |
| **GPI (4 indgange)** | Optoisolerede digitale indgange | Dobbeltstråle retningsfotoceller, induktive gulvsløjfer, dokkontakter |
| **GPO (4 udgange)** | Optoisolerede solid-state-relæer (maks. 500 mA) | Go/No-Go tårnlys, pneumatiske afvisningsporte, lydhorn |
| **RS-232 seriel** | Industriel seriel grænseflade | Direkte ASCII/Easy2Read-kommunikation med ældre PLC'er og vejeplatforme |
| **USB 2.0 Host** | USB Type-A host-port | Godkendte Wi-Fi/cellulære dongler, stregkodescannere eller lokal USB-logning |

## Edge-compute og software-økosystem

1. **Indlejret Debian Linux og indbygget scripting:** Kører et fuldt Linux OS på 256 MB Flash / 128 MB RAM med en integreret scripting-motor og Java-runtime – hvilket gør det muligt for integratorer at udføre tag-filtrering, retningslogik og HTTP/TCP-videresendelse direkte på læseren under netværksafbrydelser.
2. **CAEN Easy2Read-protokol og SDK'er:** Unificeret API på tværs af C, C#, Java og Python, hvilket sikrer 100% kodekompatibilitet på tværs af CAENs Quattro, Lepton4, Hex og Proton hardware-familier.
3. **Web-konfigurator og LLRP:** Browserbaseret opsætning til RF-profiler, antenne-timing og GPIO-triggere sammen med standard EPCglobal LLRP-understøttelse til tredjeparts WMS-middleware.

## Ofte stillede spørgsmål (FAQ)

### Hvad er de vigtigste forskelle mellem CAEN Proton (R4320P) og Quattro (R4321P)?
Mens begge deler den samme RF-ydeevne (+31.5 dBm ledet effekt, -84 dBm følsomhed) og ARM9 Debian Linux-processor, opgraderer **Proton (R4320P)** miljøbeskyttelsen fra IP30 til **IP65**, udvider den nedre driftstemperatur fra -10 °C til **-20 °C**, fordobler GPIO fra 2-in/2-out til **4-in/4-out**, tilføjer en **RS-232**-port og understøtter bredbånds **9–36 VDC** strøm i stedet for fast 5 VDC.

### Kan CAEN Proton monteres direkte på en gaffeltruck eller AGV?
Ja. Dens **9–36 VDC** bredbånds strømindgang tilsluttes direkte til 12 V eller 24 V køretøjets elektriske systemer uden eksterne DC-DC step-down-konvertere, mens **IP65** aluminiumskabinettet beskytter mod vibrationer, støv og udendørs vejrpåvirkning.

### Understøtter Proton fuld +31.5 dBm udgangseffekt, når den forsynes via standard PoE?
Ja. Ligesom Quattro og Lepton4 opnår Proton sin fulde **+31.5 dBm (1.4 W)** ledede udgangseffekt ved hjælp af standard **IEEE 802.3af PoE** (maks. 12.95 W) uden at kræve en 802.3at PoE+-switch.
