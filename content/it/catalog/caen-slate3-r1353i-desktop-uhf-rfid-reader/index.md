---
title: "Lettore da tavolo UHF RFID CAEN Slate3 (Modello R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Lettore da tavolo ultrasottile RAIN UHF RFID alimentato via USB-C con antenna integrata a polarizzazione circolare, core RF Impinj E310 (Lepton3), emulazione tastiera HID nativa, ingresso trigger fisico/esterno e portata fino a 1 m."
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
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "Basato sul modulo UHF CAEN Lepton3 (IC Impinj E310) con antenna integrata a polarizzazione circolare"
  - "Potenza di uscita RF regolabile da -5 a +20 dBm (ETSI ERP) / da -3 a +22 dBm (FCC EIRP) per zone controllate fino a 1 m"
  - "Alimentazione e comunicazione su singolo cavo USB 2.0 Type-C (5 VDC, nessun alimentatore esterno richiesto)"
  - "Due profili operativi: emulazione tastiera USB HID senza driver e protocollo seriale/API CAEN Easy2Read"
  - "Pulsante fisico di trigger integrato, jack trigger esterno da 3,5 mm, cicalino bitonale, LED di stato e vibrazione aptica"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lettore da tavolo"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865,600–867,600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza di uscita RF irradiata"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Architettura core RF"
    value: "Modulo CAEN Lepton3 (IC RAIN RFID Impinj E310)"
  - group: "Caratteristiche RF"
    label: "Distanza nominale di lettura"
    value: "fino a 1,0 (in base a tag e potenza)"
    unit: "m"
  - group: "Caratteristiche RF"
    label: "Antenna integrata"
    value: "Antenna patch interna a polarizzazione circolare"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Calcolo e software"
    label: "Profili operativi"
    value: "Emulazione tastiera USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Calcolo e software"
    label: "Configurazione e SDK"
    value: "R1353I Configuration Tool · Easy Controller · SDK C / C# / Java / Python"
  - group: "Alimentazione e interfacce"
    label: "Interfaccia host e alimentazione"
    value: "Dispositivo USB 2.0 Type-C (alimentato via bus 5 VDC, max 3,5 W)"
  - group: "Alimentazione e interfacce"
    label: "Trigger e feedback operatore"
    value: "Pulsante integrato · Jack trigger esterno 3,5 mm · LED · Cicalino · Vibrazione"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP30 (pad da tavolo a basso profilo in ABS/policarbonato)"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-10 … +55"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Il **CAEN Slate3 (Modello R1353I)** è un lettore da tavolo ultrasottile (**17 mm** di altezza) RAIN UHF RFID progettato per casse POS retail, postazioni di codifica tag, banchi prestito bibliotecari e punti di check-in/check-out sanitari. Basato sul modulo UHF **Lepton3** di CAEN (**IC Impinj E310**) e su un'antenna integrata a polarizzazione circolare, esegue letture rapide di singoli capi o piccoli lotti fino a **1,0 m** su un singolo cavo **USB 2.0 Type-C** senza alimentatori esterni.

Poiché i lettori UHF da scrivania non schermati soffrono spesso di letture accidentali da stender o banchi d'imballaggio adiacenti, lo Slate3 abbina un'ampia attenuazione della potenza (fino a **-5 dBm ERP**) a un **pulsante tattile integrato** e a un **jack esterno da 3,5 mm** per pedali o sensori ottici, garantendo l'emissione RF esclusivamente quando un articolo viene appoggiato intenzionalmente sul pad.

## Modellazione della zona RF e attenuazione di potenza

A differenza dei lettori da varco tarati per il campo lontano, lo Slate3 è calibrato per volumi di lettura controllati a corto raggio e near-field su banco:

* **Ampia dinamica di attenuazione:** La potenza irradiata è programmabile a passi di 1 dB da **-5 dBm a +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) o da **-3 dBm a +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), consentendo di restringere la zona di lettura a pochi centimetri per la codifica del singolo tag o ampliarla a ~1,0 m per cestelli multi-articolo.
* **Polarizzazione circolare:** L'antenna patch interna elimina i punti ciechi dovuti all'orientamento quando capi, fascicoli o scatole vengono posati in piano o in verticale.

## Matrice interfacce, trigger e feedback operatore

| Interfaccia / Caratteristica | Specifica elettrica / protocollo | Ruolo su banco e postazione |
| :--- | :--- | :--- |
| **Porta USB Type-C** | Dispositivo USB 2.0 · alimentato via bus 5 VDC (3,5 W max) | Alimentazione e dati su cavo singolo (tastiera HID o Virtual COM) |
| **Trigger integrato** | Pulsante tattile sulla superficie superiore | Controllo manuale premi-per-leggere / codificare alla cassa POS |
| **Jack trigger esterno** | Ingresso ausiliario TRS 3,5 mm | Collegamento di pedali industriali o sensori ottici di presenza |
| **Feedback multimodale** | LED di stato + Cicalino bitonale + Motore di vibrazione | Segnalazioni visive, acustiche e aptiche in ambienti rumorosi |

## Profili operativi e integrazione software

1. **Emulazione tastiera USB HID senza driver:** Di serie lo Slate3 si presenta come tastiera USB standard su Windows, Linux, macOS e Android, inserendo stringhe formattate EPC, TID o User direttamente in qualsiasi campo attivo di ERP, WMS o browser con prefissi, suffissi e timer antiduplicati configurabili.
2. **Protocollo CAEN Easy2Read e SDK:** Passando al profilo Virtual COM si accede all'API binaria completa **Easy2Read** (librerie native C, C#, Java, Python) per commissioning rapido, scrittura EPC, blocco con password e filtraggio RSSI.
3. **R1353I Configuration Tool ed Easy Controller:** Utility desktop Windows per test di lettura/scrittura, taratura dell'attenuazione RF, regole di trigger e aggiornamento firmware via USB-C.

## Domande frequenti (FAQ)

### In cosa differisce il CAEN Slate3 (R1353I) dal CAEN Hex (R1290I)?

Lo **Slate3 (R1353I)** è un pad **USB-C da tavolo** dedicato con core RF Impinj E310, emulazione tastiera HID senza driver, ingressi trigger fisico/pedale e vibrazione aptica. L'**Hex (R1290I)** è un lettore multifunzione da parete/banco che aggiunge **Ethernet con PoE**, una **porta antenna esterna RP-TNC**, **4 linee GPIO optoisolate** e un **display OLED**.

### Lo Slate3 può scrivere e bloccare i dati EPC o è solo in lettura?

Mentre il profilo predefinito **USB HID** è di sola lettura per l'emulazione tastiera, commutando il lettore in modalità seriale **Easy2Read** sono disponibili tutte le funzioni di lettura, scrittura, blocco con password e comando kill sui banchi di memoria EPC, TID e User.

### Come evitare che lo Slate3 legga articoli etichettati su scaffali adiacenti?

È possibile combinare due controlli integrati: abbassare la potenza RF irradiata verso **-5 dBm ERP** tramite l'utility di configurazione per confinare la lettura al piano del pad, e impostare l'emissione RF solo alla pressione del **pulsante integrato** o di un **pedale esterno da 3,5 mm**.
