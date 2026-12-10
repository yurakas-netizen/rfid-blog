---
title: "Brady FR22 kiinteä UHF RFID -lukija (4-porttinen, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulaarinen teollinen 4-porttinen kiinteä RAIN UHF RFID -lukija, jossa +30/+33 dBm johtuva lähetysteho, jopa -84 dBm vastaanottoherkkyys, 1 000 tunnistetta/s lukunopeus, IEEE 802.3af/at PoE+, Linux Docker -ajoympäristö ja valinnainen integroitu keilaohjattu antenni."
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
priceUnit: "/ kpl"
commentsMode: "all"
math: true
highlights:
  - "4 ulkoista SMA-antenniporttia (50 Ω) sekä valinnainen integroitu ohjelmisto-ohjattu vaiheistettu antenni (FR22+1 SKU)"
  - "Johtuva TX-teho jopa +30 dBm (ETSI 865–868 MHz) ja +33 dBm (FCC 902–928 MHz) 1 dB askelin sekä 1 000 tunnistetta/s huippunopeus"
  - "Sulautettu Linux-reunatietokone, joka tukee Docker-kontteja, MQTT:tä, REST-rajapintoja, LLRP:tä ja Nordic ID NUR API:a"
  - "Joustava teollisuusvirtalähde: IEEE 802.3af PoE, IEEE 802.3at PoE+ tai laaja 12–24 VDC syöttö"
  - "Modulaarinen laajennusväylä pikakiinnitettäville 4G LTE / GPS- tai RS-232 / CAN -teollisuusliitäntämoduuleille"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-ominaisuudet"
    label: "Taajuuskaista (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-ominaisuudet"
    label: "Johtuva TX-lähtöteho"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1 dB askel"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Maksimi vastaanottoherkkyys"
    value: "-84"
    unit: "dBm"
  - group: "RF-ominaisuudet"
    label: "Huippulukunopeus"
    value: "jopa 1 000"
    unit: "tunnistetta/s"
  - group: "RF-ominaisuudet"
    label: "Ilmarajapintaprotokollat"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-ominaisuudet"
    label: "Antenniportit ja integroitu optio"
    value: "4 × SMA naaras (50 Ω) + valinnainen integroitu antenni (4+1)"
  - group: "Laskenta ja Edge-ohjelmistot"
    label: "Käyttöjärjestelmä ja kontit"
    value: "Sulautettu Linux · Docker Container Runtime · Web-hallintaliittymä"
  - group: "Laskenta ja Edge-ohjelmistot"
    label: "Isäntäintegraatioprotokollat"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Virransyöttö ja liitännät"
    label: "Verkko ja paikallisyhteydet"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Virransyöttö ja liitännät"
    label: "Virtalähdevaihtoehdot"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Virransyöttö ja liitännät"
    label: "Optoerotettu GPIO"
    value: "4 × optoerotettu IN (maks. 24 VDC) · 4 × optoerotettu OUT (maks. 24 VDC / 50 mA)"
  - group: "Virransyöttö ja liitännät"
    label: "Modulaarinen laajennusväylä"
    value: "Pikakiinnitettävät sivumoduulit 4G LTE / GPS- tai RS-232 / CAN -väylille"
  - group: "Rakenne ja ympäristö"
    label: "Kotelointiluokka"
    value: "IP20 (alumiini/polykarbonaattirunko)"
  - group: "Rakenne ja ympäristö"
    label: "Käyttölämpötila"
    value: "-20 … +55"
    unit: "°C"
  - group: "Rakenne ja ympäristö"
    label: "Mitat ja paino"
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
## Tekninen yleiskuvaus ja järjestelmärooli

**Brady FR22** (kehitetty teolliselle Nordic ID NUR2 -alustalle) on kompakti, modulaarinen kiinteä RAIN UHF RFID -lukija älykkäille tuotantolinjoille, automatisoiduille varastoporteille, myymälöiden takatiloihin ja räätälöityihin teollisuuskioskeihin. Vain **180 × 125 × 29 mm** kokoisena ja **430 g** painoisena se yhdistää **1 000 tunnistetta/s** Gen2v2 RF -moottorin avoimeen **sulautettuun Linux**-tietokoneeseen, joka pystyy ajamaan räätälöityjä **Docker**-kontteja suoraan reunalla.

Saatavilla sekä vakiona **4-porttisena (`FR22`)** että **4+1 (`FR22+1`)**-versiona integroidulla, ohjelmisto-ohjatulla vaiheistetulla antennilla, lukija tarjoaa myös valmistajakohtaisen sivulaajennusväylän **4G LTE / GPS**- tai **RS-232 / CAN**-moduulien napsauttamiseksi paikalleen ilman ulkoisia yhdyskäytäviä.

## RF-linkkibudjetti ja SMA-liitinarkkitehtuuri

Toisin kuin useimmat pohjoisamerikkalaiset kiinteät lukijat, jotka käyttävät RP-TNC-liittimiä, Brady FR22:ssa on **4 × SMA naaras (50 Ω)** -koaksiaaliportit—mikä edellyttää SMA–RP-TNC- tai SMA–N-välikaapeleita tavanomaisten kolmannen osapuolen paneeliantennien kanssa. ETSI EN 302 208 -standardin mukaan (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) johtuva TX-teho $P_{\text{TX}}$ sovitetaan syöttöjohdon vaimennukseen $L_{\text{cable}}$ ja ympyräantennin vahvistukseen $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-porttiviritys:** Käytettäessä 3 m LMR-240 -välijohtoa ($L_{\text{cable}} \approx 0.72\text{ dB}$ taajuudella 866 MHz) ja $8.5\text{ dBiC}$ ympyräpolarisoitua antennia ($\approx 5.5\text{ dBi}$ tehollinen lineaarinen vahvistus), FR22:n maksimi **+30,0 dBm (1 W)** ETSI-lähtö tuottaa $\approx 34.8\text{ dBm EIRP}$—saavuttaen aivan sallitun 2 W ERP -rajan tavallisella **IEEE 802.3af PoE**:lla.
* **FR22+1 integroitu antennioptio:** Yhdistää neljä ulkoista SMA-porttia sisäänrakennettuun ohjelmisto-ohjattuun monielementtiantenniin, mahdollistaen oviaukon kattopeiton yhdellä yksiköllä sivujen vyöhykeantennien rinnalla.

## Virransyöttö-, verkko-, GPIO- ja laajennusmatriisi

FR22 yhdistää langallisen Ethernetin, natiivit langattomat radiot, teollisen optoerotetun I/O:n ja pikakiinnitettävän laitteistolaajennuksen matalaprofiiliseen runkoon:

| Liitäntä / Alijärjestelmä | Tekninen määritys | Teollinen integraatiorooli |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Yhden kaapelin data ja virta (PoE+ suositeltu laajennusmoduuleilla) |
| **Lisä-DC-virransyöttö** | 12 … 24 VDC teollisuusliitintulo | Suora kytkentä 12 V / 24 V PLC-keskuksiin tai AGV/trukkijärjestelmiin |
| **Natiivi langaton** | Sisäänrakennettu Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Kaapeliton asennus paikkoihin ilman Ethernet-kaapelointia |
| **Optoerotettu GPIO** | 4 × Digital IN (maks. 24 VDC) · 4 × Digital OUT (maks. 24 VDC / 50 mA) | Valoverhot, induktiosilmukat, LED-merkkivalot, PLC-lukitukset |
| **Sivulaajennusväylä** | Pikakiinnitettävä modulaarinen laiteväylä | Lisää valinnaisen **4G LTE + GNSS** -mobiiliyhteyden tai **RS-232 / CAN** -sarjaportit |

*Ympäristöhuomautus:* Perusmallin FR22 suojausluokka on **IP20**, tarkoitettu sisäkattoihin, myymälävarastoihin tai NEMA/IP65-suojattuihin sähkökaappeihin.

## Edge-laskenta ja ohjelmistoekosysteemi

1. **Docker-konttiajoympäristö:** Integraattorit voivat ajaa mukautettuja Python-, Node.js-, C++- tai Go-mikropalveluja suoraan eristetyissä Docker-konteissa lukijalla—suorittaen paikallista EPC-suodatusta, suunnan päättelyä ja ERP/WMS-tietokantakirjoituksia.
2. **Natiivit IoT- ja teollisuusprotokollat:** Sisäänrakennettu Web UI tukee julkaisua **MQTT**-välittäjälle, **HTTP/REST**-webhookeja, **EPCglobal LLRP**:tä sekä **Nordic ID NUR API**:a ilman ulkoista väliohjelmistoa.
3. **Laitehallinta:** Yhteensopiva **Brady / Nordic ID RADEA** -pilvihallinnan kanssa etätelemetriaa, varmenteiden kiertoa ja OTA-laiteohjelmistopäivityksiä varten.

## Usein kysytyt kysymykset (FAQ)

### Millaisia antennikaapeleita Brady FR22 tarvitsee?

Brady FR22 käyttää RP-TNC:n sijaan **SMA naaras** RF-liittimiä. Kun kytket tavanomaisia kaupallisia UHF RFID -paneeliantenneja (joissa on yleensä RP-TNC naaras- tai N-tyypin naarasliitin), valitse koaksiaalikaapelit, joissa on lukijan päässä **SMA uros** -liitin.

### Milloin IEEE 802.3at (PoE+) vaaditaan tavallisen 802.3af PoE:n sijaan?

Peruslukija FR22 toimii täydellä RF-teholla tavallisella **IEEE 802.3af PoE**:lla. Jos kuitenkin kytket enemmän virtaa kuluttavia sivulaajennusmoduuleja (kuten **4G LTE -mobiilimodeemin**) tai syötät virtaa ulkoisille antureille lukijasta, tarvitaan **IEEE 802.3at PoE+** (tai ulkoinen 12–24 VDC -virtalähde).

### Miten Brady FR22 vertautuu Impinj R700:aan?

Molemmat lukijat ajavat sulautettua Linuxia omilla sovelluksilla, MQTT/REST-rajapinnoilla ja LLRP:llä. **Impinj R700** tarjoaa paremman **-92/-93 dBm** vastaanottoherkkyyden, Impinj Gen2X -tuen, Gigabit Ethernetin ja IP50-suojauksen nopeille lastausporteille. **Brady FR22** loistaa modulaarisuudessa—tarjoten natiivit **Docker**-kontit, sisäisen **Wi-Fi/Bluetoothin**, **4G LTE / CAN** -laajennusmoduulit ja **SMA**-liittimet kompaktimmassa koossa.
