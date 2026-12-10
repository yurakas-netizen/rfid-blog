---
title: "Lettore industriale UHF RFID a 4 porte CAEN Proton (Modello R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Lettore fisso rugged RAIN UHF RFID a 4 porte in custodia in alluminio IP65 con potenza TX condotta +31,5 dBm (ETSI), sensibilità -84 dBm, PoE o alimentazione industriale 9–36 VDC, RS-232 e Debian Linux embedded."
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
priceUnit: "/ pz."
commentsMode: "all"
math: true
highlights:
  - "4 porte antenna monostatiche RP-TNC (50 Ω) fino a +31,5 dBm (1,4 W) di potenza TX condotta in banda ETSI"
  - "Chassis robusto in alluminio pressofuso sigillato IP65 per magazzini polverosi, zone di lavaggio e reparti gravosi"
  - "Ingresso DC industriale ad ampio intervallo (9–36 VDC) in aggiunta a IEEE 802.3af PoE per carrelli elevatori o quadri PLC"
  - "Processore Atmel AT91SAM9G25 (ARM9 @ 400 MHz) con Debian Linux embedded, scripting interno e supporto Java"
  - "8 linee GPIO optoisolate (4 IN / 4 OUT) più porta seriale RS-232 per controllo diretto di PLC e linee automatiche"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Varco industriale"
  - "PoE"
  - "RS-232"
specs:
  - group: "Caratteristiche RF"
    label: "Banda di frequenza (ETSI / FCC)"
    value: "865,600–867,600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caratteristiche RF"
    label: "Potenza di uscita TX condotta"
    value: "+10,0 … +31,5 (ETSI) / +10,0 … +30,0 (FCC)"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Sensibilità massima di ricezione"
    value: "-84"
    unit: "dBm"
  - group: "Caratteristiche RF"
    label: "Protocolli di interfaccia aerea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Caratteristiche RF"
    label: "Porte antenna"
    value: "4 × RP-TNC femmina (50 Ω)"
  - group: "Calcolo e software"
    label: "Processore e memoria"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Calcolo e software"
    label: "Sistema operativo e app locali"
    value: "Debian Linux embedded · Motore di scripting integrato · Supporto Java"
  - group: "Calcolo e software"
    label: "Protocolli di integrazione host"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Interfaccia web"
  - group: "Alimentazione e interfacce"
    label: "Interfacce di rete e seriali"
    value: "Ethernet 10/100/1000Base-T · Seriale RS-232 · USB 2.0 Host"
  - group: "Alimentazione e interfacce"
    label: "Opzioni di alimentazione"
    value: "IEEE 802.3af PoE (12,95 W max) o 9 … 36 VDC (12 W max)"
  - group: "Alimentazione e interfacce"
    label: "GPIO optoisolato"
    value: "4 × IN optoisolati · 4 × OUT optoisolati (500 mA max)"
  - group: "Meccanica e ambiente"
    label: "Grado di protezione"
    value: "IP65 (custodia in alluminio a tenuta di polvere e getti d'acqua)"
  - group: "Meccanica e ambiente"
    label: "Temperatura operativa"
    value: "-20 … +55"
    unit: "°C"
  - group: "Meccanica e ambiente"
    label: "Dimensioni e peso"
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
## Panoramica ingegneristica e ruolo nel sistema

Il **CAEN Proton (Modello R4320P)** è il lettore fisso rugged di punta a 4 porte RAIN UHF RFID nella gamma CAEN RFID, sviluppato espressamente per stabilimenti industriali severi, baie di carico aperte, tunnel su nastro trasportatore e stazioni di lettura montate su veicoli o carrelli elevatori. Pur condividendo il collaudato cuore di calcolo **ARM9 @ 400 MHz** con Debian Linux del Quattro (R4321P), il Proton racchiude l'elettronica in uno chassis in alluminio **IP65** in grado di resistere a polvere intensa, lavaggi con getti d'acqua e temperature fino a **-20 °C**.

Oltre alla tenuta ambientale, il Proton amplia le interfacce di automazione industriale: raddoppia i canali I/O optoisolati a **4 ingressi / 4 uscite**, aggiunge una porta seriale nativa **RS-232** per l'integrazione con PLC legacy e accetta un ampio ingresso **9–36 VDC** oltre al classico **IEEE 802.3af PoE**.

## Link budget RF e taratura dei varchi

Con potenza condotta fino a **+31,5 dBm (1,4 W)** nelle regioni ETSI (+30,0 dBm FCC) e sensibilità di ricezione di **-84 dBm** con filtraggio Gen2 Dense Reader Mode (DRM), il Proton gestisce tratte coassiali lunghe su varchi di banchina ampi:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Configurazione varco di carico ampio:** Secondo ETSI EN 302 208 (max 2 W ERP $\approx 35,15\text{ dBm EIRP}$), abbinando 6 m di cavo coassiale LMR-240 ($L_{\text{cable}} \approx 1,45\text{ dB}$ a 866 MHz) a un'antenna a pannello a polarizzazione circolare da $8,5\text{ dBiC}$ ($\approx 5,5\text{ dBi}$ di guadagno lineare effettivo), è possibile impostare $P_{\text{TX}} = +31,0\text{ dBm}$ per raggiungere la massima ERP legale su entrambi i lati di una baia standard da 3,5 m.
* **Multiplexing delle 4 porte antenna:** Tutte e quattro le porte RP-TNC femmina sono schedulabili via firmware in modo indipendente con tempi di permanenza, livelli di potenza RF e profili di sessione Gen2 (S0–S3) dedicati per prevenire letture spurie tra zone adiacenti.

## Matrice industriale alimentazione, seriale e GPIO optoisolato

| Interfaccia | Specifica | Ruolo nell'integrazione industriale |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Backhaul Gigabit e alimentazione PoE su cavo singolo |
| **Ingresso DC ad ampio range** | 9 … 36 VDC (12 W max) | Connessione diretta a batterie carrelli 12 V / 24 V o linee PLC |
| **GPI (4 ingressi)** | Ingressi digitali optoisolati | Doppie fotocellule di direzione, spire induttive a pavimento, finecorsa baia |
| **GPO (4 uscite)** | Relè a stato solido optoisolati (500 mA max) | Semafori OK/Scarto, deviatori pneumatici, sirene |
| **Seriale RS-232** | Interfaccia seriale industriale | Comunicazione diretta ASCII/Easy2Read con PLC legacy e pese |
| **USB 2.0 Host** | Porta host USB Type-A | Chiavette Wi-Fi/cellulari approvate, lettori barcode o log locale USB |

## Edge computing ed ecosistema software

1. **Debian Linux embedded e scripting a bordo:** Esegue un sistema operativo Linux completo su 256 MB Flash / 128 MB RAM con motore di scripting integrato e runtime Java, permettendo filtraggio tag, logica direzionale e inoltro HTTP/TCP direttamente sul lettore anche in caso di caduta della rete.
2. **Protocollo CAEN Easy2Read e SDK:** API unificata in C, C#, Java e Python con piena portabilità del codice tra le famiglie hardware CAEN Quattro, Lepton4, Hex e Proton.
3. **Configuratore web e LLRP:** Configurazione da browser per profili RF, temporizzazioni antenna e trigger GPIO insieme al supporto standard EPCglobal LLRP per middleware WMS di terze parti.

## Domande frequenti (FAQ)

### Quali sono le principali differenze tra CAEN Proton (R4320P) e Quattro (R4321P)?

Pur condividendo le stesse prestazioni RF (+31,5 dBm condotti, -84 dBm di sensibilità) e lo stesso processore ARM9 Debian Linux, il **Proton (R4320P)** eleva la protezione ambientale da IP30 a **IP65**, estende la temperatura minima operativa da -10 °C a **-20 °C**, raddoppia il GPIO da 2-in/2-out a **4-in/4-out**, aggiunge una porta **RS-232** e supporta alimentazione ad ampio intervallo **9–36 VDC** anziché 5 VDC fissi.

### Il CAEN Proton può essere montato direttamente su un carrello elevatore o AGV?

Sì. L'ingresso ad ampio intervallo **9–36 VDC** si collega direttamente all'impianto elettrico a 12 V o 24 V del veicolo senza convertitori DC-DC esterni, mentre la custodia in alluminio **IP65** protegge da vibrazioni, polvere e intemperie.

### Il Proton eroga tutti i +31,5 dBm quando alimentato via PoE standard?

Sì. Come Quattro e Lepton4, il Proton raggiunge la piena potenza condotta di **+31,5 dBm (1,4 W)** con **IEEE 802.3af PoE** standard (12,95 W max), senza richiedere uno switch 802.3at PoE+.
