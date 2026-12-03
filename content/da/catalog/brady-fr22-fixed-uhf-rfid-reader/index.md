---
title: "Brady FR22 stationær UHF RFID-læser (4 porte, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulær industriel 4-portet stationær RAIN UHF RFID-læser med +30/+33 dBm ledet TX-effekt, op til -84 dBm modtagerfølsomhed, 1.000 tags/s læsehastighed, IEEE 802.3af/at PoE+, Linux Docker-runtime og valgfri integreret strålestyringsantenne."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 eksterne SMA-antenneporte (50 Ω) med valgfri integreret softwarestyret faseantenne (model FR22+1)"
  - "Ledet TX-effekt op til +30 dBm (ETSI 865–868 MHz) og +33 dBm (FCC 902–928 MHz) i 1 dB-trin med 1.000 tags/s maksimal læsehastighed"
  - "Indlejret edge-computer baseret på Linux med support til Docker-containere, MQTT, REST API'er, LLRP og Nordic ID NUR API"
  - "Fleksibel industriel strømforsyning: IEEE 802.3af PoE, IEEE 802.3at PoE+ eller bredbånds 12–24 VDC-forsyning"
  - "Modulær udvidelsesbus til tilslutning af snap-on 4G LTE / GPS-moduler eller industrielle RS-232 / CAN-grænseflader"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-egenskaber"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-egenskaber"
    label: "Ledet TX-udgangseffekt"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1 dB-trin"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "Maks. modtagerfølsomhed"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaber"
    label: "Maksimal læsehastighed for tags"
    value: "op til 1.000"
    unit: "tags/s"
  - group: "RF-egenskaber"
    label: "Luftgrænsefladeprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaber"
    label: "Antenneporte og integreret option"
    value: "4 × SMA Female (50 Ω) + valgfri integreret antenne (4+1)"
  - group: "Beregning og edge-software"
    label: "Operativsystem og containere"
    value: "Indlejret Linux · Docker-container-runtime · Webstyringsgrænseflade"
  - group: "Beregning og edge-software"
    label: "Værtsintegrationsprotokoller"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Strøm og grænseflader"
    label: "Netværk og lokal tilslutning"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Strøm og grænseflader"
    label: "Strømforsyningsmuligheder"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Strøm og grænseflader"
    label: "Optoisolerede GPIO"
    value: "4 × optoisolerede indgange (maks. 24 VDC) · 4 × optoisolerede udgange (maks. 24 VDC / 50 mA)"
  - group: "Strøm og grænseflader"
    label: "Modulær udvidelsesbus"
    value: "Snap-on sidemoduler til 4G LTE / GPS eller serielle porte RS-232 / CAN"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Kapslingsklasse"
    value: "IP20 (basis aluminium/PC-kabinet)"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Mål og vægt"
    value: "180 × 125 × 29 · 430"
    unit: "g"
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
## Teknisk oversigt og systemrolle

**Brady FR22** (udviklet på den industrielle platform Nordic ID NUR2) er en kompakt, modulær stationær RAIN UHF RFID-læser, der er designet til smarte produktionslinjer, automatiserede lagerportaler, detailhandelens baglokaler og specialiserede industrielle kiosker. Med mål på kun **180 × 125 × 29 mm** og en vægt på **430 g** kombinerer den en Gen2v2 RF-motor med **1.000 tags/s** med en åben **indlejret Linux-computer**, der er i stand til at køre brugerdefinerede **Docker**-containere direkte på netværkskanten.

Tilgængelig i både en standard **4-portet (`FR22`)** konfiguration og en **4+1 (`FR22+1`)** variant med en integreret softwarestyret faseantenne, har læseren også en proprietær sideudvidelsesbus til tilslutning af **4G LTE / GPS**- eller **RS-232 / CAN**-moduler uden brug af eksterne gateways.

## RF-linkbudget og SMA-stikarkitektur

I modsætning til de fleste nordamerikanske stationære læsere, der standardiserer på RP-TNC-stik, bruger Brady FR22 **4 koaksiale SMA Female-porte (50 Ω)**, hvilket kræver brug af SMA-til-RP-TNC- eller SMA-til-N-adapterkabler, når der tilsluttes standard tredjeparts panelantenner. Under ETSI EN 302 208 (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) skal du kalibrere den ledte TX-effekt $P_{\text{TX}}$ i forhold til føderdæmpning $L_{\text{cable}}$ og cirkulær antenneforstærkning $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-portaljustering:** Ved brug af et 3 m LMR-240-jumperkabel ($L_{\text{cable}} \approx 0.72\text{ dB}$ ved 866 MHz) og en $8.5\text{ dBiC}$ cirkulært polariseret antenne ($\approx 5.5\text{ dBi}$ effektiv lineær forstærkning) leverer FR22's maksimale ETSI-udgangseffekt på **+30.0 dBm (1 W)** $\approx 34.8\text{ dBm EIRP}$, hvilket når helt op til den lovlige 2 W ERP-grænse ved standard **IEEE 802.3af PoE**-strømforsyning.
* **FR22+1 integreret antenneoption:** Kombinerer fire eksterne SMA-porte med en indbygget softwarestyret fler-elements antenne, hvilket gør det muligt at dække en døråbning ovenfra med en enkelt enhed sammen med side-monterede zoneantenner.

## Strøm-, netværks-, GPIO- og modulær udvidelsesmatrix

FR22 samler kablet Ethernet, indbyggede trådløse radiomoduler, industrielle optoisolerede I/O'er og snap-on hardwareudvidelse i et enkelt lavprofil-kabinet:

| Grænseflade / Undersystem | Teknisk specifikation | Rolle i industriel integration |
| :--- | :--- | :--- |
| **Ethernet og PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Enkeltkabel værts-backhaul og strøm (PoE+ anbefales med udvidelsesmoduler) |
| **Hjælpestrøm DC** | 12 … 24 VDC industriel klemmeindgang | Direkte tilslutning til 12 V / 24 V PLC-styringsskabe eller AGV/gaffeltruck-skinner |
| **Indbygget trådløs** | Indbygget Wi-Fi (802.11a/b/g/n) og Bluetooth 4.2 | Kabel-fri implementering, hvor Ethernet-drop er utilgængelige |
| **Optoisolerede GPIO** | 4 × digitale indgange (maks. 24 VDC) · 4 × digitale udgange (maks. 24 VDC / 50 mA) | Fotoelektriske stråletriggere, induktive gulvsløjfer, LED-tårnlys, PLC-interlocks |
| **Sideudvidelsesbus** | Snap-on modulær hardwaregrænseflade | Tilføjer valgfri **4G LTE + GNSS** cellulær backhaul eller serielle porte **RS-232 / CAN** |

*Miljømæssig bemærkning:* Basis-FR22 har en **IP20**-vurdering, der er beregnet til indendørs lofter, detailhandelens baglokaler eller NEMA/IP65-elektriske skabe.

## Edge-compute og software-økosystem

1. **Docker-container-runtime:** Integratorer kan implementere brugerdefinerede Python-, Node.js-, C++- eller Go-mikroservices direkte inde i isolerede Docker-containere på læseren og udføre lokal EPC-filtrering, retningsinferens og ERP/WMS-database-skrivninger.
2. **Native IoT- og industrielle protokoller:** Den indbyggede web-UI understøtter **MQTT**-broker-udgivelse, **HTTP/REST**-webhooks, **EPCglobal LLRP** og **Nordic ID NUR API** uden ekstern middleware.
3. **Flådestyring:** Kompatibel med **Brady / Nordic ID RADEA** cloud-enhedsstyring til fjernovervågning af helbred, certifikatrotation og over-the-air firmware-rulninger.

## Ofte stillede spørgsmål (FAQ)

### Hvilken type antennekabler kræves til Brady FR22?
Brady FR22 bruger **SMA Female** RF-stik i stedet for RP-TNC. Når du tilslutter standard kommercielle UHF RFID-panelantenner (som typisk afsluttes i RP-TNC Female- eller N-Type Female-stik), skal du angive koaksiale samlinger med et **SMA Male**-stik i læserenden.

### Hvornår kræves IEEE 802.3at (PoE+) i stedet for standard 802.3af PoE?
Basis-FR22-læseren kører med fuld RF-udgangseffekt på standard **IEEE 802.3af PoE**. Hvis du dog tilslutter strømkævne sideudvidelsesmoduler (såsom **4G LTE cellulært modem**) eller strømforsyner eksterne sensorer fra læseren, kræves **IEEE 802.3at PoE+** (eller en 12–24 VDC ekstern forsyning) for at opretholde strømreserven.

### Hvordan sammenligner Brady FR22 sig med Impinj R700?
Begge læsere kører indlejret Linux med hosting af brugerdefinerede applikationer, MQTT/REST API'er og LLRP. **Impinj R700** tilbyder overlegen **-92/-93 dBm** modtagerfølsomhed, Impinj Gen2X-support, Gigabit Ethernet og IP50-tætning til højhastigheds doktunneller. **Brady FR22** udmærker sig ved modulær fleksibilitet – det tilbyder native **Docker**-containere, indbygget **Wi-Fi/Bluetooth**, snap-on **4G LTE / CAN**-udvidelsesmoduler og **SMA**-stik i et mindre hardware-footprint.
