---
title: "Lettore multifunzione UHF RFID CAEN Hex (Modello R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Lettore RAIN UHF RFID multifunzione da tavolo e parete con antenna integrata a polarizzazione circolare, porta esterna RP-TNC, display OLED, connettività PoE/USB e GPIO optoisolato."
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
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "Antenna integrata a polarizzazione circolare abbinata a 1 porta RP-TNC esterna per estendere la copertura"
  - "Potenza RF programmabile da 8 dBm a 25 dBm ERP (ETSI) / da 8,5 dBm a 25,5 dBm ERP (FCC) a passi di 1 dB"
  - "Doppia connettività host: Ethernet 10/100Base-T con IEEE 802.3af PoE e USB 2.0 Hi-Speed"
  - "Display OLED monocromatico integrato, tastierino, sensore di prossimità, LED multicolore e cicalino"
  - "4 linee GPIO optoisolate (2 IN / 2 OUT) per sensori di trigger esterni e relè di segnalazione"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lettore integrato"
  - "PoE"
  - "Da tavolo e parete"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865,600–867,600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza di uscita RF irradiata"
    value: "8 … 25 (ETSI) / 8,5 … 25,5 (FCC)"
    unit: "dBm ERP"
  - group: "Caratteristiche RF"
    label: "Antenne"
    value: "Polarizzazione circolare integrata + 1 × RP-TNC femmina esterna"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Calcolo e interfaccia utente"
    label: "Protocolli di integrazione host"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Emulazione tastiera"
  - group: "Calcolo e interfaccia utente"
    label: "Feedback locale operatore"
    value: "Display OLED · Tastierino · Sensore di prossimità · 4 LED di stato · Cicalino"
  - group: "Alimentazione e interfacce"
    label: "Interfacce di rete e USB"
    value: "Ethernet (RJ45) con IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Alimentazione e interfacce"
    label: "Opzioni di alimentazione"
    value: "IEEE 802.3af PoE o 5 VDC via USB / alimentatore esterno"
  - group: "Alimentazione e interfacce"
    label: "GPIO optoisolato"
    value: "2 × IN optoisolati · 2 × OUT optoisolati"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP30"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-10 … +55"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Il **CAEN Hex (Modello R1290I)** è un lettore RAIN UHF RFID multifunzione dal profilo sottile progettato per punti di lettura a corto e medio raggio, tra cui banchi cassa POS, armadi ospedalieri, postazioni di tracciamento documentale e varchi porta stretti. Integrando un'**antenna a polarizzazione circolare** in un guscio piatto da 25 mm insieme a una **porta RP-TNC esterna**, copre sia il piano di lavoro principale sia una zona secondaria adiacente da un unico punto PoE.

A differenza dei lettori industriali privi di interfaccia visiva, l'Hex integra sul pannello frontale un **display OLED, tastierino, sensore di prossimità e quattro LED colorati**, offrendo all'operatore conferma visiva e acustica immediata senza monitor esterno.

## Copertura di zona RF e calibrazione della potenza

Programmabile a **passi di 1 dB** da **8 dBm a 25 dBm ERP** (ETSI) o da **8,5 dBm a 25,5 dBm ERP** (FCC), l'Hex evita letture indesiderate in retrobottega densi e banchi d'imballo affiancati:

* **Antenna circolare interna:** Ottimizzata per zone near-field e da banco/parete fino a ~1,5–2 m in base alla dimensione del tag e all'attenuazione.
* **Porta antenna esterna (RP-TNC):** Collega un'antenna a pannello lineare o circolare ausiliaria per monitorare lo stipite opposto di una porta o un ripiano di scaffale senza aggiungere un secondo lettore di rete.

## Matrice alimentazione, rete e interfaccia operatore

| Interfaccia / Caratteristica | Specifica | Ruolo nell'installazione |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Dati e alimentazione su cavo singolo per montaggio fisso a parete o armadio |
| **USB 2.0 Hi-Speed** | Dispositivo USB (alimentato via bus 5 VDC) | Collegamento plug-and-play a postazione PC o cassa POS |
| **GPIO optoisolato** | 2 × Digital IN · 2 × Digital OUT | Trigger da fotocellula, pulsanti, segnalatori luminosi esterni |
| **OLED e tastierino** | OLED monocromatico + tasti tattili | Diagnostica IP/stato locale e feedback batch autonomo |
| **Sensore di prossimità** | Rilevatore ottico di presenza integrato | Attiva il campo RF solo quando un oggetto o una mano si avvicina al pad |

## Software e integrazione host

1. **Protocollo CAEN Easy2Read e SDK:** Piena compatibilità con l'API unificata CAEN in C, C#, Java e Python per integrazioni miste con lettori Quattro e Proton.
2. **Emulazione tastiera HID:** Supporta l'iniezione diretta di stringhe EPC/ASCII via USB in schermate ERP/POS legacy senza middleware personalizzato.
3. **Configuratore web:** Interfaccia HTTP integrata per impostare livelli di potenza TX, multiplexing delle antenne e regole di trigger GPIO.

## Domande frequenti (FAQ)

### Il CAEN Hex (R1290I) può funzionare solo da alimentazione USB senza PoE?

Sì. Quando è impiegato come stazione di codifica da tavolo o cassa POS, l'Hex si alimenta direttamente a **5 VDC via USB** comunicando su USB 2.0. Per installazioni fisse a parete o remote passa senza soluzione di continuità a **IEEE 802.3af PoE** su Ethernet.

### In che modo il sensore di prossimità è utile su scrivania e chioschi?

Nelle installazioni da banco a lettura continua, un campo RF sempre attivo può leggere per errore articoli vicini o causare riscaldamento. Il **sensore di prossimità** integrato mantiene lo stadio RF a riposo finché un oggetto o una mano non entra nell'area di lettura, attivando l'inventario istantaneamente.

### Posso collegare all'Hex un'antenna esterna a lungo raggio?

L'Hex dispone di un connettore **RP-TNC** esterno oltre all'antenna interna. Tuttavia, poiché la potenza massima è limitata a **25 dBm ERP** (medio raggio), i varchi logistici di banchina completi (+31,5 dBm condotti) devono adottare **CAEN Quattro (R4321P)** o **Proton (R4320P)**.
