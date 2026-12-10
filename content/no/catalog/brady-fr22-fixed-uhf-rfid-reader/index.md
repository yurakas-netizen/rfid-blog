---
title: "Brady FR22 fast UHF RFID-leser (4-port, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulær industriell 4-ports RAIN UHF RFID-leser for fast installasjon med +30/+33 dBm ledende TX-effekt, opptil -84 dBm mottakerfølsomhet, 1 000 tagger/s lesehastighet, IEEE 802.3af/at PoE+, Linux Docker-kjøremiljø og valgfri integrert styrbar antenne."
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
priceUnit: "/ stk."
commentsMode: "all"
math: true
highlights:
  - "4 eksterne SMA-antenneporter (50 Ω) med valgfri integrert programvarestyrt faset antenne (FR22+1 SKU)"
  - "Ledende TX-effekt opptil +30 dBm (ETSI 865–868 MHz) og +33 dBm (FCC 902–928 MHz) i trinn på 1 dB med maks 1 000 tagger/s lesehastighet"
  - "Innebygd Linux edge-datamaskin med støtte for Docker-containere, MQTT, REST API-er, LLRP og Nordic ID NUR API"
  - "Fleksibel industristrømforsyning: IEEE 802.3af PoE, IEEE 802.3at PoE+ eller bredt 12–24 VDC-område"
  - "Modulær utvidelsesbuss med støtte for påklipsbare moduler for 4G LTE / GPS eller RS-232 / CAN industrielle grensesnitt"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledende TX-uteffekt"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · trinn på 1 dB"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal mottakerfølsomhet"
    value: "-84"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal lesehastighet"
    value: "opptil 1 000"
    unit: "tagger/s"
  - group: "RF-egenskaper"
    label: "Luftgrensesnittprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-egenskaper"
    label: "Antenneporter og integrert alternativ"
    value: "4 × SMA hunn (50 Ω) + valgfri integrert antenne (4+1)"
  - group: "Beregning og Edge-programvare"
    label: "Operativsystem og containere"
    value: "Innebygd Linux · Docker Container Runtime · Nettgrensesnitt"
  - group: "Beregning og Edge-programvare"
    label: "Vertsintegrasjonsprotokoller"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Strøm og grensesnitt"
    label: "Nettverk og lokal tilkobling"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Strøm og grensesnitt"
    label: "Strømforsyningsalternativer"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Strøm og grensesnitt"
    label: "Optoisolert GPIO"
    value: "4 × optoisolert INN (maks 24 VDC) · 4 × optoisolert UT (maks 24 VDC / 50 mA)"
  - group: "Strøm og grensesnitt"
    label: "Modulær utvidelsesbuss"
    value: "Påklipsbare sidemoduler for 4G LTE / GPS eller RS-232 / CAN-buss"
  - group: "Fysisk og miljø"
    label: "Kapslingsgrad"
    value: "IP20 (chassis i aluminium/polykarbonat)"
  - group: "Fysisk og miljø"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysisk og miljø"
    label: "Dimensjoner og vekt"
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
## Teknisk oversikt og systemrolle

**Brady FR22** (utviklet på industriplattformen Nordic ID NUR2) er en kompakt, modulær fast RAIN UHF RFID-leser konstruert for smarte produksjonslinjer, automatiserte lagerportaler, butikklager og tilpassede industrikiosker. Med mål på bare **180 × 125 × 29 mm** og vekt på **430 g** kombinerer den en **1 000 tagger/s** Gen2v2 RF-motor med en åpen **innebygd Linux**-datamaskin som kan kjøre tilpassede **Docker**-containere direkte i edge-laget.

Tilgjengelig både i en standard **4-ports (`FR22`)**-konfigurasjon og en **4+1 (`FR22+1`)**-variant med integrert, programvarestyrbar faset antenne, eksponerer leseren også en proprietær sideutvidelsesbuss for påklipsing av **4G LTE / GPS**- eller **RS-232 / CAN**-moduler uten eksterne gatewayer.

## RF-linkbudsjett og SMA-kontaktarkitektur

I motsetning til de fleste nordamerikanske faste lesere som standardiserer på RP-TNC-kontakter, bruker Brady FR22 **4 × SMA hunn (50 Ω)** koaksialporter—noe som krever SMA-til-RP-TNC- eller SMA-til-N-overganger ved bruk av standard tredjeparts panelantenner. Under ETSI EN 302 208 (maks 2 W ERP $\approx 35.15\text{ dBm EIRP}$) kalibreres ledende TX-effekt $P_{\text{TX}}$ mot kabeldemping $L_{\text{cable}}$ og sirkulær antenneforsterkning $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-portaljustering:** Med en 3 m LMR-240-kabel ($L_{\text{cable}} \approx 0.72\text{ dB}$ ved 866 MHz) og en $8.5\text{ dBiC}$ sirkulærpolarisert antenne ($\approx 5.5\text{ dBi}$ effektiv lineær forsterkning) gir FR22s maksimale ETSI-effekt på **+30,0 dBm (1 W)** $\approx 34.8\text{ dBm EIRP}$—helt opp til lovlig grense på 2 W ERP med vanlig **IEEE 802.3af PoE**.
* **FR22+1 integrert antennealternativ:** Kombinerer fire eksterne SMA-porter med en innebygd programvarestyrt flerelementantenne, slik at man kan dekke en døråpning ovenfra med én enhet sammen med sidemonterte soneantenner.

## Matrise for strøm, nettverk, GPIO og modulær utvidelse

FR22 samler kablet Ethernet, innebygde trådløse radioer, industriell optoisolert I/O og påklipsbar maskinvareutvidelse i et lavprofilchassis:

| Grensesnitt / Delsystem | Teknisk spesifikasjon | Industriell integrasjonsrolle |
| :--- | :--- | :--- |
| **Ethernet og PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Énkabeltilkobling for vertsdata og strøm (PoE+ anbefales med utvidelsesmoduler) |
| **Ekstra DC-strømforsyning** | Industriell terminalinngang 12 … 24 VDC | Direkte tilkobling til 12 V / 24 V PLS-skap eller AGV/truck-skinner |
| **Innebygd trådløst** | Integrert Wi-Fi (802.11a/b/g/n) og Bluetooth 4.2 | Kabelfri utplassering der Ethernet-uttak ikke er tilgjengelig |
| **Optoisolert GPIO** | 4 × Digital INN (maks 24 VDC) · 4 × Digital UT (maks 24 VDC / 50 mA) | Fotoceller, induktive sløyfer, LED-signaltårn, PLS-forriglinger |
| **Sideutvidelsesbuss** | Modulært påklipsingsgrensesnitt for maskinvare | Legger til valgfri **4G LTE + GNSS**-mobilforbindelse eller **RS-232 / CAN**-serieporter |

*Miljømerknad:* Basismodellen FR22 har kapslingsgrad **IP20**, beregnet på innendørs himlinger, butikklagre eller NEMA/IP65-kapslede el-skap.

## Edge-databehandling og programvareøkosystem

1. **Docker Container Runtime:** Integratører kan kjøre tilpassede mikrotjenester i Python, Node.js, C++ eller Go direkte i isolerte Docker-containere på leseren—for lokal EPC-filtrering, retningsberegning og direkte skriving mot ERP/WMS-databaser.
2. **Innebygde IoT- og industriprotokoller:** Innebygd nettgrensesnitt støtter publisering til **MQTT**-broker, **HTTP/REST**-webhooks, **EPCglobal LLRP** og **Nordic ID NUR API** uten ekstern mellomvare.
3. **Flåtestyring:** Kompatibel med skyplattformen **Brady / Nordic ID RADEA** for ekstern helsetelemetri, sertifikatrotasjon og trådløse fastvareoppdateringer.

## Ofte stilte spørsmål (FAQ)

### Hvilken type antennekabler kreves for Brady FR22?

Brady FR22 bruker **SMA hunn** RF-kontakter i stedet for RP-TNC. Når du kobler til standard kommersielle UHF RFID-panelantenner (som vanligvis har RP-TNC hunn eller N-type hunn), må du bestille koaksialkabler med **SMA hann**-plugg i leserenden.

### Når er IEEE 802.3at (PoE+) nødvendig i stedet for standard 802.3af PoE?

Basisleseren FR22 opererer med full RF-uteffekt på standard **IEEE 802.3af PoE**. Hvis du imidlertid kobler til strømkrevende sidemoduler (for eksempel **4G LTE-mobilmodemet**) eller forsyner eksterne sensorer fra leseren, kreves **IEEE 802.3at PoE+** (eller ekstern 12–24 VDC-forsyning) for å opprettholde effektmarginen.

### Hvordan skiller Brady FR22 seg fra Impinj R700?

Begge leserne kjører innebygd Linux med egen applikasjonsdrift, MQTT/REST API-er og LLRP. **Impinj R700** gir høyere mottakerfølsomhet (**-92/-93 dBm**), støtte for Impinj Gen2X, Gigabit Ethernet og IP50-kapsling for raske lastetunneler. **Brady FR22** utmerker seg med modulær fleksibilitet—innebygde **Docker**-containere, integrert **Wi-Fi/Bluetooth**, påklipsbare **4G LTE / CAN**-moduler og **SMA**-kontakter i et mindre format.
