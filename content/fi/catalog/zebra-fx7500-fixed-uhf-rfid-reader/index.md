---
title: "Zebra FX7500 kiinteä UHF RFID -lukija (2/4-porttinen, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompakti 2- tai 4-porttinen kiinteä RAIN UHF RFID -lukija -82 dBm monostaattisella herkkyydellä, PoE/PoE+-virransyötöllä, Plenum-luokituksella ja sulautetulla Linux-arkkitehtuurilla."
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
priceUnit: "/ kpl"
commentsMode: "all"
math: true
highlights:
  - "2 tai 4 monostaattista RP-TNC-antenniporttia (50 Ω), -82 dBm vastaanottoherkkyys ja jopa 1 200+ tunnistetta/s (FM0)"
  - "Jopa +31.5 dBm johtuva RF-lähtöteho (PoE+ 802.3at tai 12–48 VDC) ja +30.0 dBm tavallisella PoE:lla (802.3af)"
  - "TI AM3505 (600 MHz) ARM-prosessori, 256 Mt DRAM / 512 Mt Flash ja sulautettu Linux"
  - "2 optisesti erotettua tuloa ja 3 optisesti erotettua lähtöä teollisen riviliittimen kautta"
  - "Plenum Area Rated -luokiteltu kompakti kotelo (IP53) avaimenreikäkiinnityksellä ja 75×75 mm VESA-tuella"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Myymäläportti"
  - "Plenum-luokiteltu"
specs:
  - group: "RF-ominaisuudet"
    label: "Taajuusalue (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF-ominaisuudet"
    label: "Johtuva TX-teho (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Johtuva TX-teho (802.3af PoE)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Maks. vastaanottoherkkyys"
    value: "-82 (monostaattinen)"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Huippulukunopeus"
    value: "1 200+ (FM0-tila)"
    unit: "tunnistetta/s"
  - group: "RF-ominaisuudet"
    label: "Ilmarajapintaprotokollat"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF-ominaisuudet"
    label: "Antenniportit"
    value: "2 tai 4 × RP-TNC naaras (50 Ω)"
  - group: "Laskenta & Ohjelmisto"
    label: "Prosessori & Muisti"
    value: "TI AM3505 (600 MHz) · 256 Mt DRAM · 512 Mt Flash"
  - group: "Laskenta & Ohjelmisto"
    label: "Käyttöjärjestelmä & Rajapinnat"
    value: "Sulautettu Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Laskenta & Ohjelmisto"
    label: "Verkkoturva"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Virta & Liitettävyys"
    label: "Verkko- & USB-liitännät"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Virta & Liitettävyys"
    label: "Virtalähdevaihtoehdot"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (12–48 VDC alue)"
  - group: "Virta & Liitettävyys"
    label: "Optoerotetut GPIO-linjat"
    value: "2 × IN · 3 × OUT (riviliitin)"
  - group: "Mekaniikka & Ympäristö"
    label: "Suojausluokka & Hyväksyntä"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Mekaniikka & Ympäristö"
    label: "Käyttölämpötila"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mekaniikka & Ympäristö"
    label: "Mitat & Paino"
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
## Tekninen yleiskatsaus ja järjestelmärooli

**Zebra FX7500** on kompakti ja matalaprofiilinen RAIN UHF RFID -lukija sisätilojen takavarastoihin, myymälöiden oviaukkoihin, terveydenhuollon tarvikekaappeihin sekä kattopinnan yläpuolisiin asennuksiin. **UL 2043 Plenum Area** -sertifioinnin ansiosta se voidaan asentaa suoraan ilmanvaihtotiloihin ja alaslaskettujen kattojen yläpuolelle ilman erillisiä palosuojakoteloita.

Saatavana **2-porttisena (`FX7500-2`)** ja **4-porttisena (`FX7500-4`)** monostaattisena versiona, ja se käyttää samaa **600 MHz TI AM3505** Linux-laskenta-arkkitehtuuria kuin teollinen FX9600 — tukien lukijakohtaista duplikaattisuodatusta, **Zebra IoT Connector** -agenttia (MQTT/HTTP) ja **LLRP**-protokollaa pienemmällä tilantarpeella ja lukupistekohtaisella kustannuksella.

## RF-tehon skaalaus ja viranomainen linkkibudjetti

FX7500 rajoittaa johtuvan lähetystehonsa tasolle **+31.5 dBm** (verrattuna FX9600:n +33.0 dBm:ään) ja skaalaa ylärajansa kytketyn virtalähteen mukaan:

* **PoE+ (IEEE 802.3at) tai ulkoinen DC (12–48 VDC):** Tuottaa täyden **+10.0 dBm … +31.5 dBm** tehoalueen kaikissa porteissa.
* **Tavallinen PoE (IEEE 802.3af):** Rajoittaa maksimaalisen johtuvan RF-tehon tasolle **+30.0 dBm** (1 W).

Kalibroitaessa portteja standardin ETSI EN 302 208 mukaan (enintään 2 W ERP $\approx 35.15\text{ dBm EIRP}$) on huomioitava koaksiaalivaimennus $L_{\text{cable}}$ ja ympyräpolarisoidun antennin vahvistus $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Käytettäessä lyhyttä 2 metrin LMR-195-kaapelia ($L_{\text{cable}} \approx 0.75\text{ dB}$ taajuudella 866 MHz) ja $8.5\text{ dBiC}$ paneeliantennia ($\approx 5.5\text{ dBi}$ efektiivinen lineaarinen vahvistus) asetus $P_{\text{TX}} = +30.0\text{ dBm}$ saavuttaa lainmukaisen enimmäis-ERP:n tavallisella **802.3af PoE** -kytkimellä ilman PoE+-päivitystä.

## Virransyöttö-, verkko- ja optoerotettu GPIO-matriisi

Kaikki liitännät on keskitetty yhdelle sivulle seinä-, VESA- ($75 \times 75\text{ mm}$) tai kattoasennusta varten:

| Liitäntä | Liitintyyppi | Sähköinen / Protokollamääritys | Integraatiorooli |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Isäntädata (LLRP / MQTT / REST) ja ensisijainen PoE-virta |
| **Apu-DC-virta** | Riviliitin / Jakki | +24 VDC nimellinen (12 … 48 VDC) | Ulkoinen syöttö ilman PoE-kytkimiä |
| **GPI (2 tuloa)** | Riviliitin | Optisesti erotetut tulot | Oviaukon liiketunnistimet, optiset sädeliipaisimet |
| **GPO (3 lähtöä)** | Riviliitin | Optisesti erotetut lähdöt | EAS/oviaukon LED-ilmaisimet, summerit |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Tuetut Wi-Fi/Bluetooth USB-sovittimet tai paikallisasennus |

*Huomio koteloinnista:* Toisin kuin FX9600, FX7500 jättää pois DB9 RS-232 -sarjaportin ja supistaa GPIO-määrän 2 tuloon / 3 lähtöön kompaktin $195.6 \times 149.9\text{ mm}$ koon säilyttämiseksi.

## Reunaohjelmisto ja laitekannan hallinta

1. **Zebra IoT Connector:** Sulautettu agentti, joka muotoilee suodatetut tunnisteluvut JSON-kuormiksi ja lähettää ne **MQTT**- tai **HTTP/HTTPS POST** -yhteydellä suoraan pilvialustoille tai paikallisille välittäjille.
2. **LLRP & Zebra RFID3 SDK:** Standardi EPCglobal LLRP -tuki sekä C-, .NET- ja Java-SDK:t omille varastosovelluksille.
3. **123RFID Desktop:** Windows-käyttöönottotyökalu antenniporttien tehoprofilointiin, lukunopeustestaukseen ja laiteohjelmistopäivityksiin.

## Usein kysytyt kysymykset (FAQ)

### Milloin kannattaa valita Zebra FX7500 mallin FX9600 sijaan?

Valitse **FX7500** myymälöihin, toimistoihin, terveydenhuollon varastokaappeihin ja kattoon asennettaviin portteihin, kun kompakti koko, edullisempi hinta, **UL 2043 Plenum** -luokitus ja tavallinen **802.3af PoE** (+30.0 dBm) ovat etusijalla. Valitse **FX9600** raskaisiin lastauslaitureihin, joissa tarvitaan 8 antenniporttia, parempaa herkkyyttä (-86 dBm vs. -82 dBm), +33.0 dBm lähtötehoa tai RS-232 PLC-liitäntää.

### Voiko FX7500 toimia täydellä teholla tavallisessa 802.3af PoE -kytkimessä?

Tavallisella **802.3af PoE** -syötöllä FX7500 tuottaa enintään **+30.0 dBm** (1 W) — mikä riittää jo saavuttamaan sallitun 2 W ERP -rajan ETSI-alueilla tavallisilla 8.5 dBiC -antenneilla ja lyhyillä kaapeleilla. Täysi **+31.5 dBm** vaatii **802.3at PoE+** -kytkimen tai ulkoisen DC-virtalähteen.

### Onko FX7500:ssa sisäänrakennettua Wi-Fiä tai RS-232-porttia?

Ei. Vakiona verkkoyhteytenä on 10/100BaseT Ethernet, eikä DB9-sarjaporttia ole. Langattomat yhteydet (Wi-Fi ja Bluetooth) voidaan lisätä tuetuilla USB-sovittimilla USB Type-A Host -porttiin.
