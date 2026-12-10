---
title: "Brady FR22 statsionaarne UHF RFID-luger (4 porti, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulaarne tööstuslik 4-pordiline statsionaarne RAIN UHF RFID-luger juhtiva TX-võimsusega +30/+33 dBm, vastuvõtutundlikkusega kuni -84 dBm, lugemiskiirusega 1000 silti/s, IEEE 802.3af/at PoE+, Linux Dockeri töökeskkonna ja valikulise integreeritud kiirejuhitava antenniga."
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
priceUnit: "/ tk"
commentsMode: "all"
math: true
highlights:
  - "4 välist SMA-antenniporti (50 Ω) koos valikulise integreeritud tarkvaraliselt juhitava faasantenniga (FR22+1 versioon)"
  - "Juhtiv TX-võimsus kuni +30 dBm (ETSI 865–868 MHz) ja +33 dBm (FCC 902–928 MHz) 1 dB sammuga, tipplugemiskiirus 1000 silti/s"
  - "Manustatud Linuxi servaarvuti, mis toetab Dockeri konteinereid, MQTT-d, REST API-sid, LLRP-d ja Nordic ID NUR API-t"
  - "Paindlik tööstuslik toide: IEEE 802.3af PoE, IEEE 802.3at PoE+ või laia vahemikuga 12–24 VDC toide"
  - "Modulaarne laiendussiin külgeühendatavate 4G LTE / GPS-mobiilside või RS-232 / CAN tööstusliidese moodulite jaoks"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF-arhitektuur"
    label: "Sagedusala (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF-arhitektuur"
    label: "Juhtiv TX-väljundvõimsus"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1 dB samm"
    unit: "dBm"
  - group: "RF-arhitektuur"
    label: "Maks. vastuvõtutundlikkus"
    value: "-84"
    unit: "dBm"
  - group: "RF-arhitektuur"
    label: "Tipplugemiskiirus"
    value: "kuni 1000"
    unit: "silti/s"
  - group: "RF-arhitektuur"
    label: "Õhuliidese protokollid"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-arhitektuur"
    label: "Antennipordid & Integreeritud valik"
    value: "4 × SMA pesa (50 Ω) + valikuline integreeritud antenn (4+1)"
  - group: "Arvutus & Servatarkvara"
    label: "Operatsioonisüsteem & Konteinerid"
    value: "Manustatud Linux · Dockeri konteinerite töökeskkond · Veebihaldusliides"
  - group: "Arvutus & Servatarkvara"
    label: "Hosti integratsiooniprotokollid"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Toide & Liidesed"
    label: "Võrgu- & Kohalik ühenduvus"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Toide & Liidesed"
    label: "Toitevalikud"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Toide & Liidesed"
    label: "Optoisoleeritud GPIO"
    value: "4 × optoisoleeritud IN (maks. 24 VDC) · 4 × optoisoleeritud OUT (maks. 24 VDC / 50 mA)"
  - group: "Toide & Liidesed"
    label: "Modulaarne laiendussiin"
    value: "Külgeühendatavad moodulid 4G LTE / GPS või RS-232 / CAN-siini jaoks"
  - group: "Mehaanika & Keskkond"
    label: "Kaitseklass"
    value: "IP20 (alumiiniumist/polükarbonaadist põhikorpus)"
  - group: "Mehaanika & Keskkond"
    label: "Töötemperatuur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mehaanika & Keskkond"
    label: "Mõõtmed & Kaal"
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
## Tehniline ülevaade ja süsteemi roll

**Brady FR22** (arendatud Nordic ID NUR2 tööstusplatvormil) on kompaktne ja modulaarne statsionaarne RAIN UHF RFID-luger, mis on loodud nutikatele tootmisliinidele, automatiseeritud laoportaalidele, jaekaubanduse tagaruumidesse ning eritellimusel tööstuskioskitesse. Vaid **180 × 125 × 29 mm** mõõtmete ja **430 g** kaalu juures ühendab see **1000 silti/s** Gen2v2 RF-mootori avatud **manustatud Linuxi** arvutiga, mis suudab käitada kohandatud **Dockeri** konteinereid otse võrguserval.

Luger on saadaval nii standardse **4-pordilise (`FR22`)** konfiguratsioonina kui ka **4+1 (`FR22+1`)** versioonina integreeritud tarkvaraliselt juhitava faasantenniga ning pakub patenteeritud külgmist laiendussiini **4G LTE / GPS** või **RS-232 / CAN** moodulite lisamiseks ilma väliste lüüsideta.

## RF-lingi eelarve ja SMA-ühenduste arhitektuur

Erinevalt enamikust Põhja-Ameerika statsionaarsetest lugeritest, mis kasutavad RP-TNC-pesasid, kasutab Brady FR22 **4 × SMA pesa (50 Ω)** koaksiaalporte — mis nõuavad standardsete kolmanda osapoole paneelantennide ühendamisel SMA–RP-TNC või SMA–N adapterkaableid. Vastavalt ETSI EN 302 208 nõuetele (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) tuleb juhtivat TX-võimsust $P_{\text{TX}}$ kalibreerida kaablikao $L_{\text{cable}}$ ja ringpolarisatsiooniga antenni võimenduse $G_{\text{ant}}$ alusel:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI portaali häälestus:** 3 m pikkuse LMR-240 ühenduskaabli ($L_{\text{cable}} \approx 0.72\text{ dB}$ sagedusel 866 MHz) ja $8.5\text{ dBiC}$ ringpolarisatsiooniga antenni ($\approx 5.5\text{ dBi}$ efektiivne lineaarvõimendus) korral tagab FR22 maksimaalne ETSI väljund **+30.0 dBm (1 W)** $\approx 34.8\text{ dBm EIRP}$ — ulatudes standardse **IEEE 802.3af PoE** toitel täpselt seadusliku 2 W ERP piirini.
* **FR22+1 integreeritud antenni valik:** Ühendab neli välist SMA-porti sisseehitatud tarkvaraliselt juhitava mitmeelemendilise antenniga, võimaldades üheaegset ukseava katvust koos külgmiste tsooniantennidega.

## Toite-, võrgu-, GPIO- ja modulaarse laienduse maatriks

FR22 koondab kaabel-Etherneti, sisseehitatud raadiod, tööstusliku optoisoleeritud I/O ja külgeühendatava riistvaralaienduse ühte madala profiiliga korpusesse:

| Liides / Alamsüsteem | Tehniline spetsifikatsioon | Tööstuslik integratsiooniroll |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Ühe kaabliga hostiandmeside ja toide (laiendusmoodulitega soovitatav PoE+) |
| **Abialalisvoolu toide** | 12 … 24 VDC tööstuslik klemmisisend | Otseühendus 12 V / 24 V PLC-kilpide või AGV/tõstukisiinidega |
| **Sisseehitatud juhtmevaba** | Integreeritud Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Juhtmevaba paigaldus kohtades, kus Etherneti kaabeldus puudub |
| **Optoisoleeritud GPIO** | 4 × digitaalne IN (maks. 24 VDC) · 4 × digitaalne OUT (maks. 24 VDC / 50 mA) | Fotoelektrilised valgusbarjäärid, induktiivsilmused, signaaltornid, PLC-blokeeringud |
| **Külgmine laiendussiin** | Külgeühendatav modulaarne riistvaraliides | Lisab valikulise **4G LTE + GNSS** mobiilside või **RS-232 / CAN** jadapordid |

*Keskkonnamärkus:* Põhiseadmel FR22 on **IP20** kaitseklass, mis on mõeldud siseruumide lagedele, tagaruumidesse või NEMA/IP65 elektrikilpidesse paigaldamiseks.

## Servaarvutus ja tarkvara ökosüsteem

1. **Dockeri konteinerite töökeskkond:** Integraatorid saavad paigaldada kohandatud Pythoni, Node.js, C++ või Go mikroteenuseid otse lugeri isoleeritud Dockeri konteineritesse — teostades kohalikku EPC-filtreerimist, suunatuvastust ja ERP/WMS-andmebaasi kirjutamist.
2. **Sisseehitatud IoT- ja tööstusprotokollid:** Veebiliides toetab **MQTT** maaklerile edastamist, **HTTP/REST** veebihaake, **EPCglobal LLRP**-d ja **Nordic ID NUR API**-t ilma välise vahetarkvarata.
3. **Seadmepargi haldus:** Ühildub **Brady / Nordic ID RADEA** pilvehaldusega kaugtelemeetria, sertifikaatide uuendamise ja OTA-püsivara uuenduste jaoks.

## Korduma kippuvad küsimused (KKK)

### Milliseid antennikaableid on Brady FR22 jaoks vaja?

Brady FR22 kasutab RP-TNC asemel **SMA pesa (Female)** RF-ühendusi. Standardsete kaubanduslike UHF RFID paneelantennide (tavaliselt RP-TNC Female või N-Type Female) ühendamisel valige koaksiaalkaablid, mille lugeripoolses otsas on **SMA Male** pistik.

### Millal on tavalise 802.3af PoE asemel vaja IEEE 802.3at (PoE+) toidet?

Põhiversioon FR22 töötab täis-RF-väljundvõimsusel tavalise **IEEE 802.3af PoE** kaudu. Kui aga ühendate suurema energiatarbega külgmised laiendusmoodulid (näiteks **4G LTE mobiilmodem**) või toidate lugeri kaudu väliseid andureid, on võimsusvaru tagamiseks vajalik **IEEE 802.3at PoE+** (või väline 12–24 VDC toide).

### Kuidas erineb Brady FR22 mudelist Impinj R700?

Mõlemad lugerid käitavad manustatud Linuxit kohandatud rakenduste majutuse, MQTT/REST API-de ja LLRP toega. **Impinj R700** pakub paremat **-92/-93 dBm** vastuvõtutundlikkust, Impinj Gen2X tuge, Gigabit Ethernetti ja IP50 kaitseklassi kiiretele laadimistunnelitele. **Brady FR22** paistab silma modulaarse paindlikkusega — pakkudes sisseehitatud **Dockeri** konteinereid, integreeritud **Wi-Fi/Bluetoothi**, lisatavaid **4G LTE / CAN** laiendusmooduleid ja **SMA**-ühendusi väiksema jalajäljega.
