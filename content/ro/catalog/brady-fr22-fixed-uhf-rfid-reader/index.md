---
title: "Cititor fix UHF RFID Brady FR22 (4 porturi, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Cititor fix industrial modular RAIN UHF RFID cu 4 porturi, putere TX condusă +30/+33 dBm, sensibilitate de recepție până la -84 dBm, rată de citire de 1.000 etichete/s, IEEE 802.3af/at PoE+, Linux cu Docker și antenă opțională cu orientare a fasciculului."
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
priceUnit: "/ buc."
commentsMode: "all"
math: true
highlights:
  - "4 porturi externe de antenă SMA (50 Ω) cu antenă phased-array integrată orientabilă prin software opțională (SKU FR22+1)"
  - "Putere TX condusă până la +30 dBm (ETSI 865–868 MHz) și +33 dBm (FCC 902–928 MHz) în pași de 1 dB, cu rată maximă de 1.000 etichete/s"
  - "Computer edge Linux integrat cu suport pentru containere Docker, MQTT, API-uri REST, LLRP și Nordic ID NUR API"
  - "Alimentare industrială flexibilă: IEEE 802.3af PoE, IEEE 802.3at PoE+ sau sursă CC cu gamă largă 12–24 VDC"
  - "Magistrală de extensie modulară pentru module laterale 4G LTE / GPS sau interfețe industriale RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Caracteristici RF"
    label: "Bandă de frecvență (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "Caracteristici RF"
    label: "Putere de ieșire TX condusă"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · pas de 1 dB"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Sensibilitate maximă de recepție"
    value: "-84"
    unit: "dBm"
  - group: "Caracteristici RF"
    label: "Rată maximă de citire etichete"
    value: "până la 1.000"
    unit: "etichete/s"
  - group: "Caracteristici RF"
    label: "Protocoale interfață aeriană"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Caracteristici RF"
    label: "Porturi antenă și opțiune integrată"
    value: "4 × SMA Mamă (50 Ω) + Antenă integrată opțională (4+1)"
  - group: "Calcul și software Edge"
    label: "Sistem de operare și containere"
    value: "Linux integrat · Runtime containere Docker · Interfață web de administrare"
  - group: "Calcul și software Edge"
    label: "Protocoale de integrare host"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Alimentare și interfețe"
    label: "Conectivitate de rețea și locală"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Alimentare și interfețe"
    label: "Opțiuni de alimentare"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Alimentare și interfețe"
    label: "GPIO optoizolat"
    value: "4 × IN optoizolate (max. 24 VDC) · 4 × OUT optoizolate (max. 24 VDC / 50 mA)"
  - group: "Alimentare și interfețe"
    label: "Magistrală de extensie modulară"
    value: "Module laterale cu montaj rapid pentru 4G LTE / GPS sau magistrală RS-232 / CAN"
  - group: "Fizic și mediu"
    label: "Grad de protecție"
    value: "IP20 (carcasă de bază aluminiu/policarbonat)"
  - group: "Fizic și mediu"
    label: "Temperatură de operare"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fizic și mediu"
    label: "Dimensiuni și greutate"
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
## Prezentare inginerească și rol în sistem

**Brady FR22** (dezvoltat pe platforma industrială Nordic ID NUR2) este un cititor fix RAIN UHF RFID compact și modular, proiectat pentru linii de producție inteligente, porți automate de depozit, zone de backroom retail și chioșcuri industriale dedicate. Cu dimensiuni de doar **180 × 125 × 29 mm** și o greutate de **430 g**, combină un motor RF Gen2v2 de **1.000 etichete/s** cu un computer **Linux integrat** capabil să ruleze containere **Docker** personalizate direct la nivel edge.

Disponibil atât în configurația standard cu **4 porturi (`FR22`)**, cât și în varianta **4+1 (`FR22+1`)** echipată cu antenă phased-array integrată controlabilă prin software, cititorul expune și o magistrală laterală dedicată pentru cuplarea rapidă a modulelor **4G LTE / GPS** sau **RS-232 / CAN** fără gateway-uri externe.

## Bilanțul legăturii RF și arhitectura conectorilor SMA

Spre deosebire de majoritatea cititoarelor fixe nord-americane standardizate pe mufe RP-TNC, Brady FR22 utilizează **4 × porturi coaxiale SMA Mamă (50 Ω)** — necesitând cabluri adaptoare SMA la RP-TNC sau SMA la N la conectarea antenelor panou standard terțe. Conform ETSI EN 302 208 (max. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), calibrați puterea TX condusă $P_{\text{TX}}$ în funcție de atenuarea cablului $L_{\text{cable}}$ și câștigul antenei circulare $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Reglaj pentru porți ETSI:** Cu un cablu LMR-240 de 3 m ($L_{\text{cable}} \approx 0,72\text{ dB}$ la 866 MHz) și o antenă cu polarizare circulară de $8,5\text{ dBiC}$ (câștig liniar efectiv $\approx 5,5\text{ dBi}$), ieșirea maximă ETSI de **+30,0 dBm (1 W)** a lui FR22 livrează $\approx 34,8\text{ dBm EIRP}$ — atingând limita legală de 2 W ERP cu alimentare standard **IEEE 802.3af PoE**.
* **Opțiune antenă integrată FR22+1:** Combină patru porturi SMA externe cu o antenă multi-element încorporată controlată prin software, permițând acoperirea de sus a ușilor individuale alături de antenele laterale de zonă.

## Matrice de alimentare, rețea, GPIO și extensie modulară

FR22 concentrează conexiunea Ethernet cablată, modulele radio wireless native, intrările/ieșirile optoizolate industriale și extensia hardware rapidă într-o singură carcasă cu profil redus:

| Interfață / Subsistem | Specificație tehnică | Rol în integrarea industrială |
| :--- | :--- | :--- |
| **Ethernet și PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Date și alimentare pe un singur cablu (PoE+ recomandat cu module de extensie) |
| **Alimentare CC auxiliară** | Intrare terminal industrial 12 … 24 VDC | Conectare directă la tablouri PLC de 12 V / 24 V sau magistrale AGV/stivuitoare |
| **Wireless nativ** | Wi-Fi integrat (802.11a/b/g/n) și Bluetooth 4.2 | Instalare fără cablu de rețea acolo unde nu există prize Ethernet |
| **GPIO optoizolat** | 4 × IN digitale (max. 24 VDC) · 4 × OUT digitale (max. 24 VDC / 50 mA) | Bariere fotoelectrice, bucle inductive, coloane luminoase LED, interblocări PLC |
| **Magistrală extensie laterală** | Interfață hardware modulară cu montaj rapid | Adaugă modem **4G LTE + GNSS** sau porturi seriale **RS-232 / CAN** |

*Notă de mediu:* Modelul de bază FR22 are grad de protecție **IP20**, fiind destinat montării pe plafoane interioare, în spații de retail sau în tablouri electrice NEMA/IP65.

## Calcul Edge și ecosistem software

1. **Runtime containere Docker:** Integratorii pot implementa microservicii în Python, Node.js, C++ sau Go direct în containere Docker izolate pe cititor — realizând filtrare locală EPC, deducerea direcției de trecere și scriere directă în baze de date ERP/WMS.
2. **Protocoale IoT și industriale native:** Interfața web integrată suportă publicare pe broker **MQTT**, webhook-uri **HTTP/REST**, **EPCglobal LLRP** și **Nordic ID NUR API** fără middleware extern.
3. **Administrare flotă:** Compatibil cu platforma cloud **Brady / Nordic ID RADEA** pentru telemetrie la distanță, rotație de certificate și actualizări firmware OTA.

## Întrebări frecvente (FAQ)

### Ce tip de cabluri de antenă sunt necesare pentru Brady FR22?

Brady FR22 folosește conectori RF **SMA Mamă**, nu RP-TNC. La conectarea antenelor panou comerciale UHF RFID standard (care utilizează de regulă conectori RP-TNC Mamă sau Tip N Mamă), comandați cabluri coaxiale prevăzute cu mufă **SMA Tată** la capătul spre cititor.

### Când este necesar IEEE 802.3at (PoE+) în locul PoE 802.3af standard?

Cititorul FR22 de bază funcționează la putere RF maximă cu **IEEE 802.3af PoE** standard. Totuși, dacă atașați module laterale de extensie cu consum mai ridicat (precum **modemul celular 4G LTE**) sau alimentați senzori externi din cititor, este necesar **IEEE 802.3at PoE+** (sau o sursă externă de 12–24 VDC) pentru a menține rezerva de putere.

### Cum se compară Brady FR22 cu Impinj R700?

Ambele cititoare rulează Linux integrat cu găzduire de aplicații personalizate, API-uri MQTT/REST și LLRP. **Impinj R700** oferă sensibilitate de recepție superioară de **-92/-93 dBm**, suport Impinj Gen2X, Ethernet Gigabit și protecție IP50 pentru tuneluri de rampă de mare viteză. **Brady FR22** excelează prin flexibilitate modulară — oferind containere **Docker** native, **Wi-Fi/Bluetooth** încorporate, module detașabile **4G LTE / CAN** și conectori **SMA** într-o amprentă fizică mai redusă.
