---
title: "Brady FR22 stacionarus UHF RFID skaitytuvas (4 prievadai, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulinis pramoninis 4 prievadų stacionarus RAIN UHF RFID skaitytuvas su +30/+33 dBm laidžia TX galia, iki -84 dBm imtuvo jautrumu, 1000 žymų/s skaitymo sparta, IEEE 802.3af/at PoE+, Linux Docker vykdymo aplinka ir pasirenkama integruota valdomos krypties antena."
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
priceUnit: "/ vnt."
commentsMode: "all"
math: true
highlights:
  - "4 išoriniai SMA antenų prievadai (50 Ω) su pasirenkama integruota programiškai valdoma fazine antena (FR22+1 versija)"
  - "Laidi TX galia iki +30 dBm (ETSI 865–868 MHz) ir +33 dBm (FCC 902–928 MHz) 1 dB žingsniais, maksimali sparta 1000 žymų/s"
  - "Įterptasis Linux periferinis kompiuteris su Docker konteineriais, MQTT, REST API, LLRP ir Nordic ID NUR API palaikymu"
  - "Lankstus pramoninis maitinimas: IEEE 802.3af PoE, IEEE 802.3at PoE+ arba plataus diapazono 12–24 VDC maitinimas"
  - "Modulinė plėtros magistralė prisegamiems 4G LTE / GPS korinio ryšio arba RS-232 / CAN pramoninės sąsajos moduliams"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "RF architektūra"
    label: "Dažnių juosta (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "RF architektūra"
    label: "Laidi TX išėjimo galia"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1 dB žingsnis"
    unit: "dBm"
  - group: "RF architektūra"
    label: "Maks. imtuvo jautrumas"
    value: "-84"
    unit: "dBm"
  - group: "RF architektūra"
    label: "Maksimali skaitymo sparta"
    value: "iki 1000"
    unit: "žymų/s"
  - group: "RF architektūra"
    label: "Oro sąsajos protokolai"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF architektūra"
    label: "Antenų prievadai ir integruota parinktis"
    value: "4 × SMA lizdas (50 Ω) + pasirenkama integruota antena (4+1)"
  - group: "Skaičiavimai ir periferinė PĮ"
    label: "Operacinė sistema ir konteineriai"
    value: "Įterptasis Linux · Docker konteinerių aplinka · Žiniatinklio valdymo sąsaja"
  - group: "Skaičiavimai ir periferinė PĮ"
    label: "Integracijos su pagrindine sistema protokolai"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Maitinimas ir sąsajos"
    label: "Tinklo ir vietinis ryšys"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Maitinimas ir sąsajos"
    label: "Maitinimo parinktys"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Maitinimas ir sąsajos"
    label: "Optiškai izoliuoti GPIO"
    value: "4 × optoizoliuoti IN (maks. 24 VDC) · 4 × optoizoliuoti OUT (maks. 24 VDC / 50 mA)"
  - group: "Maitinimas ir sąsajos"
    label: "Modulinė plėtros magistralė"
    value: "Prisegami šoniniai moduliai 4G LTE / GPS arba RS-232 / CAN magistralei"
  - group: "Mechanika ir aplinka"
    label: "Apsaugos klasė"
    value: "IP20 (aliuminio/polikarbonato bazinis korpusas)"
  - group: "Mechanika ir aplinka"
    label: "Darbinė temperatūra"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanika ir aplinka"
    label: "Matmenys ir svoris"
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
## Inžinerinė apžvalga ir vaidmuo sistemoje

**Brady FR22** (sukurtas Nordic ID NUR2 pramoninėje platformoje) yra kompaktiškas, modulinis stacionarus RAIN UHF RFID skaitytuvas, skirtas išmaniosioms gamybos linijoms, automatizuotiems sandėlio vartams, mažmeninės prekybos sandėliukams ir pritaikytiems pramoniniams kioskams. Sveriantis vos **430 g** ir pasižymintis **180 × 125 × 29 mm** matmenimis, jis sujungia **1000 žymų/s** Gen2v2 RF variklį su atviru **įterptuoju Linux** kompiuteriu, galinčiu vykdyti individualius **Docker** konteinerius tiesiog tinklo pakraštyje.

Tiekiamas tiek standartinės **4 prievadų (`FR22`)**, tiek **4+1 (`FR22+1`)** konfigūracijos su integruota, programiškai valdoma fazine antena, skaitytuvas taip pat turi patentuotą šoninę plėtros magistralę, leidžiančią prijungti **4G LTE / GPS** arba **RS-232 / CAN** modulius be išorinių šliuzų.

## RF ryšio biudžetas ir SMA jungčių architektūra

Skirtingai nei dauguma Šiaurės Amerikos stacionarių skaitytuvų su RP-TNC lizdais, Brady FR22 naudoja **4 × SMA lizdus (50 Ω)** — todėl jungiant standartines trečiųjų šalių panelines antenas reikalingi SMA–RP-TNC arba SMA–N jungiamieji kabeliai. Pagal ETSI EN 302 208 (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$), kalibruokite laidžią TX galią $P_{\text{TX}}$ atsižvelgdami į kabelio slopinimą $L_{\text{cable}}$ ir apskritiminės antenos stiprinimą $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI vartų derinimas:** Naudojant 3 m LMR-240 kabelį ($L_{\text{cable}} \approx 0.72\text{ dB}$ ties 866 MHz) kartu su $8.5\text{ dBiC}$ apskritiminės poliarizacijos antena ($\approx 5.5\text{ dBi}$ efektyvusis tiesinis stiprinimas), FR22 **+30.0 dBm (1 W)** maksimali ETSI galia užtikrina $\approx 34.8\text{ dBm EIRP}$ — tiksliai pasiekdama leistiną 2 W ERP ribą su standartiniu **IEEE 802.3af PoE**.
* **FR22+1 integruotos antenos parinktis:** Sujungia keturis išorinius SMA prievadus su įmontuota programiškai valdoma keliaeile antena, leidžiančia vienu įrenginiu apimti viršutinį durų tarpą kartu su šoninėmis zonų antenomis.

## Maitinimo, tinklo, GPIO ir modulinės plėtros matrica

FR22 sujungia laidinį Ethernet, integruotus belaidžius modulius, pramoninį optoizoliuotą I/O ir prisegamą aparatūrinę plėtrą viename žemo profilio korpuse:

| Sąsaja / Posistemis | Techninė specifikacija | Pramoninės integracijos vaidmuo |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Vieno kabelio duomenų perdavimas ir maitinimas (su plėtros moduliais rekomenduojamas PoE+) |
| **Pagalbinis DC maitinimas** | 12 … 24 VDC pramoninis gnybtų įėjimas | Tiesioginis prijungimas prie 12 V / 24 V PLC spintų arba AGV/krautuvų maitinimo linijų |
| **Integruotas belaidis ryšys** | Įmontuotas Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Diegimas be kabelių ten, kur nėra Ethernet tinklo |
| **Optoizoliuoti GPIO** | 4 × skaitmeniniai IN (maks. 24 VDC) · 4 × skaitmeniniai OUT (maks. 24 VDC / 50 mA) | Fotoelektriniai jutikliai, indukcinės kilpos, LED šviesoforai, PLC blokavimas |
| **Šoninė plėtros magistralė** | Prisegama modulinė aparatinė sąsaja | Prideda pasirenkamą **4G LTE + GNSS** korinį ryšį arba **RS-232 / CAN** nuosekliuosius prievadus |

*Aplinkosaugos pastaba:* Bazinis FR22 turi **IP20** apsaugos klasę, skirtą vidaus luboms, sandėliukams arba NEMA/IP65 elektros spintoms.

## Periferiniai skaičiavimai ir programinės įrangos ekosistema

1. **Docker konteinerių vykdymo aplinka:** Integratoriai gali diegti individualias Python, Node.js, C++ arba Go mikropaslaugas tiesiogiai izoliuotuose Docker konteineriuose skaitytuve — vykdydami vietinį EPC filtravimą, krypties nustatymą ir įrašymą į ERP/WMS duomenų bazes.
2. **Integruoti IoT ir pramoniniai protokolai:** Žiniatinklio sąsaja palaiko **MQTT** brokerio publikavimą, **HTTP/REST** „webhook“ užklausas, **EPCglobal LLRP** ir **Nordic ID NUR API** be išorinės tarpinės programinės įrangos.
3. **Įrenginių parko valdymas:** Suderinamas su **Brady / Nordic ID RADEA** debesų valdymu nuotolinei būsenos telemetrijai, sertifikatų atnaujinimui ir OTA programinės įrangos diegimui.

## Dažniausiai užduodami klausimai (DUK)

### Kokio tipo antenų kabelių reikia Brady FR22 skaitytuvui?

Brady FR22 naudoja **SMA Female** RF jungtis vietoj RP-TNC. Jungiant standartines komercines UHF RFID panelines antenas (kurios dažniausiai turi RP-TNC Female arba N-Type Female lizdus), rinkitės koaksialinius kabelius su **SMA Male** kištuku skaitytuvo pusėje.

### Kada vietoj standartinio 802.3af PoE reikalingas IEEE 802.3at (PoE+)?

Bazinis FR22 skaitytuvas veikia pilna RF galia su standartiniu **IEEE 802.3af PoE**. Tačiau jei prijungiate daugiau energijos reikalaujančius šoninius plėtros modulius (pvz., **4G LTE korinį modemą**) arba maitinate išorinius jutiklius iš skaitytuvo, galios atsargai išlaikyti būtinas **IEEE 802.3at PoE+** (arba išorinis 12–24 VDC šaltinis).

### Kuo Brady FR22 skiriasi nuo Impinj R700?

Abu skaitytuvai veikia su įterptuoju Linux, palaiko individualių programų talpinimą, MQTT/REST API ir LLRP. **Impinj R700** pasižymi geresniu **-92/-93 dBm** imtuvo jautrumu, Impinj Gen2X palaikymu, Gigabit Ethernet ir IP50 apsauga didelio greičio doko tuneliams. **Brady FR22** išsiskiria moduliniu lankstumu — siūlo natyvius **Docker** konteinerius, integruotą **Wi-Fi/Bluetooth**, prisegamus **4G LTE / CAN** plėtros modulius ir **SMA** jungtis kompaktiškesniame korpuse.
