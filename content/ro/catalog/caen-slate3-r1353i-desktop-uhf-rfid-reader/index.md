---
title: "Cititor de birou UHF RFID CAEN Slate3 (Model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Cititor de birou subțire alimentat prin USB-C RAIN UHF RFID cu antenă integrată cu polarizare circulară, nucleu RF Impinj E310 (Lepton3), emulare nativă de tastatură HID, intrare de declanșare fizică/externă și rază până la 1 m."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ buc."
commentsMode: "all"
math: true
highlights:
  - "Construit pe modulul UHF Lepton3 de la CAEN (CI cititor Impinj E310) cu antenă integrată cu polarizare circulară"
  - "Putere de ieșire RF reglabilă între -5 și +20 dBm (ETSI ERP) / -3 și +22 dBm (FCC EIRP) pentru zone controlate până la 1 m"
  - "Alimentare și comunicație printr-un singur cablu USB 2.0 Type-C (5 VDC, fără alimentator extern)"
  - "Două profiluri de operare: emulare tastatură USB HID fără drivere și protocol serial/API CAEN Easy2Read"
  - "Buton fizic de declanșare integrat, mufă jack 3,5 mm pentru trigger extern, buzzer bitonal, LED-uri și vibrație haptică"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Cititor de Birou"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Caracteristici RF"
    label: "Bandă de frecvență (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caracteristici RF"
    label: "Putere de ieșire RF radiată"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Arhitectură nucleu RF"
    value: "Modul CAEN Lepton3 (CI RAIN RFID Impinj E310)"
  - group: "Caracteristici RF"
    label: "Rază nominală de citire"
    value: "până la 1,0 (dependentă de etichetă și putere)"
    unit: "m"
  - group: "Caracteristici RF"
    label: "Antenă integrată"
    value: "Antenă patch internă cu polarizare circulară"
  - group: "Caracteristici RF"
    label: "Protocoale interfață aeriană"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Calcul și software"
    label: "Profiluri de operare"
    value: "Emulare tastatură USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Calcul și software"
    label: "Configurare și SDK-uri"
    value: "R1353I Configuration Tool · Easy Controller · SDK-uri C / C# / Java / Python"
  - group: "Alimentare și interfețe"
    label: "Interfață host și alimentare"
    value: "Dispozitiv USB 2.0 Type-C (alimentat prin magistrală 5 VDC, max. 3,5 W)"
  - group: "Alimentare și interfețe"
    label: "Declanșare și feedback operator"
    value: "Buton integrat · Mufă trigger extern 3,5 mm · LED-uri · Buzzer · Vibrație"
  - group: "Fizic și mediu"
    label: "Grad de protecție"
    value: "IP30 (pad de birou cu profil redus din ABS/policarbonat)"
  - group: "Fizic și mediu"
    label: "Temperatură de operare"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fizic și mediu"
    label: "Dimensiuni și greutate"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Prezentare inginerească și rol în sistem

**CAEN Slate3 (Model R1353I)** este un cititor de birou RAIN UHF RFID ultrasubțire (**17 mm** înălțime), proiectat pentru case de marcat retail, stații de codare a etichetelor, birouri de împrumut în biblioteci și puncte de înregistrare spitalicești. Construit în jurul modulului UHF **Lepton3** de la CAEN (**CI cititor Impinj E310**) și al unei antene integrate cu polarizare circulară, realizează citiri rapide individuale sau în loturi mici până la **1,0 m** printr-un singur cablu **USB 2.0 Type-C**, fără sursă externă de curent continuu.

Deoarece cititoarele UHF de birou neecranate suferă frecvent de citiri accidentale de pe rafturi sau mese alăturate, Slate3 combină o atenuare largă a puterii (până la **-5 dBm ERP**) cu un **buton tactil integrat** și o **mufă de 3,5 mm pentru declanșare externă** (pedale sau senzori optici), asigurând emisia RF exclusiv atunci când un articol este așezat intenționat pe pad.

## Modelarea zonei RF și atenuarea puterii

Spre deosebire de cititoarele fixe de poartă calibrate pentru distanță maximă, Slate3 este calibrat pentru zone controlate de câmp apropiat și rază scurtă pe birou:

* **Gamă dinamică largă de atenuare:** Puterea radiată este programabilă în pași de 1 dB între **-5 dBm și +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) sau **-3 dBm și +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), permițând restrângerea bulei de citire la câțiva centimetri pentru codarea unei singure etichete sau extinderea la ~1,0 m pentru coșuri cu mai multe articole.
* **Polarizare circulară:** Antena patch internă elimină unghiurile moarte indiferent dacă articolele vestimentare, dosarele sau cutiile sunt așezate orizontal sau vertical pe suprafața de citire.

## Matrice de interfețe hardware, declanșare și feedback operator

Toate comunicațiile host, alimentarea și semnalele externe de declanșare sunt integrate ordonat în carcasa compactă de birou:

| Interfață / Funcție | Specificație electrică / protocol | Rol în integrarea la ghișeu și stație |
| :--- | :--- | :--- |
| **Port USB Type-C** | USB 2.0 Device · alimentat la 5 VDC (max. 3,5 W) | Un singur cablu pentru alimentare și date (tastatură HID sau Virtual COM) |
| **Trigger integrat** | Buton tactil pe suprafața superioară | Control manual apasă-pentru-citire / codare la punctele de vânzare |
| **Jack trigger extern** | Intrare auxiliară TRS 3,5 mm | Conectează pedale industriale de picior sau senzori optici de prezență |
| **Feedback multimodal** | LED-uri de stare + Buzzer bitonal + Motor vibrație | Semnale sonore, vizuale și tactile clare în medii retail/depozit zgomotoase |

## Profiluri de operare și integrare software

1. **Emulare tastatură USB HID fără drivere:** Din fabrică, Slate3 se enumeră ca tastatură USB standard în Windows, Linux, macOS și Android — introducând șiruri formatate EPC, TID sau memorie utilizator direct în câmpul activ ERP, WMS sau browser, cu prefixe/sufixe și temporizatoare anti-duplicat configurabile.
2. **Protocol CAEN Easy2Read și SDK-uri:** Trecerea la profilul Virtual COM expune întregul API binar **Easy2Read** (cu biblioteci native pentru C, C#, Java și Python), permițând comisionare rapidă, scriere EPC, blocare cu parolă/kill și filtrare RSSI.
3. **R1353I Configuration Tool și Easy Controller:** Utilitare Windows pentru testarea operațiilor citire/scriere, reglarea atenuării RF, configurarea triggerelor și actualizarea firmware-ului prin USB-C.

## Întrebări frecvente (FAQ)

### Prin ce diferă CAEN Slate3 (R1353I) de CAEN Hex (R1290I)?

**Slate3 (R1353I)** este un pad de birou dedicat **USB-C** cu nucleu RF Impinj E310, emulare HID fără drivere, intrări de declanșare prin buton/pedală și vibrație haptică. **Hex (R1290I)** este un cititor multifuncțional de perete/ghișeu care adaugă **Ethernet cu PoE**, **port extern de antenă RP-TNC**, **4 linii GPIO optoizolate** și **ecran OLED**.

### Poate Slate3 să scrie și să blocheze date EPC sau este doar pentru citire?

Deși profilul implicit **USB HID** este doar pentru citire (emulare tastatură), comutarea cititorului în modul serial **Easy2Read** oferă capabilități complete de citire, scriere, blocare cu parolă și comandă kill în băncile EPC, TID și User.

### Cum pot preveni citirea etichetelor de pe rafturile învecinate de către Slate3?

Puteți combina două controale integrate: reduceți puterea RF radiată spre **-5 dBm ERP** din utilitarul de configurare pentru a restrânge zona de citire strict la suprafața pad-ului și configurați cititorul să emită RF doar la apăsarea **butonului integrat** sau a unei **pedale externe de 3,5 mm**.
