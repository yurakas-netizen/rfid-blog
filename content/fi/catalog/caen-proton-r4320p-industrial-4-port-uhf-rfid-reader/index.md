---
title: "CAEN Proton teollinen 4-porttinen UHF RFID -lukija (malli R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Kestävä 4-porttinen kiinteä RAIN UHF RFID -lukija IP65-alumiinikotelossa, jossa +31,5 dBm johtuva TX-teho (ETSI), -84 dBm herkkyys, PoE tai 9–36 VDC teollisuusvirta, RS-232 ja sulautettu Debian Linux."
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
priceUnit: "/ kpl"
commentsMode: "all"
math: true
highlights:
  - "4 monostaattista RP-TNC-antenniporttia (50 Ω), jotka tuottavat jopa +31,5 dBm (1,4 W) johtuvan TX-tehon ETSI-kaistoilla"
  - "Kestävä painevalettu alumiinirunko IP65-tiivistyksellä pölyisiin varastoihin, pesutiloihin ja vaativiin tehdastiloihin"
  - "Laaja teollinen DC-syöttö (9–36 VDC) IEEE 802.3af PoE:n rinnalla trukki- tai PLC-kaappiasennuksiin"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) -suoritin sulautetulla Debian Linuxilla, sisäisellä skriptauksella ja Java-tuella"
  - "8 optisesti erotettua GPIO-linjaa (4 IN / 4 OUT) sekä RS-232-sarjaportti suoraan PLC- ja automaatiolinjaohjaukseen"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Teollisuusportti"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-ominaisuudet"
    label: "Taajuuskaista (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-ominaisuudet"
    label: "Johtuva TX-lähtöteho"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Maksimi vastaanottoherkkyys"
    value: "-84"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Ilmarajapintaprotokollat"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-ominaisuudet"
    label: "Antenniportit"
    value: "4 × RP-TNC naaras (50 Ω)"
  - group: "Laskenta ja ohjelmistot"
    label: "Suoritin ja muisti"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 Mt RAM · 256 Mt Flash"
  - group: "Laskenta ja ohjelmistot"
    label: "Käyttöjärjestelmä ja omat sovellukset"
    value: "Sulautettu Debian Linux · Sisäänrakennettu skriptimoottori · Java-tuki"
  - group: "Laskenta ja ohjelmistot"
    label: "Isäntäintegraatioprotokollat"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Web UI"
  - group: "Virransyöttö ja liitännät"
    label: "Verkko- ja sarjaliitännät"
    value: "10/100/1000Base-T Ethernet · RS-232 sarja · USB 2.0 Host"
  - group: "Virransyöttö ja liitännät"
    label: "Virtalähdevaihtoehdot"
    value: "IEEE 802.3af PoE (maks. 12,95 W) tai 9 … 36 VDC (maks. 12 W)"
  - group: "Virransyöttö ja liitännät"
    label: "Optoerotettu GPIO"
    value: "4 × optoerotettu IN · 4 × optoerotettu OUT (maks. 500 mA)"
  - group: "Rakenne ja ympäristö"
    label: "Kotelointiluokka"
    value: "IP65 (pölytiivis ja vesisuihkun kestävä alumiinikotelo)"
  - group: "Rakenne ja ympäristö"
    label: "Käyttölämpötila"
    value: "-20 … +55"
    unit: "°C"
  - group: "Rakenne ja ympäristö"
    label: "Mitat ja paino"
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
## Tekninen yleiskuvaus ja järjestelmärooli

**CAEN Proton (malli R4320P)** on CAEN RFIDin kiinteän malliston lippulaivatason kestävä 4-porttinen RAIN UHF RFID -lukija, joka on suunniteltu vaativiin tehdashalleihin, avoimiin lastauslaitureihin, kuljetintunneleihin sekä ajoneuvo- ja trukkiasennettuihin lukupisteisiin. Se jakaa Quattron (R4321P) hyväksi todetun **ARM9 @ 400 MHz** Debian Linux -laskentaytimen, mutta sulkee elektroniikan vahvaan **IP65-luokiteltuun** alumiinirunkoon, joka kestää pölyä, vesipesuja ja käyttölämpötiloja aina **-20 °C**:een asti.

Ympäristösuojauksen lisäksi Proton laajentaa teollisuusautomaatioliitäntöjä—kaksinkertaistaen optoerotetun I/O-määrän **4 tuloon / 4 lähtöön**, lisäten natiivin **RS-232**-sarjaportin vanhempien PLC-laitteiden liittämiseen ja hyväksyen laajan **9–36 VDC**-syötön tavallisen **IEEE 802.3af PoE**:n ohella.

## RF-linkkibudjetti ja porttikalibrointi

Tarjoten jopa **+31,5 dBm (1,4 W)** johtuvan lähtötehon ETSI-alueilla (+30,0 dBm FCC) ja **-84 dBm** vastaanottoherkkyyden Gen2 Dense Reader Mode (DRM) -suodatuksella Proton tukee pitkiä koaksiaalivetoja leveissä lastausporteissa:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Leveän lastausportin mitoitus:** ETSI EN 302 208 -standardin mukaan (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) 6 m LMR-240 -koaksiaalikaapelin ($L_{\text{cable}} \approx 1.45\text{ dB}$ taajuudella 866 MHz) ja $8.5\text{ dBiC}$ ympyräpolarisoidun paneeliantennin ($\approx 5.5\text{ dBi}$ tehollinen lineaarinen vahvistus) yhdistelmällä voidaan asettaa $P_{\text{TX}} = +31.0\text{ dBm}$, jolloin saavutetaan maksimaalinen sallittu ERP normaalin 3,5 m lastausoven molemmin puolin.
* **4-porttinen antennimultipleksaus:** Kaikki neljä RP-TNC naarasporttia voidaan ajastaa laiteohjelmistossa itsenäisesti omilla lukuajoilla, RF-tehotasoilla ja Gen2-istuntoprofiileilla (S0–S3) vyöhykkeiden välisten harhalukujen estämiseksi.

## Teollisuusvirta-, sarja- ja optoerotettu GPIO-matriisi

Suunniteltu kytkettäväksi suoraan tehdastason antureihin, liikennevaloihin ja ohjelmoitaviin logiikkoihin ilman ulkoisia I/O-laajennusmoduuleja:

| Liitäntä | Määritys | Teollinen integraatiorooli |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabitin verkkoyhteys ja yhden kaapelin PoE-virta |
| **Laaja DC-tulo** | 9 … 36 VDC (maks. 12 W) | Suora liitäntä 12 V / 24 V trukkiakkuihin tai PLC-kiskoihin |
| **GPI (4 tuloa)** | Optisesti erotetut digitaalitulo | Kaksoissuuntavalokennot, induktiosilmukat, ovikytkimet |
| **GPO (4 lähtöä)** | Optoerotetut puolijohdereleet (maks. 500 mA) | Go/No-Go merkkivalot, pneumaattiset jakajat, äänimerkit |
| **RS-232 sarjaportti** | Teollinen sarjaliitäntä | Suora ASCII/Easy2Read-yhteys vanhoihin PLC-ohjaimiin ja vaakoihin |
| **USB 2.0 Host** | USB Type-A -isäntäportti | Hyväksytyt Wi-Fi/mobiilidonglet, viivakoodilukijat tai paikallinen USB-loki |

## Edge-laskenta ja ohjelmistoekosysteemi

1. **Sulautettu Debian Linux & paikallinen skriptaus:** Ajaa täyttä Linux-käyttöjärjestelmää 256 Mt Flash- ja 128 Mt RAM -muistilla integroidulla skriptimoottorilla ja Java-ajoympäristöllä—mahdollistaen tunnisteiden suodatuksen, suuntalogiikan ja HTTP/TCP-välityksen suoraan lukijassa verkkokatkosten aikana.
2. **CAEN Easy2Read -protokolla & SDK:t:** Yhtenäinen rajapinta C-, C#-, Java- ja Python-kielille taaten 100 % koodiyhteensopivuuden CAENin Quattro-, Lepton4-, Hex- ja Proton-mallistojen välillä.
3. **Web-konfiguraattori & LLRP:** Selainpohjainen asetustyökalu RF-profiileille, antenniajastuksille ja GPIO-ehdoille sekä standardi EPCglobal LLRP -tuki kolmannen osapuolen WMS-väliohjelmistoille.

## Usein kysytyt kysymykset (FAQ)

### Mitkä ovat tärkeimmät erot CAEN Protonin (R4320P) ja Quattron (R4321P) välillä?

Vaikka molemmat jakavat saman RF-suorituskyvyn (+31,5 dBm johtuva, -84 dBm herkkyys) ja ARM9 Debian Linux -suorittimen, **Proton (R4320P)** nostaa kotelointiluokan IP30:stä **IP65**:een, laajentaa alimman käyttölämpötilan -10 °C:sta **-20 °C**:een, kaksinkertaistaa GPIO:n 2-in/2-out -tasosta **4-in/4-out** -tasoon, lisää **RS-232**-portin ja tukee laajaa **9–36 VDC** -virransyöttöä kiinteän 5 VDC:n sijaan.

### Voiko CAEN Protonin asentaa suoraan haarukkatrukkiin tai AGV:hen?

Kyllä. Sen laaja **9–36 VDC** -tulo kytkeytyy suoraan 12 V tai 24 V ajoneuvosähköjärjestelmiin ilman ulkoisia DC-DC-muuntimia, ja **IP65**-alumiinikotelo suojaa tärinältä, pölyltä ja ulkosäältä.

### Tukeeko Proton täyttä +31,5 dBm lähtötehoa tavallisella PoE-syötöllä?

Kyllä. Quattron ja Lepton4:n tavoin Proton saavuttaa täyden **+31,5 dBm (1,4 W)** johtuvan lähtötehon tavallisella **IEEE 802.3af PoE**:lla (maks. 12,95 W) ilman 802.3at PoE+ -kytkimen tarvetta.
