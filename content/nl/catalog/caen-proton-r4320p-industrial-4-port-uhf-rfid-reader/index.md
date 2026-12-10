---
title: "CAEN Proton industriële 4-poorts UHF RFID-lezer (Model R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Robuuste 4-poorts RAIN UHF RFID vaste lezer in een IP65 aluminium behuizing met +31,5 dBm geleid TX-vermogen (ETSI), -84 dBm gevoeligheid, PoE of 9–36 VDC industriële voeding, RS-232 en embedded Debian Linux."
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
priceUnit: "/ stuk"
commentsMode: "all"
math: true
highlights:
  - "4 monostatische RP-TNC-antennepoorten (50 Ω) met tot +31,5 dBm (1,4 W) geleid TX-vermogen in ETSI-banden"
  - "Robuuste gegoten aluminium behuizing afgedicht volgens IP65 voor stoffige magazijnen, spoelzones en zware fabrieksvloeren"
  - "Breedbandige industriële DC-ingang (9–36 VDC) naast IEEE 802.3af PoE voor heftruck- of PLC-kastintegratie"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) processor met embedded Debian Linux, interne scripting en Java-ondersteuning"
  - "8 optisch geïsoleerde GPIO-lijnen (4 IN / 4 OUT) plus RS-232 seriële poort voor directe PLC- en lijnsturing"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industrieel Portaal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-kenmerken"
    label: "Frequentieband (ETSI / FCC)"
    value: "865.600–867.600 (4 kan.) / 902–928 (50 kan.)"
    unit: "MHz"
  - group: "RF-kenmerken"
    label: "Geleid TX-uitgangsvermogen"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Max. ontvangstgevoeligheid"
    value: "-84"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Luchtinterfaceprotocollen"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-kenmerken"
    label: "Antennepoorten"
    value: "4 × RP-TNC Vrouwelijk (50 Ω)"
  - group: "Compute en software"
    label: "Processor en geheugen"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Compute en software"
    label: "Besturingssysteem en eigen apps"
    value: "Embedded Debian Linux · Ingebouwde scripting-engine · Java-ondersteuning"
  - group: "Compute en software"
    label: "Host-integratieprotocollen"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Web UI"
  - group: "Voeding en interfaces"
    label: "Netwerk- en seriële interfaces"
    value: "10/100/1000Base-T Ethernet · RS-232 Serieel · USB 2.0 Host"
  - group: "Voeding en interfaces"
    label: "Voedingsopties"
    value: "IEEE 802.3af PoE (max. 12,95 W) of 9 … 36 VDC (max. 12 W)"
  - group: "Voeding en interfaces"
    label: "Opto-geïsoleerde GPIO"
    value: "4 × Opto-geïsoleerd IN · 4 × Opto-geïsoleerd OUT (max. 500 mA)"
  - group: "Fysiek en omgeving"
    label: "Beschermingsgraad"
    value: "IP65 (stofdicht en waterstraalbestendig aluminium huis)"
  - group: "Fysiek en omgeving"
    label: "Bedrijfstemperatuur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiek en omgeving"
    label: "Afmetingen en gewicht"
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
## Technisch overzicht en systeemrol

De **CAEN Proton (Model R4320P)** is het robuuste 4-poorts RAIN UHF RFID-topmodel in CAEN's vaste portfolio, speciaal ontwikkeld voor zware fabrieksvloeren, open laaddocks, transportbandtunnels en voertuig-/heftruckgemonteerde leesstations. Hij deelt de bewezen **ARM9 @ 400 MHz** Debian Linux-rekeneenheid met de Quattro (R4321P), maar omsluit de elektronica in een **IP65-geclassificeerd** aluminium gietwerk dat bestand is tegen stofwolken, afspuiten en temperaturen tot **-20 °C**.

Naast omgevingsafdichting breidt de Proton de industriële automatiseringsinterfaces uit — met een verdubbeling van optisch geïsoleerde I/O naar **4 ingangen / 4 uitgangen**, een native **RS-232** seriële poort voor directe PLC-koppeling en een brede **9 tot 36 VDC** gelijkspanningsingang naast **IEEE 802.3af PoE**.

## RF-linkbudget en portaalkalibratie

Met tot **+31,5 dBm (1,4 W)** geleid zendvermogen in ETSI-regio's (+30,0 dBm FCC) en **-84 dBm** ontvangergevoeligheid met Gen2 Dense Reader Mode (DRM)-filtering ondersteunt de Proton lange coaxkabels over brede dockportalen:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Opstelling voor breed dockportaal:** Onder ETSI EN 302 208 (max. 2 W ERP $\approx 35,15\text{ dBm EIRP}$) maakt een 6 m LMR-240 coaxkabel ($L_{\text{cable}} \approx 1,45\text{ dB}$ bij 866 MHz) met een $8,5\text{ dBiC}$ circulair gepolariseerde paneelantenne (effectieve lineaire versterking $\approx 5,5\text{ dBi}$) een instelling van $P_{\text{TX}} = +31,0\text{ dBm}$ mogelijk om aan beide zijden van een 3,5 m brede dockdeur het maximale wettelijke ERP te behalen.
* **4-poorts antennemultiplexing:** Alle vier RP-TNC vrouwelijke poorten zijn per firmware afzonderlijk te plannen met eigen verblijftijden, RF-vermogensniveaus en Gen2-sessieprofielen (S0–S3) om kruislezingen tussen zones uit te sluiten.

## Matrix voor industriële voeding, serieel en opto-geïsoleerde GPIO

Ontworpen om rechtstreeks aan te sluiten op fabriekssensoren, signaallampen en PLC's zonder externe I/O-uitbreidingsmodules:

| Interface | Specificatie | Industriële integratierol |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit-netwerkbackhaul en enkelkabel PoE-voeding |
| **Breedbandige DC-ingang** | 9 … 36 VDC (max. 12 W) | Directe aansluiting op 12 V / 24 V heftruckaccu's of PLC-rails |
| **GPI (4 ingangen)** | Optisch geïsoleerde digitale ingangen | Dubbele richtingsfotocellen, inductieve vloerlussen, dockcontacten |
| **GPO (4 uitgangen)** | Opto-geïsoleerde solid-state relais (max. 500 mA) | OK/Fout-signaaltorens, pneumatische wissels, akoestische claxons |
| **RS-232 Serieel** | Industriële seriële interface | Directe ASCII/Easy2Read-communicatie met PLC's en weegbruggen |
| **USB 2.0 Host** | USB Type-A hostpoort | Goedgekeurde Wi-Fi/mobiele dongles, scanners of lokale USB-logging |

## Edge-computing en software-ecosysteem

1. **Embedded Debian Linux en on-board scripting:** Draait een volledig Linux-OS op 256 MB Flash / 128 MB RAM met geïntegreerde scripting-engine en Java-runtime — zodat integratoren tagfiltering, richtingslogica en HTTP/TCP-doorgifte lokaal op de lezer uitvoeren tijdens netwerkstoringen.
2. **CAEN Easy2Read-protocol en SDK's:** Uniforme API voor C, C#, Java en Python met 100% code-uitwisselbaarheid binnen CAEN's Quattro-, Lepton4-, Hex- en Proton-families.
3. **Webconfigurator en LLRP:** Browsergebaseerde instelling van RF-profielen, antennetiming en GPIO-triggers naast standaard EPCglobal LLRP-ondersteuning voor WMS-middleware van derden.

## Veelgestelde vragen (FAQ)

### Wat zijn de belangrijkste verschillen tussen de CAEN Proton (R4320P) en de Quattro (R4321P)?

Hoewel beide identieke RF-prestaties (+31,5 dBm geleid, -84 dBm gevoeligheid) en dezelfde ARM9 Debian Linux-processor delen, verhoogt de **Proton (R4320P)** de behuizing van IP30 naar **IP65**, verruimt de minimumtemperatuur van -10 °C naar **-20 °C**, verdubbelt de GPIO van 2-in/2-uit naar **4-in/4-uit**, voegt een **RS-232**-poort toe en ondersteunt **9–36 VDC**-voeding in plaats van vast 5 VDC.

### Kan de CAEN Proton rechtstreeks op een heftruck of AGV worden gemonteerd?

Ja. De brede **9–36 VDC**-ingang sluit rechtstreeks aan op 12 V of 24 V voertuigboordnetten zonder externe DC-DC-omvormers, terwijl de **IP65** aluminium behuizing beschermt tegen trillingen, stof en weersinvloeden buiten.

### Levert de Proton het volledige +31,5 dBm-vermogen via standaard PoE?

Ja. Net als de Quattro en Lepton4 bereikt de Proton zijn volledige **+31,5 dBm (1,4 W)** geleid zendvermogen via standaard **IEEE 802.3af PoE** (max. 12,95 W), zonder dat een 802.3at PoE+-switch vereist is.
