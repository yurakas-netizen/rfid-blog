---
title: "Lettore fisso UHF RFID Brady FR22 (4 porte, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Lettore fisso modulare industriale RAIN UHF RFID a 4 porte con potenza TX condotta di +30/+33 dBm, sensibilità di ricezione fino a -84 dBm, velocità di lettura di 1.000 tag/s, PoE+ IEEE 802.3af/at, runtime Linux Docker e antenna integrata opzionale con orientamento del fascio."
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
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "4 porte antenna esterne SMA (50 Ω) con antenna phased array integrata opzionale controllabile via software (SKU FR22+1)"
  - "Potenza TX condotta fino a +30 dBm (ETSI 865–868 MHz) e +33 dBm (FCC 902–928 MHz) a passi di 1 dB con velocità di picco di 1.000 tag/s"
  - "Edge computer Linux embedded compatibile con container Docker, MQTT, API REST, LLRP e Nordic ID NUR API"
  - "Alimentazione industriale flessibile: IEEE 802.3af PoE, IEEE 802.3at PoE+ o ingresso ad ampio intervallo 12–24 VDC"
  - "Bus di espansione modulare per moduli agganciabili 4G LTE / GPS cellulari o interfacce industriali RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865,6–867,6 / 902–928"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza di uscita TX condotta"
    value: "0 … +30,0 (ETSI) / 0 … +33,0 (FCC) · passo 1 dB"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Sensibilità massima di ricezione"
    value: "-84"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Velocità massima di lettura"
    value: "fino a 1.000"
    unit: "tag/s"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Caratteristiche RF"
    label: "Porte antenna e opzione integrata"
    value: "4 × SMA femmina (50 Ω) + antenna integrata opzionale (4+1)"
  - group: "Calcolo e software edge"
    label: "Sistema operativo e container"
    value: "Linux embedded · Runtime container Docker · Interfaccia web di gestione"
  - group: "Calcolo e software edge"
    label: "Protocolli di integrazione host"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Alimentazione e interfacce"
    label: "Connettività di rete e locale"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Alimentazione e interfacce"
    label: "Opzioni di alimentazione"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Alimentazione e interfacce"
    label: "GPIO optoisolato"
    value: "4 × IN optoisolati (max 24 VDC) · 4 × OUT optoisolati (max 24 VDC / 50 mA)"
  - group: "Alimentazione e interfacce"
    label: "Bus di espansione modulare"
    value: "Moduli laterali a innesto per 4G LTE / GPS o bus RS-232 / CAN"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP20 (chassis base in alluminio e policarbonato)"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-20 … +55"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Il **Brady FR22** (sviluppato sulla piattaforma industriale Nordic ID NUR2) è un lettore fisso modulare RAIN UHF RFID compatto progettato per linee di produzione intelligenti, varchi automatizzati di magazzino, retrobottega retail e chioschi industriali su misura. Con dimensioni di soli **180 × 125 × 29 mm** e un peso di **430 g**, abbina un motore RF Gen2v2 da **1.000 tag/s** a un computer aperto con **Linux embedded** in grado di eseguire container **Docker** personalizzati direttamente sul dispositivo edge.

Disponibile sia in configurazione standard a **4 porte (`FR22`)** sia nella variante **4+1 (`FR22+1`)** dotata di antenna phased array integrata e orientabile via software, il lettore mette inoltre a disposizione un bus di espansione laterale proprietario per agganciare moduli **4G LTE / GPS** o **RS-232 / CAN** senza gateway esterni.

## Link budget RF e architettura dei connettori SMA

A differenza della maggior parte dei lettori fissi nordamericani standardizzati su connettori RP-TNC, il Brady FR22 adotta **4 porte coassiali SMA femmina (50 Ω)**, richiedendo pigtail SMA-a-RP-TNC o SMA-a-N quando collegato a comuni antenne a pannello di terze parti. Secondo la norma ETSI EN 302 208 (max 2 W ERP $\approx 35,15\text{ dBm EIRP}$), occorre calibrare la potenza TX condotta $P_{\text{TX}}$ in funzione dell'attenuazione del cavo $L_{\text{cable}}$ e del guadagno dell'antenna circolare $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Taratura per varchi ETSI:** Con un jumper LMR-240 da 3 m ($L_{\text{cable}} \approx 0,72\text{ dB}$ a 866 MHz) e un'antenna a polarizzazione circolare da $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ di guadagno lineare effettivo), l'uscita massima ETSI di **+30,0 dBm (1 W)** dell'FR22 eroga $\approx 34,8\text{ dBm EIRP}$, raggiungendo il limite legale di 2 W ERP su **IEEE 802.3af PoE** standard.
* **Opzione antenna integrata FR22+1:** Combina quattro porte SMA esterne con un'antenna multi-elemento integrata controllabile via software, consentendo la copertura dall'alto con una sola unità insieme alle antenne di zona laterali.

## Matrice alimentazione, rete, GPIO ed espansione modulare

L'FR22 integra Ethernet cablato, radio wireless native, I/O industriali optoisolati ed espansione modulare a innesto in un unico chassis a basso profilo:

| Interfaccia / Sottosistema | Specifica tecnica | Ruolo nell'integrazione industriale |
| :--- | :--- | :--- |
| **Ethernet e PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Backhaul verso host e alimentazione su cavo singolo (PoE+ consigliato con moduli di espansione) |
| **Alimentazione DC ausiliaria** | Ingresso morsettiera industriale 12 … 24 VDC | Collegamento diretto a quadri PLC 12 V / 24 V o bus di AGV e carrelli elevatori |
| **Wireless nativo** | Wi-Fi (802.11a/b/g/n) e Bluetooth 4.2 integrati | Installazione senza cavi laddove non siano disponibili prese Ethernet |
| **GPIO optoisolato** | 4 × Digital IN (max 24 VDC) · 4 × Digital OUT (max 24 VDC / 50 mA) | Barriere fotoelettriche, spire induttive, colonne luminose a LED e interblocchi PLC |
| **Bus di espansione laterale** | Interfaccia hardware modulare a innesto rapido | Aggiunge moduli opzionali cellulari **4G LTE + GNSS** o porte seriali **RS-232 / CAN** |

*Nota ambientale:* Lo chassis base dell'FR22 ha grado di protezione **IP20**, destinato a controsoffitti interni, retrobottega o quadri elettrici NEMA/IP65.

## Edge computing ed ecosistema software

1. **Runtime container Docker:** Gli integratori possono distribuire microservizi personalizzati in Python, Node.js, C++ o Go direttamente in container Docker isolati sul lettore per filtrare gli EPC, dedurre la direzione di passaggio e scrivere su database ERP/WMS.
2. **Protocolli IoT e industriali nativi:** L'interfaccia web integrata supporta pubblicazione verso broker **MQTT**, webhook **HTTP/REST**, **EPCglobal LLRP** e **Nordic ID NUR API** senza middleware esterno.
3. **Gestione della flotta:** Compatibile con la piattaforma cloud **Brady / Nordic ID RADEA** per telemetria remota di stato, rotazione dei certificati e aggiornamenti firmware OTA.

## Domande frequenti (FAQ)

### Che tipo di cavi antenna sono necessari per il Brady FR22?

Il Brady FR22 utilizza connettori RF **SMA femmina** anziché RP-TNC. Per collegare normali antenne a pannello UHF RFID commerciali (solitamente dotate di connettori RP-TNC femmina o N femmina), specificare cavi coassiali con spina **SMA maschio** lato lettore.

### Quando è necessario IEEE 802.3at (PoE+) rispetto allo standard 802.3af PoE?

Il lettore base FR22 opera alla massima potenza RF con **IEEE 802.3af PoE** standard. Tuttavia, se si collegano moduli di espansione laterali ad alto assorbimento (come il **modem cellulare 4G LTE**) o si alimentano sensori esterni dal lettore, è necessario **IEEE 802.3at PoE+** (oppure un'alimentazione esterna 12–24 VDC).

### Come si confronta il Brady FR22 con l'Impinj R700?

Entrambi i lettori eseguono Linux embedded con hosting di applicazioni locali, API MQTT/REST e LLRP. L'**Impinj R700** offre sensibilità di ricezione superiore (**-92/-93 dBm**), supporto Impinj Gen2X, Gigabit Ethernet e protezione IP50 per varchi logistici ad alta velocità. Il **Brady FR22** eccelle per flessibilità modulare, offrendo container **Docker** nativi, **Wi-Fi/Bluetooth** integrati, moduli agganciabili **4G LTE / CAN** e connettori **SMA** in un ingombro inferiore.
