---
title: "Cititor UHF RFID multifuncțional CAEN Hex (Model R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Cititor RAIN UHF RFID multifuncțional de birou și perete cu antenă integrată cu polarizare circulară, port extern RP-TNC, afișaj OLED, conectivitate PoE/USB și GPIO optoizolat."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ buc."
commentsMode: "all"
math: true
highlights:
  - "Antenă integrată cu polarizare circulară asociată cu 1 port extern RP-TNC pentru extinderea acoperirii"
  - "Putere RF programabilă între 8 dBm și 25 dBm ERP (ETSI) / 8,5 dBm și 25,5 dBm ERP (FCC) în pași de 1 dB"
  - "Conectivitate duală la host: Ethernet 10/100Base-T cu IEEE 802.3af PoE și USB 2.0 Hi-Speed"
  - "Afișaj OLED monocrom de stare integrat, tastatură, senzor de proximitate, LED-uri multicolore și buzzer"
  - "4 linii GPIO izolate optic (2 IN / 2 OUT) pentru senzori externi de declanșare și relee de semnalizare"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Cititor Integrat"
  - "PoE"
  - "Birou și Perete"
specs:
  - group: "Caracteristici RF"
    label: "Bandă de frecvență (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caracteristici RF"
    label: "Putere de ieșire RF radiată"
    value: "8 … 25 (ETSI) / 8,5 … 25,5 (FCC)"
    unit: "dBm ERP"
  - group: "Caracteristici RF"
    label: "Antene"
    value: "Polarizare circulară integrată + 1 × RP-TNC Mamă extern"
  - group: "Caracteristici RF"
    label: "Protocoale interfață aeriană"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Calcul și interfață utilizator"
    label: "Protocoale de integrare host"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Emulare tastatură"
  - group: "Calcul și interfață utilizator"
    label: "Feedback local pentru operator"
    value: "Afișaj OLED · Tastatură · Senzor de proximitate · 4 LED-uri de stare · Buzzer"
  - group: "Alimentare și interfețe"
    label: "Interfețe de rețea și USB"
    value: "Ethernet (RJ45) cu IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Alimentare și interfețe"
    label: "Opțiuni de alimentare"
    value: "IEEE 802.3af PoE sau 5 VDC prin USB / Sursă externă"
  - group: "Alimentare și interfețe"
    label: "GPIO optoizolat"
    value: "2 × IN optoizolate · 2 × OUT optoizolate"
  - group: "Fizic și mediu"
    label: "Grad de protecție"
    value: "IP30"
  - group: "Fizic și mediu"
    label: "Temperatură de operare"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fizic și mediu"
    label: "Dimensiuni și greutate"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Prezentare inginerească și rol în sistem

**CAEN Hex (Model R1290I)** este un cititor RAIN UHF RFID subțire și multifuncțional, proiectat pentru puncte de citire cu rază scurtă și medie — inclusiv ghișee POS, dulapuri medicale din spitale, stații de urmărire a documentelor și treceri înguste. Integrând o **antenă cu polarizare circulară** într-o carcasă plată de 25 mm împreună cu un **port extern RP-TNC**, poate acoperi atât suprafața principală a unui ghișeu, cât și o zonă adiacentă de la o singură priză PoE.

Spre deosebire de cititoarele industriale fără afișaj, Hex include pe panoul frontal un **ecran OLED, tastatură, senzor de proximitate și patru LED-uri color**, oferind operatorilor confirmare vizuală și acustică imediată a citirilor fără a necesita un monitor conectat.

## Acoperirea zonei RF și calibrarea puterii

Programabil în **pași de 1 dB** de la **8 dBm la 25 dBm ERP** (ETSI) sau **8,5 dBm la 25,5 dBm ERP** (FCC), Hex previne citirile parazite în depozite retail aglomerate și mese de ambalare alăturate:

* **Antenă circulară internă:** Optimizată pentru zone de citire în câmp apropiat și pe birou/perete până la ~1,5–2 m, în funcție de dimensiunea etichetei și atenuarea setată.
* **Port extern de antenă (RP-TNC):** Conectează o antenă panou auxiliară liniară sau circulară pentru a monitoriza tocul opus al ușii sau un raft vecin fără a instala un al doilea cititor în rețea.

## Matrice de alimentare, rețea și interfață operator

| Interfață / Funcție | Specificație | Rol în implementare |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Date și alimentare pe un singur cablu pentru montaj fix pe perete/dulap |
| **USB 2.0 Hi-Speed** | Dispozitiv USB (alimentare 5 VDC din magistrală) | Conectare plug-and-play la stații de lucru sau terminale POS |
| **GPIO optoizolat** | 2 × IN digitale · 2 × OUT digitale | Bariere optice, butoane, coloane luminoase externe |
| **OLED și tastatură** | OLED monocrom + butoane tactile | Diagnostic local IP/stare și feedback autonom |
| **Senzor de proximitate** | Detector optic de prezență integrat | Activează câmpul RF doar când un obiect sau operator se apropie |

## Software și integrare host

1. **Protocol CAEN Easy2Read și SDK-uri:** Compatibilitate deplină cu API-ul unificat CAEN în C, C#, Java și Python pentru integrare unitară alături de cititoarele Quattro și Proton.
2. **Emulare tastatură HID:** Suportă inserarea directă de caractere EPC/ASCII prin USB în interfețe ERP/POS existente fără middleware suplimentar.
3. **Configurator Web:** Interfață HTTP încorporată pentru setarea nivelurilor de putere TX, multiplexarea antenelor și regulile de declanșare GPIO.

## Întrebări frecvente (FAQ)

### Poate CAEN Hex (R1290I) să funcționeze exclusiv prin alimentare USB fără PoE?

Da. Când este utilizat ca stație de birou de codare sau ghișeu POS, Hex funcționează direct din alimentarea **USB de 5 VDC** comunicând prin USB 2.0. Pentru puncte fixe pe perete sau la distanță, trece automat la **IEEE 802.3af PoE** prin Ethernet.

### Cum ajută senzorul de proximitate în instalările de birou și chioșcuri?

În configurațiile de birou cu citire continuă, emisia RF permanentă poate citi accidental articole aflate în apropiere sau poate încălzi dispozitivul. **Senzorul de proximitate** integrat menține etajul RF în repaus până când un obiect sau o mână intră în zona de citire, declanșând captura instantanee.

### Pot conecta o antenă externă cu rază lungă la Hex?

Hex include un conector extern **RP-TNC** alături de antena sa internă. Totuși, deoarece puterea maximă este limitată la **25 dBm ERP** (rază medie), porțile largi de rampă de depozit (+31,5 dBm conduși) trebuie echipate cu **CAEN Quattro (R4321P)** sau **Proton (R4320P)**.
