---
title: "Brady FR22 vaste UHF RFID-lezer (4-poorts, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulaire industriële 4-poorts RAIN UHF RFID vaste lezer met +30/+33 dBm geleid TX-vermogen, tot -84 dBm ontvangstgevoeligheid, 1.000 tags/s leessnelheid, IEEE 802.3af/at PoE+, Linux Docker-runtime en optionele geïntegreerde beam-steering antenne."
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
priceUnit: "/ stuk"
commentsMode: "all"
math: true
highlights:
  - "4 externe SMA-antennepoorten (50 Ω) met optionele geïntegreerde softwaregestuurde phased-array antenne (FR22+1 SKU)"
  - "Geleid TX-vermogen tot +30 dBm (ETSI 865–868 MHz) en +33 dBm (FCC 902–928 MHz) in stappen van 1 dB met 1.000 tags/s pieksnelheid"
  - "Embedded Linux-edgecomputer met ondersteuning voor Docker-containers, MQTT, REST API's, LLRP en Nordic ID NUR API"
  - "Flexibele industriële voeding: IEEE 802.3af PoE, IEEE 802.3at PoE+ of 12–24 VDC breedbandvoeding"
  - "Modulaire uitbreidingsbus voor inklikbare 4G LTE / GPS-modules of industriële RS-232 / CAN-interfacemodules"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-kenmerken"
    label: "Frequentieband (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-kenmerken"
    label: "Geleid TX-uitgangsvermogen"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · stap van 1 dB"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Max. ontvangstgevoeligheid"
    value: "-84"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Piek leessnelheid tags"
    value: "tot 1.000"
    unit: "tags/s"
  - group: "RF-kenmerken"
    label: "Luchtinterfaceprotocollen"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-kenmerken"
    label: "Antennepoorten en geïntegreerde optie"
    value: "4 × SMA Vrouwelijk (50 Ω) + Optionele geïntegreerde antenne (4+1)"
  - group: "Compute en edge-software"
    label: "Besturingssysteem en containers"
    value: "Embedded Linux · Docker-containerruntime · Webbeheerinterface"
  - group: "Compute en edge-software"
    label: "Host-integratieprotocollen"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Voeding en interfaces"
    label: "Netwerk en lokale connectiviteit"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Voeding en interfaces"
    label: "Voedingsopties"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Voeding en interfaces"
    label: "Opto-geïsoleerde GPIO"
    value: "4 × Opto-geïsoleerd IN (max. 24 VDC) · 4 × Opto-geïsoleerd OUT (max. 24 VDC / 50 mA)"
  - group: "Voeding en interfaces"
    label: "Modulaire uitbreidingsbus"
    value: "Inklikbare zijmodules voor 4G LTE / GPS of RS-232 / CAN-bus"
  - group: "Fysiek en omgeving"
    label: "Beschermingsgraad"
    value: "IP20 (basisbehuizing van aluminium/polycarbonaat)"
  - group: "Fysiek en omgeving"
    label: "Bedrijfstemperatuur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiek en omgeving"
    label: "Afmetingen en gewicht"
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
## Technisch overzicht en systeemrol

De **Brady FR22** (ontwikkeld op het industriële Nordic ID NUR2-platform) is een compacte, modulaire RAIN UHF RFID vaste lezer voor slimme productielijnen, geautomatiseerde magazijnportalen, retail-backrooms en maatwerk industriële kiosken. Met een afmeting van slechts **180 × 125 × 29 mm** en een gewicht van **430 g** combineert hij een Gen2v2 RF-engine van **1.000 tags/s** met een open **embedded Linux**-computer waarop eigen **Docker**-containers rechtstreeks aan de edge kunnen draaien.

Beschikbaar in zowel een standaard **4-poorts (`FR22`)**-configuratie als een **4+1 (`FR22+1`)**-variant met geïntegreerde, softwarematig richtbare phased-array antenne, biedt de lezer bovendien een eigen zij-uitbreidingsbus voor **4G LTE / GPS**- of **RS-232 / CAN**-modules zonder externe gateways.

## RF-linkbudget en SMA-connectorarchitectuur

In tegenstelling tot veel Noord-Amerikaanse vaste lezers met RP-TNC-aansluitingen gebruikt de Brady FR22 **4 × SMA Vrouwelijk (50 Ω)** coaxpoorten — waardoor SMA-naar-RP-TNC of SMA-naar-N pigtail-kabels nodig zijn bij standaard paneelantennes van derden. Kalibreer onder ETSI EN 302 208 (max. 2 W ERP $\approx 35,15\text{ dBm EIRP}$) het geleide TX-vermogen $P_{\text{TX}}$ op basis van kabelverlies $L_{\text{cable}}$ en circulaire antenneversterking $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-portaalafstemming:** Met een 3 m LMR-240 verbindingskabel ($L_{\text{cable}} \approx 0,72\text{ dB}$ bij 866 MHz) en een $8,5\text{ dBiC}$ circulair gepolariseerde antenne (effectieve lineaire versterking $\approx 5,5\text{ dBi}$) levert het maximale ETSI-vermogen van **+30,0 dBm (1 W)** van de FR22 $\approx 34,8\text{ dBm EIRP}$ — precies tot aan de wettelijke grens van 2 W ERP via standaard **IEEE 802.3af PoE**.
* **FR22+1 geïntegreerde antenne-optie:** Combineert vier externe SMA-poorten met een ingebouwde softwarematig bestuurbare multi-elementantenne voor enkelvoudige doorgangsdekking van bovenaf naast zij-antennes per zone.

## Matrix voor voeding, netwerk, GPIO en modulaire uitbreiding

De FR22 integreert bekabeld Ethernet, draadloze radio's, opto-geïsoleerde industriële I/O en modulaire hardware-uitbreiding in één plat chassis:

| Interface / Subsysteem | Technische specificatie | Industriële integratierol |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Enkelkabel data en voeding (PoE+ aanbevolen met uitbreidingsmodules) |
| **Hulpvoeding DC** | 12 … 24 VDC industriële klemmenstrook | Directe aansluiting op 12 V / 24 V PLC-kasten of AGV-/heftruckvoeding |
| **Native draadloos** | Ingebouwde Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Draadloze inzet waar geen Ethernet-aansluiting beschikbaar is |
| **Opto-geïsoleerde GPIO** | 4 × Digitaal IN (max. 24 VDC) · 4 × Digitaal OUT (max. 24 VDC / 50 mA) | Fotocellen, inductielussen, LED-signaaltorens, PLC-vergrendelingen |
| **Zij-uitbreidingsbus** | Inklikbare modulaire hardware-interface | Voegt optionele **4G LTE + GNSS**-backhaul of **RS-232 / CAN**-poorten toe |

*Omgevingsopmerking:* De basis-FR22 heeft beschermingsgraad **IP20**, bedoeld voor binnenplafonds, winkelmagazijnen of NEMA/IP65 schakelkasten.

## Edge-computing en software-ecosysteem

1. **Docker-containerruntime:** Integratoren kunnen eigen Python-, Node.js-, C++- of Go-microservices rechtstreeks in geïsoleerde Docker-containers op de lezer draaien voor lokale EPC-filtering, richtingsbepaling en rechtstreekse ERP/WMS-schrijfbewerkingen.
2. **Native IoT- en industriële protocollen:** De ingebouwde webinterface ondersteunt **MQTT**-brokerpublicatie, **HTTP/REST**-webhooks, **EPCglobal LLRP** en de **Nordic ID NUR API** zonder externe middleware.
3. **Vlootbeheer:** Compatibel met **Brady / Nordic ID RADEA** cloud-apparaatbeheer voor externe statustelemetrie, certificaatrotatie en OTA-firmware-updates.

## Veelgestelde vragen (FAQ)

### Welk type antennekabels is nodig voor de Brady FR22?

De Brady FR22 gebruikt **SMA Vrouwelijk** RF-connectoren in plaats van RP-TNC. Bij het aansluiten van standaard commerciële UHF RFID-paneelantennes (die doorgaans een RP-TNC Vrouwelijk of N-Type Vrouwelijk aansluiting hebben) dient u coaxkabels met een **SMA Mannelijk**-plug aan de lezerzijde te specificeren.

### Wanneer is IEEE 802.3at (PoE+) vereist in plaats van standaard 802.3af PoE?

De basis-FR22 werkt op vol RF-uitgangsvermogen met standaard **IEEE 802.3af PoE**. Wanneer u echter zwaardere zij-uitbreidingsmodules aansluit (zoals het **4G LTE mobiele modem**) of externe sensoren voedt vanuit de lezer, is **IEEE 802.3at PoE+** (of een externe 12–24 VDC-voeding) vereist om voldoende vermogensmarge te behouden.

### Hoe verhoudt de Brady FR22 zich tot de Impinj R700?

Beide lezers draaien embedded Linux met eigen applicatiehosting, MQTT/REST API's en LLRP. De **Impinj R700** biedt een superieure **-92/-93 dBm** ontvangstgevoeligheid, Impinj Gen2X-ondersteuning, Gigabit Ethernet en IP50-afdichting voor snelle dockportalen. De **Brady FR22** blinkt uit in modulaire flexibiliteit met native **Docker**-containers, ingebouwde **Wi-Fi/Bluetooth**, inklikbare **4G LTE / CAN**-modules en **SMA**-connectoren in een compacter formaat.
