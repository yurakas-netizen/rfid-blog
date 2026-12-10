---
title: "Lettori industriali RAIN RFID a 4 porte serie Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Lettori enterprise (R700v1, R700v2, R720) con supporto EPC Gen2v2 e Impinj Gen2X™, elaborazione edge su Linux, alimentazione PoE/PoE+ e velocità di lettura fino a 1.100 tag/s."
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
  - "Supporto per EPCglobal UHF Gen2 v2 / ISO 18000-63 e protocollo Impinj Gen2X™"
  - "4 porte monostatiche RP-TNC (50 Ω) · velocità di lettura fino a 1.100 tag/s"
  - "Alimentazione flessibile: PoE (802.3af) o PoE+ (802.3at) con negoziazione LLDP"
  - "Sistema operativo Linux embedded con supporto nativo REST API, LLRP e MQTT"
  - "Chassis in alluminio pressofuso, grado IP50, resistenza a urti e vibrazioni MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge Processing"
specs:
  - group: "Architettura RF"
    label: "Bande di frequenza"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Giappone: 916,7–920,9"
    unit: "MHz"
  - group: "Architettura RF"
    label: "Potenza di uscita TX condotta"
    value: "10 … 33 (passo 0,25 dB, in base alla regione)"
    unit: "dBm"
  - group: "Architettura RF"
    label: "Sensibilità del ricevitore"
    value: "-93 (tipica CISC 90% PSR), ideale: -94"
    unit: "dBm"
  - group: "Architettura RF"
    label: "Protocolli di interfaccia aerea"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Architettura RF"
    label: "Porte antenna"
    value: "4 × RP-TNC monostatiche (50 Ω)"
  - group: "Architettura RF"
    label: "Velocità massima di lettura"
    value: "fino a 1.100"
    unit: "tag/s"
  - group: "Calcolo e memoria"
    label: "Processore"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Calcolo e memoria"
    label: "Memoria"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz su R700v2)"
  - group: "Calcolo e memoria"
    label: "Custom App Partition (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Calcolo e memoria"
    label: "Sistema operativo"
    value: "Linux sicuro (kernel 6.6 o 5.10) con firmware Impinj Octane"
  - group: "Alimentazione e interfacce"
    label: "Rete e alimentazione"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Alimentazione e interfacce"
    label: "Connettività USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Alimentazione e interfacce"
    label: "GPIO optoisolato"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9 pin 3,81 mm)"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP50 (alluminio pressofuso)"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-20 … +55 (a 31,5 dBm) / -20 … +50 (a 33 dBm)"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
    value: "21,4 × 14,9 × 3,0 (senza staffe) · 0,96"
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
## Panoramica ingegneristica e ruolo nel sistema

La serie Impinj R700 (R700v1, R700v2, R720) comprende lettori RAIN RFID enterprise a 4 porte progettati per implementazioni IoT ad alte prestazioni. Costruiti attorno a core RF avanzati con supporto EPC Gen2v2 e Impinj Gen2X™, offrono fino a 1.100 letture al secondo con una sensibilità tipica di ricezione di -93 dBm. Il sistema operativo Linux embedded fornisce un ambiente sicuro e aggiornabile per l'elaborazione dei dati edge con supporto nativo MQTT, REST API e LLRP, eliminando la necessità di middleware pesanti.

## Link budget RF e calibrazione di potenza

La potenza massima di trasmissione condotta è di 33 dBm (2 W) sotto alimentazione PoE+. Nelle regioni ETSI il limite normativo irradiato è 2 W ERP (≈ 35,15 dBm EIRP rispetto a un dipolo). Usando un'antenna a polarizzazione circolare da 8 dBiC (guadagno lineare effettivo ≈ 5,5–6 dBi), la potenza condotta deve essere ridotta a ≈ 29 dBm per rispettare i limiti EIRP. Nelle regioni FCC/SRRC è consentita l'intera uscita condotta a 33 dBm.

## Matrice alimentazione e GPIO

| Modello | PoE (802.3af) | PoE+ (802.3at) | Nota |
| --- | --- | --- | --- |
| R700v1 | Supportato (max 30 dBm) | Supportato (max 33 dBm) | Negoziazione LLDP |
| R700v2 | Non supportato | Obbligatorio (max 33 dBm) | Richiede PoE+ per tutte le modalità |
| R720 | Supportato (max 20 dBm) | Supportato (max 33 dBm) | Negoziazione LLDP |

Il blocco GPIO (2 IN / 3 OUT) è completamente optoisolato. Connettore: Phoenix Contact 9 pin, passo 3,81 mm. Gli ingressi accettano 3–30 V (Livello logico 1), le uscite commutano fino a 1,5 A (Source/Sink).

## Domande frequenti (FAQ)

**Il lettore può essere alimentato via PoE standard (802.3af)?**
Sì per i modelli R700v1 e R720, ma la potenza massima di trasmissione sarà limitata (rispettivamente 30 dBm e 20 dBm). Il modello R700v2 richiede PoE+ per qualsiasi funzionamento.

**Cosa offre il supporto Impinj Gen2X™?**
È un potenziamento dello standard RAIN che migliora la velocità di inventario, aumenta la portata di lettura e gestisce in modo efficiente grandi popolazioni di tag, coesistendo senza conflitti con i tag Gen2 standard.

**Quanta memoria sul dispositivo è disponibile per applicazioni personalizzate?**
La Custom Application Partition (CAP) offre 256 MB su R700v1/R720 e 768 MB su R700v2, consentendo di eseguire logiche avanzate di elaborazione edge direttamente a bordo del lettore.
