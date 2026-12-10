---
title: "Zebra FX7500 vaste UHF RFID-lezer (2/4-poorts, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Compacte 2-poorts en 4-poorts RAIN UHF RFID vaste lezer met -82 dBm monostatische gevoeligheid, PoE/PoE+-voeding, Plenum-certificering en geïntegreerde Linux-architectuur."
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
priceUnit: "/ stuk"
commentsMode: "all"
math: true
highlights:
  - "2 of 4 monostatische RP-TNC-antennepoorten (50 Ω) met -82 dBm ontvangstgevoeligheid en tot 1.200+ tags/s (FM0)"
  - "Tot +31,5 dBm geleidend RF-uitgangsvermogen (via PoE+ 802.3at of 12–48 VDC) en +30,0 dBm via standaard PoE (802.3af)"
  - "TI AM3505 (600 MHz) ARM-processor met 256 MB DRAM / 512 MB Flash op geïntegreerd Linux"
  - "2 optisch geïsoleerde ingangen en 3 optisch geïsoleerde uitgangen via industrieel aansluitblok"
  - "Plenum Area Rated compacte behuizing (IP53) met geïntegreerde sleutelgat- en 75×75 mm VESA-montage"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Retailportaal"
  - "Plenum-gecertificeerd"
specs:
  - group: "RF-kenmerken"
    label: "Frequentieband (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF-kenmerken"
    label: "Geleidend TX-vermogen (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Geleidend TX-vermogen (802.3af PoE)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Maximale ontvangstgevoeligheid"
    value: "-82 (monostatisch)"
    unit: "dBm"
  - group: "RF-kenmerken"
    label: "Maximale leessnelheid"
    value: "1.200+ (FM0-modus)"
    unit: "tags/s"
  - group: "RF-kenmerken"
    label: "Luchtinterfaceprotocollen"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF-kenmerken"
    label: "Antennepoorten"
    value: "2 of 4 × RP-TNC Female (50 Ω)"
  - group: "Compute & Software"
    label: "Processor & Geheugen"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Compute & Software"
    label: "Besturingssysteem & API's"
    value: "Geïntegreerde Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Compute & Software"
    label: "Netwerkbeveiliging"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Voeding & Connectiviteit"
    label: "Netwerk- & USB-interfaces"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Voeding & Connectiviteit"
    label: "Voedingsopties"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (bereik 12–48 VDC)"
  - group: "Voeding & Connectiviteit"
    label: "Opto-geïsoleerde GPIO"
    value: "2 × IN · 3 × OUT (aansluitblok)"
  - group: "Fysiek & Omgeving"
    label: "Beschermingsgraad & Normering"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Fysiek & Omgeving"
    label: "Bedrijfstemperatuur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiek & Omgeving"
    label: "Afmetingen & Gewicht"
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
## Technisch overzicht en systeemrol

De **Zebra FX7500** is een compacte, platte RAIN UHF RFID-lezer ontwikkeld voor binnenmagazijnen, winkeldeuren, medische voorraadkasten en plafondinstallaties. Gecertificeerd volgens **UL 2043 Plenum Area**-normen, kan hij rechtstreeks in HVAC-luchtkanalen en verlaagde plafonds worden gemonteerd zonder extra brandwerende behuizing.

Beschikbaar in **2-poorts (`FX7500-2`)** en **4-poorts (`FX7500-4`)** monostatische uitvoeringen, draait hij op dezelfde **600 MHz TI AM3505** Linux-architectuur als de industriële FX9600—met ondersteuning voor on-reader tag-deduplicatie, **Zebra IoT Connector** (MQTT/HTTP) en **LLRP**, terwijl het formaat en de kosten per leespunt lager blijven.

## RF-vermogensschaling en wettelijk linkbudget

De FX7500 begrenst het geleidend zendvermogen op **+31,5 dBm** (tegenover +33,0 dBm bij de FX9600) en schaalt het maximum op basis van de aangesloten voedingsbron:

* **PoE+ (IEEE 802.3at) of externe DC (12–48 VDC):** Levert het volledige bereik van **+10,0 dBm tot +31,5 dBm** op alle poorten.
* **Standaard PoE (IEEE 802.3af):** Begrenst het maximale geleidend RF-vermogen op **+30,0 dBm** (1 W).

Houd bij het kalibreren van portalen volgens ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$) rekening met coax-invoegverlies $L_{\text{cable}}$ en circulaire antenneversterking $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Met een korte 2 m LMR-195 kabel ($L_{\text{cable}} \approx 0.75\text{ dB}$ bij 866 MHz) en een $8.5\text{ dBiC}$ circulair gepolariseerde paneelantenne ($\approx 5.5\text{ dBi}$ effectieve lineaire versterking) behaalt de instelling $P_{\text{TX}} = +30.0\text{ dBm}$ het maximale wettelijke ERP op standaard **802.3af PoE** zonder switch-upgrade naar PoE+.

## Voeding, netwerk en opto-geïsoleerde GPIO-matrix

Alle aansluitingen zijn gegroepeerd langs één zijde voor wand-, VESA- ($75 \times 75\text{ mm}$) of plafondmontage:

| Interface | Connectortype | Elektrische / Protocolspecificatie | Integratierol |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Hostdata (LLRP / MQTT / REST) en primaire PoE-voeding |
| **Hulp-DC-voeding** | Aansluitblok / Jack | +24 VDC nominaal (12 … 48 VDC) | Externe voeding waar PoE-switches ontbreken |
| **GPI (2 ingangen)** | Aansluitblok | Optisch geïsoleerde ingangen | Deurbewegingssensoren, optische lichtsluizen |
| **GPO (3 uitgangen)** | Aansluitblok | Optisch geïsoleerde uitgangen | EAS-/deur-LED-indicatoren, akoestische zoemers |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Goedgekeurde Wi-Fi/Bluetooth USB-dongles of lokale configuratie |

*Opmerking over afdichting:* In tegenstelling tot de FX9600 laat de FX7500 de DB9 RS-232 seriële poort weg en beperkt GPIO tot 2 ingangen / 3 uitgangen om zijn compacte behuizing van $195.6 \times 149.9\text{ mm}$ te behouden.

## Edge-software en vlootbeheer

1. **Zebra IoT Connector:** Geïntegreerde agent die gefilterde tag-uitlezingen omzet naar JSON-payloads en deze rechtstreeks streamt via **MQTT** of **HTTP/HTTPS POST** naar cloudplatformen of lokale brokers.
2. **LLRP & Zebra RFID3 SDK:** Standaard EPCglobal LLRP-ondersteuning naast C-, .NET- en Java-SDK's voor maatwerkapplicaties.
3. **123RFID Desktop:** Windows-hulpprogramma voor het profileren van antennepoortvermogen, testen van leessnelheid en bijwerken van firmware.

## Veelgestelde vragen (FAQ)

### Wanneer kies ik de Zebra FX7500 boven de FX9600?

Kies de **FX7500** voor winkels, kantoren, zorginstellingen en plafondportalen waar compact formaat, lagere kosten, **UL 2043 Plenum**-certificering en standaard **802.3af PoE**-werking (+30,0 dBm) prioriteit hebben. Kies de **FX9600** voor zware magazijnlaaddeuren die 8 antennepoorten, hogere ontvangstgevoeligheid (-86 dBm vs. -82 dBm), +33,0 dBm vermogen of RS-232 PLC-integratie vereisen.

### Kan de FX7500 op vol vermogen draaien op een standaard 802.3af PoE-switch?

Op standaard **802.3af PoE** levert de FX7500 tot **+30,0 dBm** (1 W)—wat al volstaat om de wettelijke 2 W ERP-limiet in ETSI-regio's te bereiken in combinatie met standaard 8,5 dBiC-antennes en korte coaxkabels. Voor **+31,5 dBm** is **802.3at PoE+** of een externe DC-voeding vereist.

### Heeft de FX7500 ingebouwde Wi-Fi of RS-232?

Nee. Standaard verloopt netwerkconnectiviteit via 10/100BaseT Ethernet en is er geen DB9 seriële poort aanwezig. Draadloze connectiviteit (Wi-Fi en Bluetooth) kan worden toegevoegd via ondersteunde USB-dongles op de USB Type-A Host-poort.
