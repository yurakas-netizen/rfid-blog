---
title: "Cititor fix UHF RFID Zebra FX7500 (2/4 porturi, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Cititor fix compact RAIN UHF RFID cu 2 și 4 porturi, sensibilitate monostatică de -82 dBm, alimentare PoE/PoE+, certificare Plenum și arhitectură Linux integrată."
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
priceUnit: "/ buc."
commentsMode: "all"
math: true
highlights:
  - "2 sau 4 porturi de antenă RP-TNC monostatice (50 Ω) cu sensibilitate de recepție -82 dBm și până la 1.200+ etichete/s (FM0)"
  - "Până la +31,5 dBm ieșire RF condusă (prin PoE+ 802.3at sau 12–48 VDC) și +30,0 dBm prin PoE standard (802.3af)"
  - "Procesor ARM TI AM3505 (600 MHz) cu 256 MB DRAM / 512 MB Flash rulând Linux integrat"
  - "2 intrări optoizolate și 3 ieșiri optoizolate prin regletă industrială de borne"
  - "Șasiu compact certificat Plenum (IP53) cu fante de prindere integrate și montare VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Poartă Retail"
  - "Certificat Plenum"
specs:
  - group: "Caracteristici RF"
    label: "Bandă de frecvență (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Caracteristici RF"
    label: "Putere TX condusă (PoE+ / CC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Putere TX condusă (PoE 802.3af)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Sensibilitate maximă de recepție"
    value: "-82 (monostatică)"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Rată maximă de citire etichete"
    value: "1.200+ (mod FM0)"
    unit: "etichete/s"
  - group: "Caracteristici RF"
    label: "Protocoale interfață aeriană"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Caracteristici RF"
    label: "Porturi de antenă"
    value: "2 sau 4 × RP-TNC Mamă (50 Ω)"
  - group: "Calcul și software"
    label: "Procesor și memorie"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Calcul și software"
    label: "Sistem de operare și API-uri"
    value: "Linux integrat · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Calcul și software"
    label: "Securitate rețea"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Alimentare și conectivitate"
    label: "Interfețe de rețea și USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Alimentare și conectivitate"
    label: "Opțiuni de alimentare"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (gamă 12–48 VDC)"
  - group: "Alimentare și conectivitate"
    label: "GPIO optoizolat"
    value: "2 × IN · 3 × OUT (Regletă de borne)"
  - group: "Fizic și mediu"
    label: "Grad de protecție și certificare"
    value: "IP53 · Certificat UL 2043 Plenum Area"
  - group: "Fizic și mediu"
    label: "Temperatură de operare"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fizic și mediu"
    label: "Dimensiuni și greutate"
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
## Prezentare inginerească și rol în sistem

**Zebra FX7500** este un cititor RAIN UHF RFID compact cu profil redus, proiectat pentru depozite de retail, uși de magazin, dulapuri medicale și instalări în tavan. Certificat conform standardelor **UL 2043 Plenum Area**, poate fi montat direct în interiorul canalelor de ventilație HVAC și deasupra plafoanelor false fără carcase auxiliare ignifuge.

Disponibil în configurații monostatice cu **2 porturi (`FX7500-2`)** și **4 porturi (`FX7500-4`)**, rulează aceeași arhitectură de calcul Linux **TI AM3505 de 600 MHz** ca modelul industrial FX9600 — suportând deduplicarea etichetelor direct pe cititor, **Zebra IoT Connector** (MQTT/HTTP) și **LLRP**, reducând amprenta fizică și costul per punct de citire.

## Scalarea puterii RF și bilanțul legăturii de reglementare

FX7500 plafonează puterea de transmisie condusă la **+31,5 dBm** (față de +33,0 dBm la FX9600) și își adaptează plafonul maxim în funcție de sursa de alimentare conectată:

* **PoE+ (IEEE 802.3at) sau CC extern (12–48 VDC):** Livrează întreaga gamă de ieșire de la **+10,0 dBm la +31,5 dBm** pe toate porturile.
* **PoE standard (IEEE 802.3af):** Limitează puterea RF condusă maximă la **+30,0 dBm** (1 W).

La calibrarea porților conform ETSI EN 302 208 (max. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), luați în calcul atenuarea de inserție a cablului coaxial $L_{\text{cable}}$ și câștigul antenei circulare $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Folosind un cablu scurt LMR-195 de 2 m ($L_{\text{cable}} \approx 0,75\text{ dB}$ la 866 MHz) cu o antenă panou cu polarizare circulară de $8,5\text{ dBiC}$ (câștig liniar efectiv $\approx 5,5\text{ dBi}$), setarea $P_{\text{TX}} = +30,0\text{ dBm}$ atinge limita legală maximă ERP pe **802.3af PoE** standard fără a necesita upgrade la switch-uri PoE+.

## Matrice de alimentare, rețea și GPIO optoizolat

Toate conexiunile sunt grupate pe o singură latură pentru montare pe perete, suport VESA ($75 \times 75\text{ mm}$) sau deasupra tavanului:

| Interfață | Tip conector | Specificație electrică / protocol | Rol în integrare |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Date host (LLRP / MQTT / REST) și alimentare PoE principală |
| **Alimentare CC aux.** | Regletă borne / Jack | +24 VDC nominal (12 … 48 VDC) | Alimentare externă acolo unde lipsesc switch-urile PoE |
| **GPI (2 intrări)** | Regletă de borne | Intrări izolate optic | Senzori de mișcare la ușă, declanșatoare cu barieră optică |
| **GPO (3 ieșiri)** | Regletă de borne | Ieșiri izolate optic | Indicatoare LED ușă/EAS, avertizoare acustice |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host și Device | Adaptoare Wi-Fi/Bluetooth aprobate sau configurare locală |

*Notă privind etanșarea:* Spre deosebire de FX9600, FX7500 omite portul serial DB9 RS-232 și reduce numărul de linii GPIO la 2 intrări / 3 ieșiri pentru a păstra dimensiunile compacte de $195,6 \times 149,9\text{ mm}$.

## Software Edge și administrare flotă

1. **Zebra IoT Connector:** Agent integrat care formatează citirile filtrate de etichete în payload-uri JSON și le transmite prin **MQTT** sau **HTTP/HTTPS POST** direct către platforme cloud sau brokeri locali.
2. **LLRP și Zebra RFID3 SDK:** Suport standard EPCglobal LLRP alături de SDK-uri în C, .NET și Java pentru aplicații de inventariere personalizate.
3. **123RFID Desktop:** Utilitar Windows pentru punerea în funcțiune, profilarea puterii pe porturi de antenă, testarea ratei de citire și actualizări de firmware.

## Întrebări frecvente (FAQ)

### Când ar trebui să aleg Zebra FX7500 în locul lui FX9600?

Alegeți **FX7500** pentru magazine retail, birouri, dulapuri medicale și porți montate în tavan unde dimensiunea compactă, costul mai mic, certificarea **UL 2043 Plenum** și funcționarea pe **802.3af PoE** standard (+30,0 dBm) sunt prioritare. Alegeți **FX9600** pentru uși industriale grele de rampă care necesită 8 porturi de antenă, sensibilitate mai mare (-86 dBm vs. -82 dBm), ieșire de +33,0 dBm sau integrare serială RS-232 cu PLC.

### Poate FX7500 să ruleze la putere maximă pe un switch PoE 802.3af standard?

Pe **802.3af PoE** standard, FX7500 livrează până la **+30,0 dBm** (1 W) — suficient pentru a atinge plafonul legal de 2 W ERP în regiunile ETSI cu antene standard de 8,5 dBiC și cabluri coaxiale scurte. Atingerea valorii de **+31,5 dBm** necesită **802.3at PoE+** sau o sursă CC externă.

### Are FX7500 Wi-Fi sau RS-232 încorporate?

Nu. Din fabrică, conectivitatea de rețea este Ethernet 10/100BaseT și nu există port serial DB9. Conectivitatea wireless (Wi-Fi și Bluetooth) poate fi adăugată prin adaptoare USB compatibile conectate la portul USB Type-A Host.
