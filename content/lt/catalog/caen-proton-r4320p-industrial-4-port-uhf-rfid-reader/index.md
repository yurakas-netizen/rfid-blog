---
title: "CAEN Proton pramoninis 4 prievadų UHF RFID skaitytuvas (modelis R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Tvirtas 4 prievadų stacionarus RAIN UHF RFID skaitytuvas IP65 aliuminio korpuse su +31,5 dBm laidžia TX galia (ETSI), -84 dBm jautrumu, PoE arba 9–36 VDC pramoniniu maitinimu, RS-232 ir įterptuoju Debian Linux."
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
priceUnit: "/ vnt."
commentsMode: "all"
math: true
highlights:
  - "4 monostatiniai RP-TNC antenų prievadai (50 Ω), užtikrinantys iki +31,5 dBm (1,4 W) laidžią TX galią ETSI juostoje"
  - "Tvirtas lieto aliuminio korpusas su IP65 sandarinimu dulkėtiems sandėliams, plovimo zonoms ir sunkioms gamybos linijoms"
  - "Plataus diapazono pramoninis DC įėjimas (9–36 VDC) kartu su IEEE 802.3af PoE krautuvų ar PLC spintų integracijai"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) procesorius su įterptuoju Debian Linux, vidiniu skriptų varikliu ir Java palaikymu"
  - "8 optiškai izoliuotos GPIO linijos (4 IN / 4 OUT) ir RS-232 nuoseklusis prievadas tiesioginiam PLC ir automatikos valdymui"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Pramoniniai vartai"
  - "PoE"
  - "RS-232"
specs:
  - group: "RF charakteristikos"
    label: "Dažnių juosta (ETSI / FCC)"
    value: "865.600–867.600 (4 kan.) / 902–928 (50 kan.)"
    unit: "MHz"
  - group: "RF charakteristikos"
    label: "Laidi TX išėjimo galia"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "RF charakteristikos"
    label: "Maks. imtuvo jautrumas"
    value: "-84"
    unit: "dBm"
  - group: "RF charakteristikos"
    label: "Oro sąsajos protokolai"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "RF charakteristikos"
    label: "Antenų prievadai"
    value: "4 × RP-TNC lizdas (50 Ω)"
  - group: "Skaičiavimai ir PĮ"
    label: "Procesorius ir atmintis"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Skaičiavimai ir PĮ"
    label: "Operacinė sistema ir programos"
    value: "Įterptasis Debian Linux · Integruotas skriptų variklis · Java palaikymas"
  - group: "Skaičiavimai ir PĮ"
    label: "Integracijos protokolai"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Žiniatinklio sąsaja"
  - group: "Maitinimas ir sąsajos"
    label: "Tinklo ir nuosekliosios sąsajos"
    value: "10/100/1000Base-T Ethernet · RS-232 nuoseklusis · USB 2.0 Host"
  - group: "Maitinimas ir sąsajos"
    label: "Maitinimo parinktys"
    value: "IEEE 802.3af PoE (maks. 12,95 W) arba 9 … 36 VDC (maks. 12 W)"
  - group: "Maitinimas ir sąsajos"
    label: "Optoizoliuoti GPIO"
    value: "4 × optoizoliuoti IN · 4 × optoizoliuoti OUT (maks. 500 mA)"
  - group: "Fizinės ir aplinkos savybės"
    label: "Apsaugos klasė"
    value: "IP65 (dulkėms ir vandens čiurkšlėms atsparus aliuminio korpusas)"
  - group: "Fizinės ir aplinkos savybės"
    label: "Darbinė temperatūra"
    value: "-20 … +55"
    unit: "°C"
  - group: "Fizinės ir aplinkos savybės"
    label: "Matmenys ir svoris"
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
## Inžinerinė apžvalga ir vaidmuo sistemoje

**CAEN Proton (modelis R4320P)** yra flagmaninis sustiprintas 4 prievadų RAIN UHF RFID skaitytuvas CAEN RFID stacionarių įrenginių šeimoje, sukurtas specialiai atšiaurioms gamyklų salėms, atviroms krovimo rampoms, konvejerio tuneliams ir ant transporto priemonių / krautuvų montuojamoms skaitymo stotims. Dalindamasis patikimu **ARM9 @ 400 MHz** Debian Linux branduoliu su Quattro (R4321P), Proton talpina elektroniką į tvirtą **IP65 klasės** aliuminio korpusą, atsparų dulkių audroms, vandens plovimui ir temperatūrai iki **-20 °C**.

Be aplinkosaugos sandarinimo, Proton praplečia pramoninės automatikos sąsajas — padvigubindamas optiškai izoliuotų I/O skaičių iki **4 įėjimų / 4 išėjimų**, pridėdamas natyvų **RS-232** prievadą senesnių PLC integracijai ir priimdamas platų **9–36 VDC** įėjimo diapazoną kartu su standartiniu **IEEE 802.3af PoE**.

## RF ryšio biudžetas ir vartų kalibravimas

Užtikrindamas iki **+31,5 dBm (1,4 W)** laidžią išėjimo galią ETSI regionuose (+30,0 dBm FCC) ir **-84 dBm** imtuvo jautrumą su Gen2 Dense Reader Mode (DRM) filtravimu, Proton palaiko ilgus koaksialinius kabelius plačiuose dokų vartuose:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Plačių doko vartų konfigūracija:** Pagal ETSI EN 302 208 (maks. 2 W ERP $\approx 35.15\text{ dBm EIRP}$), 6 m LMR-240 kabelis ($L_{\text{cable}} \approx 1.45\text{ dB}$ ties 866 MHz) kartu su $8.5\text{ dBiC}$ apskritiminės poliarizacijos paneline antena ($\approx 5.5\text{ dBi}$ efektyvusis tiesinis stiprinimas) leidžia nustatyti $P_{\text{TX}} = +31.0\text{ dBm}$, kad būtų pasiektas maksimalus leistinas ERP abiejose standartinių 3,5 m vartų pusėse.
* **4 prievadų antenų multipleksavimas:** Visus keturis RP-TNC lizdus galima nepriklausomai planuoti programinėje įrangoje su individualia veikimo trukme, RF galia ir Gen2 seansų profiliais (S0–S3), siekiant išvengti kryžminių zonų nuskaitymų.

## Pramoninio maitinimo, nuosekliojo ir optoizoliuoto GPIO matrica

Sukurta tiesioginiam prijungimui prie gamyklos jutiklių, šviesoforų ir programuojamųjų valdiklių be išorinių I/O plėtros modulių:

| Sąsaja | Specifikacija | Pramoninės integracijos vaidmuo |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Gigabit tinklo magistralė ir vieno kabelio PoE maitinimas |
| **Plataus diapazono DC įėjimas** | 9 … 36 VDC (maks. 12 W) | Tiesioginis prijungimas prie 12 V / 24 V krautuvų baterijų ar PLC maitinimo šynų |
| **GPI (4 įėjimai)** | Optiškai izoliuoti skaitmeniniai įėjimai | Dviejų spindulių krypties fotoelementai, indukcinės kilpos, rampų jungikliai |
| **GPO (4 išėjimai)** | Optoizoliuotos puslaidininkinės relės (maks. 500 mA) | Go/No-Go šviesoforai, pneumatiniai kreipikliai, garsinės sirenos |
| **RS-232 nuoseklusis** | Pramoninė nuoseklioji sąsaja | Tiesioginis ASCII/Easy2Read ryšys su senesniais PLC ir svarstyklėmis |
| **USB 2.0 Host** | USB Type-A pagrindinis prievadas | Patvirtinti Wi-Fi/korinio ryšio moduliai, brūkšninių kodų skaitytuvai arba vietinis USB registravimas |

## Periferiniai skaičiavimai ir programinės įrangos ekosistema

1. **Įterptasis Debian Linux ir vidinis skriptinimas:** Veikia pilna Linux OS 256 MB Flash / 128 MB RAM atmintyje su integruotu skriptų varikliu ir Java vykdymo aplinka — leidžiančia vykdyti žymų filtravimą, krypties logiką ir HTTP/TCP persiuntimą tiesiai skaitytuve tinklo sutrikimų metu.
2. **CAEN Easy2Read protokolas ir SDK:** Vieningas API C, C#, Java ir Python kalboms, užtikrinantis 100% kodo suderinamumą tarp Quattro, Lepton4, Hex ir Proton šeimų.
3. **Žiniatinklio konfigūratorius ir LLRP:** Naršyklėje veikiantis RF profilių, antenų laiko ir GPIO paleidiklių nustatymas kartu su standartiniu EPCglobal LLRP palaikymu trečiųjų šalių WMS tarpinei PĮ.

## Dažniausiai užduodami klausimai (DUK)

### Kokie yra pagrindiniai skirtumai tarp CAEN Proton (R4320P) ir Quattro (R4321P)?

Nors abu pasižymi tuo pačiu RF našumu (+31,5 dBm laidi galia, -84 dBm jautrumas) ir ARM9 Debian Linux procesoriumi, **Proton (R4320P)** padidina aplinkos apsaugą nuo IP30 iki **IP65**, praplečia žemutinę temperatūrą nuo -10 °C iki **-20 °C**, padvigubina GPIO nuo 2-in/2-out iki **4-in/4-out**, prideda **RS-232** prievadą ir palaiko platų **9–36 VDC** maitinimą vietoj fiksuotos 5 VDC.

### Ar CAEN Proton galima montuoti tiesiai ant šakinio krautuvo ar AGV?

Taip. Jo **9–36 VDC** plataus diapazono įėjimas jungiasi tiesiogiai prie 12 V arba 24 V transporto priemonių elektros sistemų be išorinių DC-DC keitiklių, o **IP65** aliuminio korpusas saugo nuo vibracijos, dulkių ir lauko sąlygų.

### Ar Proton užtikrina pilną +31,5 dBm galią maitinamas per standartinį PoE?

Taip. Kaip ir Quattro bei Lepton4, Proton pasiekia pilną **+31,5 dBm (1,4 W)** laidžią išėjimo galią naudodamas standartinį **IEEE 802.3af PoE** (maks. 12,95 W) be 802.3at PoE+ komutatoriaus.
