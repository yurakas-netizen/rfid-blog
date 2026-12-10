---
title: "Impinj R700 seeria tööstuslikud 4-pordilised RAIN RFID-lugerid (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Ettevõtteklassi lugerid (R700v1, R700v2, R720) EPC Gen2v2 ja Impinj Gen2X™ toega, Linuxipõhise servatöötluse, PoE/PoE+ toite ja kuni 1100 silti/s lugemiskiirusega."
translationKey: "impinj-r700-series-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "IPJ-R700-341 / IPJ-R700-341-B / IPJ-R720-343"
manufacturer: "Impinj"
availability: "order"
image: "/uploads/catalog/impinj-r700-series-uhf-reader/Image01_1.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "EPCglobal UHF Gen2 v2 / ISO 18000-63 ja Impinj Gen2X™ protokolli tugi"
  - "4 monostaatilist RP-TNC porti (50 Ω) · lugemiskiirus kuni 1100 silti/s"
  - "Paindlik toide: PoE (802.3af) või PoE+ (802.3at) koos LLDP läbirääkimisega"
  - "Manustatud Linux OS natiivse REST API, LLRP ja MQTT toega"
  - "Survevalu-alumiiniumkorpus, IP50 kaitseklass, MIL-STD-810G põrutus- ja vibratsioonikindlus"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Servatöötlus"
specs:
  - group: "RF-arhitektuur"
    label: "Sagedusalad"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Jaapan: 916,7–920,9"
    unit: "MHz"
  - group: "RF-arhitektuur"
    label: "Juhtiv TX-väljundvõimsus"
    value: "10 … 33 (0,25 dB samm, sõltub piirkonnast)"
    unit: "dBm"
  - group: "RF-arhitektuur"
    label: "Vastuvõtja tundlikkus"
    value: "-93 (tüüpiline CISC 90% PSR), ideaalne: -94"
    unit: "dBm"
  - group: "RF-arhitektuur"
    label: "Õhuliidese protokollid"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF-arhitektuur"
    label: "Antennipordid"
    value: "4 × monostaatiline RP-TNC (50 Ω)"
  - group: "RF-arhitektuur"
    label: "Tipplugemiskiirus"
    value: "kuni 1100"
    unit: "silti/s"
  - group: "Arvutus & Mälu"
    label: "Protsessor"
    value: "R700v1/v2: kahetuumaline 1 GHz · R720: neljatuumaline 1,4 GHz ARM"
  - group: "Arvutus & Mälu"
    label: "Mälu"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz mudelil R700v2)"
  - group: "Arvutus & Mälu"
    label: "Kohandatud rakenduste partitsioon (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Arvutus & Mälu"
    label: "Operatsioonisüsteem"
    value: "Turvaline Linux (6.6 või 5.10 tuum) Impinj Octane püsivaraga"
  - group: "Toide & Liidesed"
    label: "Võrk & Toide"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Toide & Liidesed"
    label: "USB-ühenduvus"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Toide & Liidesed"
    label: "Optoisoleeritud GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mehaanika & Keskkond"
    label: "Kaitseklass"
    value: "IP50 (survevalu-alumiinium)"
  - group: "Mehaanika & Keskkond"
    label: "Töötemperatuur"
    value: "-20 … +55 (31,5 dBm juures) / -20 … +50 (33 dBm juures)"
    unit: "°C"
  - group: "Mehaanika & Keskkond"
    label: "Mõõtmed & Kaal"
    value: "21,4 × 14,9 × 3,0 (ilma kinnitusteta) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Datasheet (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Tehniline ülevaade ja süsteemi roll

Impinj R700 seeria (R700v1, R700v2, R720) on ettevõtteklassi 4-pordilised RAIN RFID-lugerid, mis on loodud suure jõudlusega IoT-rakenduste jaoks. Ehitatud täiustatud RF-tuumadele, mis toetavad EPC Gen2v2 ja Impinj Gen2X™ protokolle, pakuvad need kuni 1100 lugemist sekundis tüüpilise vastuvõtutundlikkusega -93 dBm. Manustatud Linux OS tagab turvalise ja uuendatava keskkonna servaandmetöötluseks koos natiivse MQTT, REST API ja LLRP toega, kaotades vajaduse raske vahetarkvara järele.

## RF-lingi eelarve ja võimsuse kalibreerimine

Maksimaalne juhtiv saatevõimsus on 33 dBm (2 W) PoE+ toite korral. ETSI piirkondades on regulatiivne kiirguspiirang 2 W ERP (≈ 35,15 dBm EIRP dipooli suhtes). Kasutades 8 dBiC võimendusega ringpolarisatsiooniga antenni (efektiivne lineaarvõimendus ≈ 5,5–6 dBi), tuleb EIRP piirangute järgimiseks vähendada juhtivat võimsust ≈ 29 dBm-ni. FCC/SRRC piirkondades on lubatud täielik 33 dBm juhtiv väljund.

## Toite- ja GPIO-maatriks

| Mudel | PoE (802.3af) | PoE+ (802.3at) | Märkus |
| --- | --- | --- | --- |
| R700v1 | Toetatud (maks. 30 dBm) | Toetatud (maks. 33 dBm) | LLDP läbirääkimine |
| R700v2 | Ei ole toetatud | Nõutav (maks. 33 dBm) | Kõigis režiimides on vajalik PoE+ |
| R720 | Toetatud (maks. 20 dBm) | Toetatud (maks. 33 dBm) | LLDP läbirääkimine |

GPIO (2 IN / 3 OUT) on täielikult optoisoleeritud. Pistik: Phoenix Contact 9-pin, 3,81 mm samm. Sisendid võtavad vastu 3–30 V (Logic 1), väljundid tagavad lülitamise kuni 1,5 A (Source/Sink).

## Korduma kippuvad küsimused (KKK)

**Kas lugerit saab toita tavalise PoE (802.3af) kaudu?**
Jah, mudelite R700v1 ja R720 puhul, kuid maksimaalne saatevõimsus on piiratud (vastavalt 30 dBm ja 20 dBm). Mudel R700v2 nõuab tööks igal juhul PoE+ toidet.

**Mida pakub Impinj Gen2X™ tugi?**
See on RAIN-standardi täiustus, mis kiirendab inventuuri, suurendab lugemiskaugust ja haldab tõhusalt suuri sildikogumeid, töötades sujuvalt koos tavaliste Gen2 siltidega ilma konfliktideta.

**Kui palju seadmesisest mälu on saadaval kohandatud rakendustele?**
Kohandatud rakenduste partitsioon (CAP) pakub 256 MB mudelitel R700v1/R720 ja 768 MB mudelil R700v2, võimaldades juurutada tugevat servatöötlusloogikat otse lugeril.
