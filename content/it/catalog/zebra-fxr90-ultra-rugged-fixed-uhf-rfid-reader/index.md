---
title: "Lettore fisso ultra-rugged UHF RFID Zebra FXR90 (4/8 porte, IP65/IP67)"
slug: "zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader"
description: "Lettore fisso ultra-rugged RAIN UHF RFID a 4 e 8 porte con doppia tenuta IP65/IP67, antenna integrata a polarizzazione incrociata opzionale, Wi-Fi 6, 5G/GPS e PoE+."
translationKey: "zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader"
date: 2026-11-30T17:26:00Z
weight: 15
catalogType: "reader"
sku: "FXR90-40000A50-WR"
manufacturer: "Zebra Technologies"
availability: "order"
image: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "4 o 8 porte antenna monostatiche RP-TNC (50 Ω) più antenna lineare integrata a polarizzazione incrociata opzionale"
  - "Potenza RF condotta fino a +33,0 dBm (via PoE+ 802.3at o 12–24 VDC) con sensibilità di ricezione di -92 dBm"
  - "Chassis in alluminio pressofuso a doppia tenuta IP65 e IP67 certificato per uso esterno da -40 °C a +65 °C"
  - "Backhaul wireless nativo: Wi-Fi 6 (802.11ax), Bluetooth 5.3 e 5G / LTE / CBRS opzionale con GPS"
  - "Connettori industriali M12 per Ethernet 1000Base-T, alimentazione DC ausiliaria e GPIO optoisolato 4-in / 4-out"
tags:
  - "UHF RFID"
  - "Zebra"
  - "IP67"
  - "Wi-Fi 6"
  - "5G"
  - "Varco esterno"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza TX condotta (PoE+ / DC)"
    value: "0 … +33,0"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Sensibilità massima di ricezione"
    value: "-92 (monostatica)"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Caratteristiche RF"
    label: "Porte antenna e opzione integrata"
    value: "4 o 8 × RP-TNC femmina (50 Ω) + antenna interna opzionale"
  - group: "Calcolo e wireless"
    label: "Sistema operativo e API edge"
    value: "Linux embedded · Zebra IoT Connector (MQTT/HTTP) · LLRP · RFID3"
  - group: "Calcolo e wireless"
    label: "Connettività wireless"
    value: "Wi-Fi 6 (802.11ax) · Bluetooth 5.3 · 5G / 4G LTE / CBRS opzionale + GNSS"
  - group: "Calcolo e wireless"
    label: "SIM e provisioning cellulare"
    value: "1 × Nano SIM + 1 × eSIM (SKU cellulari)"
  - group: "Alimentazione e interfacce"
    label: "Ethernet e PoE"
    value: "10/100/1000Base-T (M12 codifica X) · IEEE 802.3af / 802.3at PoE+"
  - group: "Alimentazione e interfacce"
    label: "Ingresso DC ausiliario"
    value: "12 … 24 (M12 codifica A)"
    unit: "VDC"
  - group: "Alimentazione e interfacce"
    label: "GPIO optoisolato"
    value: "4 × IN · 4 × OUT (connettore industriale M12)"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "Doppia IP65 e IP67 (alluminio pressofuso + radome PBT)"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-40 … +65"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso (base)"
    value: "291 × 254 × 52 · 2,50 kg"
    unit: "mm"
documents:
  - title: "Zebra FXR90 — Quick Reference Guide (EN)"
    docType: "manual"
    file: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/FXR90-RFID-Quick-Reference-Guide-EN.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "Zebra FXR90 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fxr90-ultra-rugged-fixed-uhf-rfid-reader/fxr90-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Panoramica ingegneristica e ruolo nel sistema

Lo **Zebra FXR90** è un lettore fisso RAIN UHF RFID ultra-rugged pronto per l'esterno, progettato per cancelli di piazzale, baie di carico aperte, celle di surgelazione e linee di produzione soggette a lavaggi dove i lettori indoor IP53 necessiterebbero di armadi NEMA. Sigillato secondo i doppi standard **IP65 e IP67** e certificato fino a **-40 °C**, si monta direttamente su portali esposti e pali di piazzale.

Disponibile nelle versioni a **4 porte** e **8 porte** — oltre a codici dotati di **antenna RFID lineare a polarizzazione incrociata integrata in fabbrica** — l'FXR90 elimina i cavi coassiali esterni sui varchi singoli e offre backhaul **Wi-Fi 6** nativo e **5G/GPS** opzionale laddove posare Ethernet risulti impraticabile.

## Link budget RF e taratura dell'antenna integrata

Con sensibilità monostatica di **-92 dBm** e fino a **+33,0 dBm** di potenza condotta, l'FXR90 gestisce tratte coassiali lunghe verso antenne remote mantenendo un ampio margine di collegamento:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Antenne esterne:** Sotto ETSI EN 302 208 (max 2 W ERP $\approx 35,15\text{ dBm EIRP}$), abbinando 5 m di cavo LMR-240 ($L_{\text{cable}} \approx 1,2\text{ dB}$ a 866 MHz) a un'antenna a pannello a polarizzazione circolare da $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ di guadagno lineare effettivo), è possibile impostare $P_{\text{TX}} = +30,75\text{ dBm}$.
* **SKU con antenna integrata:** I modelli dotati di antenna interna a polarizzazione incrociata hanno perdita di alimentazione esterna nulla ($L_{\text{cable}} = 0\text{ dB}$); la potenza condotta va ridotta via software per rispettare i limiti EIRP locali.

## Architettura industriale delle interfacce M12 e alimentazione

Per preservare la tenuta IP65/IP67 senza pressacavi, l'FXR90 sostituisce RJ45 e morsettiere tradizionali con **connettori circolari M12** sigillati affiancati alle porte RF RP-TNC:

| Interfaccia | Standard connettore | Specifica elettrica / protocollo | Ruolo operativo |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE+** | M12 codifica X (8 pin) | 10/100/1000Base-T · IEEE 802.3af / 802.3at | Backhaul LAN ad alta velocità e alimentazione PoE+ primaria |
| **Alimentazione ausiliaria** | M12 codifica A | Ingresso industriale isolato 12 … 24 VDC | Sorgente primaria per siti 5G/Wi-Fi o failover |
| **GPIO (4 IN / 4 OUT)** | M12 codifica A (12 pin) | Ingressi optoisolati e uscite a stato solido | Spire cancello piazzale, semafori, relè barriera |
| **Porte RF** | 4 o 8 × RP-TNC femmina | 50 Ω monostatica · 0 a +33,0 dBm | Antenne a pannello circolari o lineari esterne |
| **Wireless / GNSS** | Interno / Tipo N (opz.) | Wi-Fi 6 · BT 5.3 · 5G/LTE/CBRS + GPS | Tracciamento di piazzale senza cavi e telemetria portali mobili |

## Software edge e gestione flotta

1. **Zebra IoT Connector:** Invia eventi filtrati di EPC, RSSI, fase e posizione GNSS direttamente a endpoint cloud o broker locali via **MQTT** o **HTTP/HTTPS POST** senza server intermedi.
2. **LLRP e Zebra RFID3 SDK:** Piena conformità EPCglobal LLRP e supporto SDK nativo C/.NET/Java per applicazioni host personalizzate.
3. **Provisioning Zero-Touch:** Supporta **123RFID Desktop** per la messa in servizio locale e **Zebra MotionWorks Enterprise** / **Zebra IoT Connector** per aggiornamenti remoti di firmware e configurazione.

## Domande frequenti (FAQ)

### Qual è il vantaggio dello SKU FXR90 con antenna RFID integrata?

Nei varchi a zona singola (una porta, varco carrelli o sovrapposizione nastro), l'antenna lineare integrata a polarizzazione incrociata elimina cavi coassiali esterni, guaine stagne e staffe dedicate, riducendo i tempi di posa e rimuovendo il principale punto di infiltrazione d'umidità.

### L'FXR90 richiede una connessione Ethernet cablata per funzionare?

No. A differenza dell'FX9600, l'FXR90 integra **Wi-Fi 6 (802.11ax)** nativo e modem cellulari **5G / 4G LTE / CBRS** opzionali (con Nano SIM + eSIM), consentendo funzionamento autonomo su pali remoti di piazzale o mezzi mobili alimentati a 12–24 VDC.

### In cosa si differenzia l'FXR90 dallo Zebra FX9600?

L'FX9600 è un lettore indoor/magazzino con protezione **IP53**, connettori RJ45/morsettiera ed Ethernet 10/100. L'FXR90 porta la tenuta a **doppia IP65/IP67**, estende la temperatura operativa a **-40 °C fino a +65 °C**, migliora la sensibilità da -86 dBm a **-92 dBm** e aggiunge Gigabit Ethernet, connettori M12, Wi-Fi 6 e 5G/GPS opzionale.
