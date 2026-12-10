---
title: "Lettore industriale UHF RFID Newland URF520 Solea (4 porte, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Lettore industriale UHF RFID a 4 porte basato sul chip Impinj E710, con supporto PoE/PoE+, GPIO optoisolato, cache edge da 1.000 tag e rilevamento automatico dei guasti antenna."
translationKey: "newland-urf520-solea-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "URF520-SOLEA-4CH"
manufacturer: "Newland AIDC EMEA"
availability: "order"
image: "/uploads/catalog/newland-urf520-solea-uhf-reader/Image01.webp"
showPrice: false
price: 890
currency: "EUR"
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "Core RF Impinj E710 · sensibilità di ricezione < -84 dBm · fino a 900 tag/s"
  - "4 porte TNC con rilevamento automatico della presenza e dello stato dell'antenna"
  - "Alimentazione flessibile: DC 9–24 V, PoE (802.3af) o PoE+ (802.3at), assorbimento 10,5 W"
  - "Cache EPC integrata da 1.000 tag per filtraggio dei duplicati a livello edge"
  - "Chassis in lega di alluminio IP53 · range operativo -20…+60 °C · sensore temperatura ambiente"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Filtraggio edge"
specs:
  - group: "Architettura RF"
    label: "Banda di frequenza"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "Architettura RF"
    label: "Potenza di uscita"
    value: "5 … 33 (passo ±1)"
    unit: "dBm"
  - group: "Architettura RF"
    label: "Sensibilità del ricevitore"
    value: "< -84"
    unit: "dBm"
  - group: "Architettura RF"
    label: "Protocolli di interfaccia aerea"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "Architettura RF"
    label: "Porte antenna"
    value: "4 × TNC (50 Ω) con rilevamento presenza"
  - group: "Architettura RF"
    label: "Distanza nominale di lettura"
    value: "> 14 (con antenna 8 dBi, tag ALN9740)"
    unit: "m"
  - group: "Architettura RF"
    label: "Velocità massima di lettura"
    value: "≥ 900"
    unit: "tag/s"
  - group: "Architettura RF"
    label: "Modalità frequenza"
    value: "FHSS (salto di frequenza) o FF (frequenza fissa)"
  - group: "Elaborazione dati"
    label: "Modalità di lettura"
    value: "Tempo reale (continua) o su trigger"
  - group: "Elaborazione dati"
    label: "Cache tag"
    value: "1.000 (filtraggio duplicati a bordo)"
  - group: "Elaborazione dati"
    label: "Rilevamento temperatura ambiente"
    value: "Sensore di temperatura ambientale integrato"
  - group: "Interfacce e alimentazione"
    label: "Rete"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfacce e alimentazione"
    label: "Interfacce seriali"
    value: "RS-232 · RS-485"
  - group: "Interfacce e alimentazione"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfacce e alimentazione"
    label: "GPIO"
    value: "4 × IN (fotoaccoppiatore) · 4 × OUT (relè)"
  - group: "Interfacce e alimentazione"
    label: "Ingresso DC"
    value: "9 … 24 (nominale 12 V / 3 A)"
    unit: "VDC"
  - group: "Interfacce e alimentazione"
    label: "Assorbimento elettrico"
    value: "10,5"
    unit: "W"
  - group: "Meccanica e ambiente"
    label: "Custodia"
    value: "Lega di alluminio (dissipazione termica efficace)"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP53"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-20 … +60"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Temperatura di stoccaggio"
    value: "-40 … +85"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Umidità"
    value: "5–95 (senza condensa)"
    unit: "%"
  - group: "Meccanica e ambiente"
    label: "Dimensioni (L×A×P)"
    value: "227 × 166 × 42 (con staffa: 256 × 166 × 42)"
    unit: "mm"
  - group: "Meccanica e ambiente"
    label: "Peso"
    value: "1,5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Panoramica ingegneristica e ruolo nel sistema

Il Newland URF520 Solea è un lettore industriale UHF compatto basato sul chip Impinj E710, ottimizzato per casse self-checkout, porte di banchina e nastri trasportatori. Supporta il collegamento simultaneo di fino a 4 antenne tramite interfacce TNC, consentendo la copertura multizona da un singolo controller. La cache hardware integrata da 1.000 EPC filtra i duplicati sul dispositivo edge, alleggerendo il carico sulla rete a monte. Gli ingressi GPIO optoisolati e le uscite a relè permettono il collegamento diretto a fotocellule, spire induttive e colonne luminose senza PLC intermedi.

## Link budget RF e calibrazione di potenza

La portata di lettura >14 m è specificata in spazio aperto con antenna da 8 dBi e tag ALN9740. Nelle regioni ETSI la normativa fissa il limite irradiato a 2 W ERP (≈ 33 dBm ERP o 35,15 dBm EIRP rispetto a un dipolo). Con un'antenna a polarizzazione circolare da 8 dBiC (guadagno lineare effettivo ≈ 5,5–6 dBi), la potenza TX condotta massima consentita deve essere ridotta a ≈ 27,5–28 dBm per restare conforme ai limiti EIRP. Nelle regioni FCC/SRRC è ammessa l'intera uscita condotta da 33 dBm (2 W).

## Modalità di lettura e filtraggio edge

- **Modalità in tempo reale:** Scansione continua con invio immediato dei dati su TCP/IP o porte seriali.
- **Modalità su trigger:** La scansione si attiva solo su segnale esterno (es. interruzione barriera ottica), garantendo un allineamento temporale preciso dell'evento.
- **Caching:** La memoria a bordo memorizza fino a 1.000 EPC univoci, sopprimendo letture ridondanti dello stesso tag nel campo dell'antenna e risparmiando CPU e banda sul sistema host.

## Matrice alimentazione e interfacce

| Sorgente | Specifica | Nota |
| --- | --- | --- |
| PoE+ (802.3at) | Fino a 30 W su RJ-45 | Consigliata per semplificare il cablaggio (dati + alimentazione su un solo cavo) |
| PoE (802.3af) | Fino a 15,4 W su RJ-45 | Pienamente supportata grazie al basso assorbimento (10,5 W) |
| Adattatore DC | 9–24 VDC (12 V / 3 A nominale) | Alimentazione ridondante o primaria tramite morsettiera |

La matrice GPIO a 4 IN / 4 OUT è completamente optoisolata, proteggendo la logica del lettore dai disturbi elettrici industriali e dai picchi di tensione provenienti da macchinari esterni.

## Domande frequenti (FAQ)

**L'URF520 rileva antenne scollegate o guaste?**
Sì. Il dispositivo rileva automaticamente la presenza e lo stato operativo di ciascuna antenna collegata. In caso di rottura del cavo, ossidazione dei contatti o disadattamento di impedenza, segnala subito l'anomalia eliminando la ricerca manuale sul cablaggio.

**Come gestisce l'URF520 i duplicati durante la lettura continua?**
La cache hardware da 1.000 tag filtra le letture ripetute direttamente sul dispositivo. Vengono inoltrati in rete solo i tag nuovi o con cambio di stato, risparmiando banda e risorse del sistema host.

**Il dispositivo può essere alimentato esclusivamente via PoE senza alimentatore esterno?**
Sì. L'assorbimento tipico è di 10,5 W, ampiamente entro il budget 802.3af (15,4 W) e a maggior ragione in 802.3at (PoE+, 30 W). L'ingresso DC separato serve solo per ridondanza o dove manchi uno switch PoE.
