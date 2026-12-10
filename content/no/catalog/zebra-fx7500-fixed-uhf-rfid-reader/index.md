---
title: "Zebra FX7500 fast UHF RFID-leser (2/4-port, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompakt 2-ports og 4-ports fast RAIN UHF RFID-leser med -82 dBm monostatisk følsomhet, PoE/PoE+-strøm, Plenum-klassifisering og innebygd Linux-arkitektur."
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
priceUnit: "/ stk."
commentsMode: "all"
math: true
highlights:
  - "2 eller 4 monostatiske RP-TNC-antenneporter (50 Ω) med -82 dBm mottakerfølsomhet og opptil 1 200+ tagger/s (FM0)"
  - "Opptil +31,5 dBm ledende RF-uteffekt (via PoE+ 802.3at eller 12–48 VDC) og +30,0 dBm via standard PoE (802.3af)"
  - "TI AM3505 (600 MHz) ARM-prosessor med 256 MB DRAM / 512 MB Flash med innebygd Linux"
  - "2 optisk isolerte innganger og 3 optisk isolerte utganger via industriell rekkeklemme"
  - "Plenum Area Rated kompakt chassis (IP53) med integrert nøkkelhullsfeste og 75×75 mm VESA-montering"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Butikkportal"
  - "Plenum-godkjent"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Ledende TX-effekt (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Ledende TX-effekt (802.3af PoE)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal mottakerfølsomhet"
    value: "-82 (monostatisk)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "Maksimal lesehastighet"
    value: "1 200+ (FM0-modus)"
    unit: "tagger/s"
  - group: "RF-egenskaper"
    label: "Luftgrensesnittsprotokoller"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF-egenskaper"
    label: "Antenneporter"
    value: "2 eller 4 × RP-TNC hunn (50 Ω)"
  - group: "Beregning og programvare"
    label: "Prosessor og minne"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Beregning og programvare"
    label: "Operativsystem og API-er"
    value: "Innebygd Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Beregning og programvare"
    label: "Nettverkssikkerhet"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Strøm og tilkobling"
    label: "Nettverk og USB-grensesnitt"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Strøm og tilkobling"
    label: "Strømforsyningsalternativer"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (område 12–48 VDC)"
  - group: "Strøm og tilkobling"
    label: "Optoisolert GPIO"
    value: "2 × INN · 3 × UT (Rekkeklemme)"
  - group: "Fysisk og miljø"
    label: "Kapslingsgrad og klassifisering"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Fysisk og miljø"
    label: "Driftstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fysisk og miljø"
    label: "Dimensjoner og vekt"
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
## Teknisk oversikt og systemrolle

**Zebra FX7500** er en kompakt, lavprofilert RAIN UHF RFID-leser utviklet for innendørs lagre, butikkdører, sykehusskap og takmonterte installasjoner. Sertifisert iht. **UL 2043 Plenum Area**-standarder kan den monteres direkte inne i ventilasjonsføringer og over nedforede himlinger uten ekstra brannsikre kapslinger.

Tilgjengelig i **2-ports (`FX7500-2`)** og **4-ports (`FX7500-4`)** monostatisk utførelse kjører den samme **600 MHz TI AM3505** Linux-arkitektur som industrielle FX9600—med støtte for taggdeduplisering på leseren, **Zebra IoT Connector** (MQTT/HTTP) og **LLRP**, samtidig som fysisk størrelse og kostnad per lesepunkt reduseres.

## RF-effektskalering og regulatorisk linkbudsjett

FX7500 begrenser sin ledende sendeeffekt til **+31,5 dBm** (mot +33,0 dBm på FX9600) og skalerer maksimalgrensen basert på tilkoblet strømkilde:

* **PoE+ (IEEE 802.3at) eller ekstern DC (12–48 VDC):** Leverer hele **+10,0 dBm til +31,5 dBm** utgangsområdet på alle porter.
* **Standard PoE (IEEE 802.3af):** Begrenser maksimal ledende RF-uteffekt til **+30,0 dBm** (1 W).

Ved kalibrering av portaler under ETSI EN 302 208 (maks 2 W ERP $\approx 35.15\text{ dBm EIRP}$) må du ta hensyn til koaksialt innsettingstap $L_{\text{cable}}$ og sirkulær antenneforsterkning $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Med en kort 2 m LMR-195-kabel ($L_{\text{cable}} \approx 0.75\text{ dB}$ ved 866 MHz) og en $8.5\text{ dBiC}$ sirkulærpolarisert panelantenne ($\approx 5.5\text{ dBi}$ effektiv lineær forsterkning) oppnår innstillingen $P_{\text{TX}} = +30.0\text{ dBm}$ maksimal lovlig ERP på standard **802.3af PoE** uten oppgradering til PoE+-svitsj.

## Matrise for strøm, nettverk og optoisolert GPIO

Alle tilkoblinger er samlet langs én side for vegg-, VESA- ($75 \times 75\text{ mm}$) eller takmontering:

| Grensesnitt | Kontakttype | Elektrisk / Protokollspesifikasjon | Integrasjonsrolle |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Vertsdata (LLRP / MQTT / REST) og primær PoE-strøm |
| **Ekstra DC-strøm** | Rekkeklemme / Jack | +24 VDC nominelt (12 … 48 VDC) | Ekstern strømforsyning der PoE-svitsjer mangler |
| **GPI (2 innganger)** | Rekkeklemme | Optisk isolerte innganger | Dørbevegelsessensorer, optiske lysbarrierer |
| **GPO (3 utganger)** | Rekkeklemme | Optisk isolerte utganger | EAS-/dør-LED-indikatorer, akustiske lydgivere |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Godkjente Wi-Fi/Bluetooth USB-dongler eller lokalt oppsett |

*Merknad om tetning:* I motsetning til FX9600 utelater FX7500 DB9 RS-232-serieporten og reduserer GPIO til 2 innganger / 3 utganger for å beholde sitt kompakte fotavtrykk på $195.6 \times 149.9\text{ mm}$.

## Edge-programvare og flåtestyring

1. **Zebra IoT Connector:** Innebygd agent som formaterer filtrerte taggavlesninger til JSON-nyttelaster og strømmer dem over **MQTT** eller **HTTP/HTTPS POST** direkte til skyplattformer eller lokale brokere.
2. **LLRP & Zebra RFID3 SDK:** Standard EPCglobal LLRP-støtte ved siden av C-, .NET- og Java-SDK-er for skreddersydde varetellingsapplikasjoner.
3. **123RFID Desktop:** Windows-verktøy for effektprofilering av antenneporter, testing av lesehastighet og fastvareoppdateringer.

## Ofte stilte spørsmål (FAQ)

### Når bør jeg velge Zebra FX7500 fremfor FX9600?

Velg **FX7500** for butikker, kontorer, medisinskap og takmonterte portaler hvor kompakt størrelse, lavere kostnad, **UL 2043 Plenum**-klassifisering og standard **802.3af PoE**-drift (+30,0 dBm) er prioritert. Velg **FX9600** for tunge lagerlasteramper som krever 8 antenneporter, høyere mottakerfølsomhet (-86 dBm mot -82 dBm), +33,0 dBm effekt eller RS-232 PLS-integrasjon.

### Kan FX7500 kjøre på full effekt på en standard 802.3af PoE-svitsj?

På standard **802.3af PoE** leverer FX7500 opptil **+30,0 dBm** (1 W)—noe som allerede er tilstrekkelig til å nå lovlig grense på 2 W ERP i ETSI-regioner med standard 8,5 dBiC-antenner og korte koaksialkabler. Å nå **+31,5 dBm** krever **802.3at PoE+** eller ekstern DC-forsyning.

### Har FX7500 innebygd Wi-Fi eller RS-232?

Nei. Ut av esken går nettverkstilkobling over 10/100BaseT Ethernet, og det finnes ingen DB9-serieport. Trådløs tilkobling (Wi-Fi og Bluetooth) kan legges til via godkjente USB-dongler i USB Type-A Host-porten.
