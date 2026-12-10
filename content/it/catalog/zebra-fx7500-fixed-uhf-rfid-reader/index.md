---
title: "Lettore fisso UHF RFID Zebra FX7500 (2/4 porte, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Lettore fisso compatto RAIN UHF RFID a 2 e 4 porte con sensibilità monostatica di -82 dBm, alimentazione PoE/PoE+, certificazione Plenum e architettura Linux embedded."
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
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "2 o 4 porte antenna monostatiche RP-TNC (50 Ω) con sensibilità -82 dBm e oltre 1.200 tag/s (FM0)"
  - "Uscita RF condotta fino a +31,5 dBm (via PoE+ 802.3at o 12–48 VDC) e +30,0 dBm via PoE standard (802.3af)"
  - "Processore ARM TI AM3505 (600 MHz) con 256 MB DRAM / 512 MB Flash e Linux embedded"
  - "2 ingressi optoisolati e 3 uscite optoisolate su morsettiera industriale"
  - "Chassis compatto certificato Plenum Area (IP53) con asole di fissaggio e attacco VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Varco retail"
  - "Certificato Plenum"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza TX condotta (PoE+ / DC)"
    value: "+10,0 … +31,5"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Potenza TX condotta (PoE 802.3af)"
    value: "+10,0 … +30,0"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Sensibilità massima di ricezione"
    value: "-82 (monostatica)"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Velocità massima di lettura"
    value: "1.200+ (modalità FM0)"
    unit: "tag/s"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Caratteristiche RF"
    label: "Porte antenna"
    value: "2 o 4 × RP-TNC femmina (50 Ω)"
  - group: "Calcolo e software"
    label: "Processore e memoria"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Calcolo e software"
    label: "Sistema operativo e API"
    value: "Linux embedded · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Calcolo e software"
    label: "Sicurezza di rete"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Alimentazione e connettività"
    label: "Interfacce di rete e USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Alimentazione e connettività"
    label: "Opzioni di alimentazione"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (intervallo 12–48 VDC)"
  - group: "Alimentazione e connettività"
    label: "GPIO optoisolato"
    value: "2 × IN · 3 × OUT (morsettiera)"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione e certificazione"
    value: "IP53 · Certificato UL 2043 Plenum Area"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-20 … +55"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Lo **Zebra FX7500** è un lettore RAIN UHF RFID compatto a basso profilo progettato per retrobottega interni, porte di negozi retail, armadi sanitari e installazioni a soffitto. Certificato secondo lo standard **UL 2043 Plenum Area**, può essere montato direttamente all'interno di canali d'aria HVAC e controsoffitti senza custodie ignifughe ausiliarie.

Disponibile in configurazioni monostatiche a **2 porte (`FX7500-2`)** e **4 porte (`FX7500-4`)**, adotta la medesima architettura Linux **TI AM3505 a 600 MHz** dell'industriale FX9600, supportando deduplicazione a bordo, **Zebra IoT Connector** (MQTT/HTTP) e **LLRP** con ingombro e costo ridotti per punto di lettura.

## Scalabilità di potenza RF e link budget normativo

L'FX7500 limita la potenza di trasmissione condotta a **+31,5 dBm** (contro +33,0 dBm sull'FX9600) e adegua il tetto massimo in base alla sorgente collegata:

* **PoE+ (IEEE 802.3at) o DC esterno (12–48 VDC):** Eroga l'intero intervallo da **+10,0 dBm a +31,5 dBm** su tutte le porte.
* **PoE standard (IEEE 802.3af):** Limita l'uscita RF condotta massima a **+30,0 dBm** (1 W).

Nella calibrazione di varchi sotto ETSI EN 302 208 (max 2 W ERP $\approx 35,15\text{ dBm EIRP}$), occorre considerare l'attenuazione del cavo coassiale $L_{\text{cable}}$ e il guadagno dell'antenna circolare $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Con un breve jumper LMR-195 da 2 m ($L_{\text{cable}} \approx 0,75\text{ dB}$ a 866 MHz) e un'antenna a pannello a polarizzazione circolare da $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ di guadagno lineare effettivo), impostare $P_{\text{TX}} = +30,0\text{ dBm}$ consente di raggiungere la massima ERP legale già su **802.3af PoE** standard senza aggiornare gli switch a PoE+.

## Matrice alimentazione, rete e GPIO optoisolato

Tutte le connessioni sono raggruppate su un unico lato per montaggio a parete, VESA ($75 \times 75\text{ mm}$) o controsoffitto:

| Interfaccia | Tipo di connettore | Specifica elettrica / protocollo | Ruolo di integrazione |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Dati verso host (LLRP / MQTT / REST) e alimentazione PoE primaria |
| **Alimentazione DC aus.** | Morsettiera / Jack | +24 VDC nominale (12 … 48 VDC) | Alimentazione esterna in assenza di switch PoE |
| **GPI (2 ingressi)** | Morsettiera | Ingressi optoisolati | Sensori di movimento a porta, trigger da barriera ottica |
| **GPO (3 uscite)** | Morsettiera | Uscite optoisolate | Segnalatori LED porta/EAS, avvisatori acustici |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Chiavette USB Wi-Fi/Bluetooth approvate o configurazione locale |

*Nota sullo chassis:* A differenza dell'FX9600, l'FX7500 rinuncia alla porta seriale DB9 RS-232 e riduce il GPIO a 2 ingressi / 3 uscite per mantenere l'ingombro compatto di $195,6 \times 149,9\text{ mm}$.

## Software edge e gestione flotta

1. **Zebra IoT Connector:** Agente embedded che formatta le letture filtrate in JSON e le invia via **MQTT** o **HTTP/HTTPS POST** direttamente a piattaforme cloud o broker locali.
2. **LLRP e Zebra RFID3 SDK:** Supporto standard EPCglobal LLRP affiancato da SDK C, .NET e Java per applicazioni di inventario dedicate.
3. **123RFID Desktop:** Utility Windows per profilatura potenza per porta, test velocità di lettura e aggiornamento firmware.

## Domande frequenti (FAQ)

### Quando scegliere Zebra FX7500 invece di FX9600?

Scegliere **FX7500** per negozi retail, uffici, armadi sanitari e varchi a soffitto dove contano compattezza, costo contenuto, certificazione **UL 2043 Plenum** e funzionamento con **802.3af PoE** standard (+30,0 dBm). Scegliere **FX9600** per banchine di carico gravose che richiedono 8 porte antenna, maggiore sensibilità (-86 dBm vs -82 dBm), uscita a +33,0 dBm o integrazione RS-232 verso PLC.

### L'FX7500 può funzionare a piena potenza su uno switch PoE 802.3af standard?

Su **802.3af PoE** standard l'FX7500 eroga fino a **+30,0 dBm** (1 W), valore già sufficiente per raggiungere il limite legale di 2 W ERP in area ETSI con antenne da 8,5 dBiC e tratte coassiali corte. Per ottenere **+31,5 dBm** è necessario **802.3at PoE+** o un'alimentazione DC esterna.

### L'FX7500 dispone di Wi-Fi o RS-232 integrati?

No. Di serie la connettività di rete è Ethernet 10/100BaseT e non è presente una porta seriale DB9. La connettività wireless (Wi-Fi e Bluetooth) può essere aggiunta tramite adattatori USB compatibili sulla porta USB Type-A Host.
