---
title: "CAEN Proton tööstuslik 4-pordiline UHF RFID-luger (mudel R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Vastupidav 4-pordiline statsionaarne RAIN UHF RFID-luger IP65 alumiiniumkorpuses, juhtiva TX-võimsusega +31,5 dBm (ETSI), -84 dBm tundlikkusega, PoE või 9–36 VDC tööstustoite, RS-232 ja manustatud Debian Linuxiga."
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
priceUnit: "/ tk"
commentsMode: "all"
math: true
highlights:
  - "4 monostaatilist RP-TNC antenniporti (50 Ω), mis annavad ETSI sagedusalas kuni +31,5 dBm (1,4 W) juhtivat TX-võimsust"
  - "Vastupidav survevalu-alumiiniumkorpus IP65 kaitseklassiga tolmustele ladudele, pesutsoonidele ja karmidele tootmispindadele"
  - "Laia vahemikuga tööstuslik DC-sisend (9–36 VDC) koos IEEE 802.3af PoE-ga tõstukitele või PLC-kilpidesse integreerimiseks"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) protsessor manustatud Debian Linuxi, sisemise skriptimise ja Java toega"
  - "8 optoisoleeritud GPIO liini (4 IN / 4 OUT) ning RS-232 jadaport otseseks PLC ja automaatikaliinide juhtimiseks"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Tööstusportaal"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF-omadused"
    label: "Sagedusala (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-omadused"
    label: "Juhtiv TX-väljundvõimsus"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF-omadused"
    label: "Maks. vastuvõtutundlikkus"
    value: "-84"
    unit: "dBm"
  - group: "RF-omadused"
    label: "Õhuliidese protokollid"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF-omadused"
    label: "Antennipordid"
    value: "4 × RP-TNC pesa (50 Ω)"
  - group: "Arvutus & Tarkvara"
    label: "Protsessor & Mälu"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Arvutus & Tarkvara"
    label: "Operatsioonisüsteem & Rakendused"
    value: "Manustatud Debian Linux · Sisseehitatud skriptimismootor · Java tugi"
  - group: "Arvutus & Tarkvara"
    label: "Hosti integratsiooniprotokollid"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Veebiliides"
  - group: "Toide & Liidesed"
    label: "Võrgu- & Jadaliidesed"
    value: "10/100/1000Base-T Ethernet · RS-232 jadaport · USB 2.0 Host"
  - group: "Toide & Liidesed"
    label: "Toitevalikud"
    value: "IEEE 802.3af PoE (maks. 12,95 W) või 9 … 36 VDC (maks. 12 W)"
  - group: "Toide & Liidesed"
    label: "Optoisoleeritud GPIO"
    value: "4 × optoisoleeritud IN · 4 × optoisoleeritud OUT (maks. 500 mA)"
  - group: "Füüsika & Keskkond"
    label: "Kaitseklass"
    value: "IP65 (tolmukindel ja veejoakindel alumiiniumkorpus)"
  - group: "Füüsika & Keskkond"
    label: "Töötemperatuur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Füüsika & Keskkond"
    label: "Mõõtmed & Kaal"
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
## Tehniline ülevaade ja süsteemi roll

**CAEN Proton (mudel R4320P)** on CAEN RFID-i statsionaarsete lugerite lipulaev — vastupidav 4-pordiline RAIN UHF RFID-luger, mis on loodud spetsiaalselt karmidele tootmispindadele, avatud laadimisrampidele, konveieritunnelitele ja sõidukitele/tõstukitele paigaldatud lugemisjaamadele. Jagades mudeliga Quattro (R4321P) sama töökindlat **ARM9 @ 400 MHz** Debian Linuxi arvutituuma, ümbritseb Proton elektroonika tugeva **IP65 kaitseklassiga** alumiiniumkorpusega, mis talub tolmutorme, veepritsmeid ja töötemperatuure kuni **-20 °C**.

Lisaks keskkonnakindlusele laiendab Proton tööstusautomaatika liideseid — kahekordistades optoisoleeritud I/O-de arvu **4 sisendile / 4 väljundile**, lisades natiivse **RS-232** jadapordi vanemate PLC-dega ühendamiseks ja toetades laia **9 kuni 36 VDC** sisendpinget koos standardse **IEEE 802.3af PoE**-ga.

## RF-lingi eelarve ja portaali kalibreerimine

Andes ETSI piirkondades kuni **+31,5 dBm (1,4 W)** juhtivat väljundvõimsust (+30,0 dBm FCC) ja **-84 dBm** vastuvõtutundlikkust koos Gen2 Dense Reader Mode (DRM) filtreerimisega, toetab Proton pikki koaksiaalkaableid üle laiade laadimisportaalide:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Laia laadimisportaali seadistus:** ETSI EN 302 208 (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) alusel võimaldab 6 m LMR-240 koaksiaalkaabli ($L_{\text{cable}} \approx 1.45\text{ dB}$ sagedusel 866 MHz) ja $8.5\text{ dBiC}$ ringpolarisatsiooniga paneelantenni ($\approx 5.5\text{ dBi}$ efektiivne lineaarvõimendus) kombineerimine seadistada $P_{\text{TX}} = +31.0\text{ dBm}$, et saavutada maksimaalne lubatud ERP üle standardse 3,5 m laadimisukse mõlema külje.
* **4-pordiline antenni multipleksimine:** Kõiki nelja RP-TNC pesa saab püsivaras sõltumatult ajastada kohandatud ooteaegade, RF-võimsustasemete ja Gen2 seansiprofiilidega (S0–S3), et vältida tsoonidevahelisi soovimatuid lugemisi.

## Tööstusliku toite-, jada- ja optoisoleeritud GPIO-maatriks

Mõeldud otseühenduseks tehasepõranda andurite, signaaltulede ja programmeeritavate kontrolleritega ilma väliste I/O-laiendusmooduliteta:

| Liides | Spetsifikatsioon | Tööstuslik integratsiooniroll |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit võrguselgroog ja ühe kaabliga PoE toide |
| **Laia vahemiku DC-sisend** | 9 … 36 VDC (maks. 12 W) | Otseühendus 12 V / 24 V tõstukiakude või PLC toitesiinidega |
| **GPI (4 sisendit)** | Optoisoleeritud digitaalsisendid | Kahekiirelised suunafotosilmad, induktiivsilmused, laadimislülitid |
| **GPO (4 väljundit)** | Optoisoleeritud pooljuhtreleed (maks. 500 mA) | Go/No-Go signaaltornid, pneumaatilised suunajad, helisireenid |
| **RS-232 jadaport** | Tööstuslik jadaliides | Otsene ASCII/Easy2Read side pärand-PLC-de ja autokaaludega |
| **USB 2.0 Host** | USB Type-A hostiport | Toetatud Wi-Fi/mobiilside adapterid, vöötkoodiskannerid või kohalik USB-logimine |

## Servaarvutus ja tarkvara ökosüsteem

1. **Manustatud Debian Linux & pardaskriptimine:** Käitab täielikku Linuxi OS-i 256 MB Flash / 128 MB RAM-i peal koos integreeritud skriptimismootori ja Java töökeskkonnaga — võimaldades teostada sildifiltreerimist, suunaloogikat ja HTTP/TCP edastust otse lugeril võrgukatkestuste ajal.
2. **CAEN Easy2Read protokoll & SDK-d:** Ühtne API C, C#, Java ja Pythoni jaoks, tagades 100% koodiühilduvuse CAENi Quattro, Lepton4, Hex ja Proton riistvaraperedes.
3. **Veebikonfiguraator & LLRP:** Brauseripõhine seadistus RF-profiilidele, antenniajastusele ja GPIO-päästikutele koos standardse EPCglobal LLRP toega kolmanda osapoole WMS-vahetarkvara jaoks.

## Korduma kippuvad küsimused (KKK)

### Mis on peamised erinevused CAEN Proton (R4320P) ja Quattro (R4321P) vahel?

Kuigi mõlemad jagavad sama RF-jõudlust (+31,5 dBm juhtiv, -84 dBm tundlikkus) ja ARM9 Debian Linux protsessorit, tõstab **Proton (R4320P)** keskkonnakaitse IP30-lt **IP65**-le, laiendab alumist töötemperatuuri -10 °C-lt **-20 °C**-ni, kahekordistab GPIO 2-in/2-out pealt **4-in/4-out** peale, lisab **RS-232** pordi ning toetab laia **9–36 VDC** toidet fikseeritud 5 VDC asemel.

### Kas CAEN Protoni saab paigaldada otse tõstukile või AGV-le?

Jah. Selle **9–36 VDC** laia vahemikuga toitesisend ühendub otse 12 V või 24 V sõiduki elektrisüsteemidega ilma väliste DC-DC pingemuunduriteta, samal ajal kui **IP65** alumiiniumkorpus kaitseb vibratsiooni, tolmu ja välisõhu mõjude eest.

### Kas Proton toetab täit +31,5 dBm väljundvõimsust tavalise PoE kaudu?

Jah. Nagu Quattro ja Lepton4, saavutab Proton täieliku **+31,5 dBm (1,4 W)** juhtiva väljundvõimsuse tavalise **IEEE 802.3af PoE** (maks. 12,95 W) abil, ilma et oleks vaja 802.3at PoE+ lülitit.
