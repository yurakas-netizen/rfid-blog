---
title: "Brady FR22 fast UHF RFID-läsare (4-portars, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulär industriell 4-portars RAIN UHF RFID-läsare för fast installation med +30/+33 dBm ledande sändningseffekt, upp till -84 dBm mottagningskänslighet, 1 000 taggar/s läshastighet, IEEE 802.3af/at PoE+, Linux Docker-runtime och valfri integrerad styrbar antenn."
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
priceUnit: "/ st"
commentsMode: "all"
math: true
highlights:
  - "4 externa SMA-antennportar (50 Ω) med valfri integrerad mjukvarustyrd fasad antenn (FR22+1 SKU)"
  - "Ledande TX-effekt upp till +30 dBm (ETSI 865–868 MHz) och +33 dBm (FCC 902–928 MHz) i steg om 1 dB med 1 000 taggar/s maxhastighet"
  - "Inbyggd Linux edge-dator med stöd för Docker-containrar, MQTT, REST API:er, LLRP och Nordic ID NUR API"
  - "Flexibel industrimatning: IEEE 802.3af PoE, IEEE 802.3at PoE+ eller brett 12–24 VDC-område"
  - "Modulär expansionsbuss med stöd för snäppmonterade moduler för 4G LTE / GPS eller RS-232 / CAN industriella gränssnitt"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensband (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledande TX-uteffekt"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · steg om 1 dB"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal mottagningskänslighet"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maximal läshastighet"
    value: "upp till 1 000"
    unit: "taggar/s"
  - group: "RF-egenskaper"
    label: "Luftgränssnittsprotokoll"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaper"
    label: "Antennportar & Integrerat alternativ"
    value: "4 × SMA hona (50 Ω) + valfri integrerad antenn (4+1)"
  - group: "Beräkning & Edge-mjukvara"
    label: "Operativsystem & Containrar"
    value: "Inbyggd Linux · Docker Container Runtime · Webbgränssnitt"
  - group: "Beräkning & Edge-mjukvara"
    label: "Värdintegrationsprotokoll"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Nätverk & Lokal anslutning"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Strömförsörjningsalternativ"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Optoisolerad GPIO"
    value: "4 × optoisolerad IN (max 24 VDC) · 4 × optoisolerad UT (max 24 VDC / 50 mA)"
  - group: "Strömförsörjning & Gränssnitt"
    label: "Modulär expansionsbuss"
    value: "Snäppmoduler för 4G LTE / GPS eller RS-232 / CAN-buss"
  - group: "Fysiskt & Miljö"
    label: "Kapslingsklass"
    value: "IP20 (chassi i aluminium/polykarbonat)"
  - group: "Fysiskt & Miljö"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysiskt & Miljö"
    label: "Mått & Vikt"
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
## Teknisk översikt och systemroll

**Brady FR22** (utvecklad på industriplattformen Nordic ID NUR2) är en kompakt, modulär fast RAIN UHF RFID-läsare konstruerad för smarta tillverkningslinjer, automatiserade lagerportaler, butikslager och kundanpassade industrikiosker. Med måtten endast **180 × 125 × 29 mm** och vikten **430 g** kombinerar den en **1 000 taggar/s** Gen2v2 RF-motor med en öppen **inbyggd Linux**-dator som kan köra anpassade **Docker**-containrar direkt vid nätverkskanten (edge).

Läsaren finns både i en standard **4-portars (`FR22`)**-konfiguration och en **4+1 (`FR22+1`)**-variant med integrerad, mjukvarustyrbar fasad antenn, och exponerar dessutom en sidomonterad expansionsbuss för direktanslutning av **4G LTE / GPS**- eller **RS-232 / CAN**-moduler utan externa gatewayer.

## RF-länkbudget och SMA-kontaktarkitektur

Till skillnad från de flesta nordamerikanska fasta läsare som använder RP-TNC-uttag har Brady FR22 **4 × SMA hona (50 Ω)** koaxialportar—vilket kräver SMA-till-RP-TNC- eller SMA-till-N-kablar vid användning av standardpanelantenner från tredje part. Enligt ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$) kalibreras ledande TX-effekt $P_{\text{TX}}$ mot kabeldämpning $L_{\text{cable}}$ och cirkulär antennförstärkning $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-portalinställning:** Med en 3 m LMR-240-kabel ($L_{\text{cable}} \approx 0.72\text{ dB}$ vid 866 MHz) och en $8.5\text{ dBiC}$ cirkulärpolariserad antenn ($\approx 5.5\text{ dBi}$ effektiv linjär förstärkning) ger FR22:s maximala ETSI-uteffekt på **+30,0 dBm (1 W)** $\approx 34.8\text{ dBm EIRP}$—precis upp till den lagliga gränsen på 2 W ERP med vanlig **IEEE 802.3af PoE**.
* **FR22+1 integrerat antennalternativ:** Kombinerar fyra externa SMA-portar med en inbyggd mjukvarustyrd flerelementsantenn, vilket möjliggör takmonterad dörrtäckning från en enda enhet tillsammans med sidomonterade zonantenner.

## Matris för ström, nätverk, GPIO och modulär expansion

FR22 samlar trådbundet Ethernet, inbyggda trådlösa radioenheter, industriell optoisolerad I/O och snäppbar hårdvaruexpansion i ett lågprofilschassi:

| Gränssnitt / Delsystem | Teknisk specifikation | Industriell integrationsroll |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Enkelkabelanslutning för värddata och ström (PoE+ rekommenderas vid expansionsmoduler) |
| **Extra DC-matning** | Industriell plint 12 … 24 VDC | Direktanslutning till 12 V / 24 V PLC-skåp eller AGV/truck-matning |
| **Inbyggt trådlöst** | Integrerat Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Kabelfri installation där nätverksuttag saknas |
| **Optoisolerad GPIO** | 4 × Digital IN (max 24 VDC) · 4 × Digital UT (max 24 VDC / 50 mA) | Fotoceller, induktiva slingor, LED-signaltorn, PLC-förreglingar |
| **Sidomonterad expansionsbuss** | Modulärt snäppgränssnitt för hårdvara | Lägger till **4G LTE + GNSS**-mobiluppkoppling eller **RS-232 / CAN**-serieportar |

*Miljöanmärkning:* Basmodellen FR22 har kapslingsklass **IP20**, avsedd för inomhustak, butikslager eller kapslingar med NEMA/IP65-skydd.

## Edge-beräkning och mjukvaruekosystem

1. **Docker Container Runtime:** Integratörer kan driftsätta anpassade mikrotjänster i Python, Node.js, C++ eller Go direkt i isolerade Docker-containrar på läsaren—för lokal EPC-filtrering, riktningsanalys och skrivning direkt mot ERP/WMS-databaser.
2. **Inbyggda IoT- och industriprotokoll:** Inbyggt webbgränssnitt stöder publicering till **MQTT**-broker, **HTTP/REST**-webhooks, **EPCglobal LLRP** samt **Nordic ID NUR API** utan extern mellanvara.
3. **Flottstyrning:** Kompatibel med molntjänsten **Brady / Nordic ID RADEA** för fjärrövervakning, certifikatrotering och OTA-uppdatering av firmware.

## Vanliga frågor (FAQ)

### Vilken typ av antennkablar krävs för Brady FR22?

Brady FR22 använder **SMA hona**-kontakter istället för RP-TNC. När du ansluter kommersiella UHF RFID-panelantenner (som normalt har RP-TNC hona eller N-typ hona) behöver du koaxialkablar med **SMA hane** i läsaränden.

### När krävs IEEE 802.3at (PoE+) istället för vanlig 802.3af PoE?

Basläsaren FR22 fungerar med full RF-uteffekt på vanlig **IEEE 802.3af PoE**. Om du däremot ansluter strömkrävande sidomoduler (som **4G LTE-mobilmodemet**) eller matar externa sensorer via läsaren krävs **IEEE 802.3at PoE+** (eller extern 12–24 VDC-matning).

### Hur står sig Brady FR22 mot Impinj R700?

Båda läsarna kör inbyggd Linux med lokala appar, MQTT/REST API:er och LLRP. **Impinj R700** erbjuder högre mottagningskänslighet (**-92/-93 dBm**), stöd för Impinj Gen2X, Gigabit Ethernet och IP50-kapsling för snabba lastportar. **Brady FR22** utmärker sig genom modulär flexibilitet—med inbyggda **Docker**-containrar, integrerat **Wi-Fi/Bluetooth**, **4G LTE / CAN**-expansionsmoduler och **SMA**-kontakter i ett mindre chassi.
