---
title: "Brady FR22 stationäres UHF-RFID-Lesegerät (4-Port, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modulares industrielles 4-Port stationäres RAIN-UHF-RFID-Lesegerät mit +30/+33 dBm leitungsgebundener TX-Ausgangsleistung, bis zu -84 dBm Empfängerempfindlichkeit, 1.000 Tags/s Leserate, IEEE 802.3af/at PoE+, Linux-Docker-Laufzeitumgebung und optionaler integrierter strahlformender Antenne."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "4 externe SMA-Antennenports (50 Ω) mit optionaler integrierter softwaregesteuerter Phased-Array-Antenne (Modell FR22+1)"
  - "Leitungsgebundene TX-Ausgangsleistung bis zu +30 dBm (ETSI 865–868 MHz) und +33 dBm (FCC 902–928 MHz) in 1-dB-Schritten mit 1.000 Tags/s Spitzenleserate"
  - "Eingebetteter Edge-Computer auf Linux-Basis mit Unterstützung für Docker-Container, MQTT, REST-APIs, LLRP und Nordic ID NUR API"
  - "Flexible industrielle Stromversorgung: IEEE 802.3af PoE, IEEE 802.3at PoE+ oder breitbandige 12–24 VDC-Versorgung"
  - "Modulare Erweiterungsbus-Schnittstelle zum Aufstecken von 4G LTE / GPS- oder industriellen RS-232 / CAN-Schnittstellenmodulen"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "HF-Eigenschaften"
    label: "Frequenzband (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "HF-Eigenschaften"
    label: "Leitungsgebundene TX-Ausgangsleistung"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · 1-dB-Schritt"
    unit: "dBm"
  - group: "HF-Eigenschaften"
    label: "Max. Empfängerempfindlichkeit"
    value: "-84"
    unit: "dBm"
  - group: "HF-Eigenschaften"
    label: "Spitzen-Leserate für Tags"
    value: "bis zu 1.000"
    unit: "Tags/s"
  - group: "HF-Eigenschaften"
    label: "Luftschnittstellen-Protokolle"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "HF-Eigenschaften"
    label: "Antennenports & Integrations-Option"
    value: "4 × SMA Female (50 Ω) + optionale integrierte Antenne (4+1)"
  - group: "Rechenleistung & Edge-Software"
    label: "Betriebssystem & Container"
    value: "Eingebettetes Linux · Docker-Container-Laufzeitumgebung · Web-Management-UI"
  - group: "Rechenleistung & Edge-Software"
    label: "Host-Integrationsprotokolle"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Strom & Schnittstellen"
    label: "Netzwerk & lokale Konnektivität"
    value: "10/100Base-T Ethernet (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Strom & Schnittstellen"
    label: "Stromversorgungsoptionen"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Strom & Schnittstellen"
    label: "Optoentkoppelte GPIO"
    value: "4 × optoentkoppelte Eingänge (max. 24 VDC) · 4 × optoentkoppelte Ausgänge (max. 24 VDC / 50 mA)"
  - group: "Strom & Schnittstellen"
    label: "Modularer Erweiterungsbus"
    value: "Snap-on-Seitenmodule für 4G LTE / GPS oder serielle RS-232 / CAN-Ports"
  - group: "Mechanik & Umgebung"
    label: "Schutzart"
    value: "IP20 (Basis-Aluminium/PC-Gehäuse)"
  - group: "Mechanik & Umgebung"
    label: "Betriebstemperatur"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanik & Umgebung"
    label: "Abmessungen & Gewicht"
    value: "180 × 125 × 29 · 430"
    unit: "g"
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
## Technischer Überblick & Systemrolle

Das **Brady FR22** (entwickelt auf der industriellen Plattform Nordic ID NUR2) ist ein kompaktes, modulares stationäres RAIN-UHF-RFID-Lesegerät, das für intelligente Fertigungslinien, automatisierte Lagerportale, Einzelhandels-Hinterräume und spezielle industrielle Kioske entwickelt wurde. Mit Maßen von nur **180 × 125 × 29 mm** und einem Gewicht von **430 g** kombiniert es einen Gen2v2-HF-Motor mit **1.000 Tags/s** mit einem offenen **eingebetteten Linux-Computer**, der benutzerdefinierte **Docker**-Container direkt am Edge ausführen kann.

Erhältlich sowohl in einer Standard-**4-Port- (`FR22`)** Konfiguration als auch in einer **4+1 (`FR22+1`)** Variante mit integrierter softwaregesteuerter Phased-Array-Antenne, bietet das Lesegerät auch einen proprietären seitlichen Erweiterungsbus zum Aufstecken von **4G LTE / GPS**- oder **RS-232 / CAN**-Modulen ohne externe Gateways.

## HF-Linkbudget & SMA-Stecker-Architektur

Im Gegensatz zu den meisten nordamerikanischen stationären Lesegeräten, die auf RP-TNC-Buchsen standardisiert sind, verwendet das Brady FR22 **4 koaxiale SMA Female-Ports (50 Ω)**, was die Verwendung von SMA-zu-RP-TNC- oder SMA-zu-N-Adapterkabeln erfordert, wenn Standard-Drittanbieter-Panelantennen angeschlossen werden. Gemäß ETSI EN 302 208 (max. 2 W ERP $\approx 35.15\text{ dBm EIRP}$) kalibrieren Sie die leitungsgebundene TX-Leistung $P_{\text{TX}}$ gegen die Speisedämpfung $L_{\text{cable}}$ und den zirkularen Antennengewinn $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **ETSI-Portal-Abstimmung:** Mit einem 3 m LMR-240-Jumper ($L_{\text{cable}} \approx 0.72\text{ dB}$ bei 866 MHz) und einer $8.5\text{ dBiC}$ zirkular polarisierten Antenne ($\approx 5.5\text{ dBi}$ effektiver linearer Gewinn) liefert die maximale ETSI-Ausgangsleistung des FR22 von **+30.0 dBm (1 W)** $\approx 34.8\text{ dBm EIRP}$, was genau an die legale 2-W-ERP-Grenze bei Standard-**IEEE 802.3af PoE**-Stromversorgung heranreicht.
* **FR22+1 integrierte Antennenoption:** Kombiniert vier externe SMA-Ports mit einer eingebauten softwaregesteuerten Mehr-Element-Antenne, wodurch eine Überkopf-Abdeckung von Türöffnungen mit einer einzigen Einheit zusammen mit seitlich montierten Zonenantennen möglich ist.

## Strom-, Netzwerk-, GPIO- & modulare Erweiterungsmatrix

Das FR22 vereint kabelgebundenes Ethernet, native drahtlose Funkmodule, industrielle optoentkoppelte E/A und Snap-on-Hardwareerweiterung in einem einzigen flachen Gehäuse:

| Schnittstelle / Subsystem | Technische Spezifikation | Rolle in der Industrieintegration |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Ein-Kabel-Host-Backhaul und Stromversorgung (PoE+ empfohlen mit Erweiterungsmodulen) |
| **Auxiliäre DC-Stromversorgung** | 12 … 24 VDC industrieller Klemmeneingang | Direkter Anschluss an 12 V / 24 V SPS-Schaltschränke oder AGV/Gabelstapler-Schienen |
| **Native Drahtlosverbindung** | Eingebautes Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Kabellose Bereitstellung, wo Ethernet-Anschlüsse nicht verfügbar sind |
| **Optoentkoppelte GPIO** | 4 × digitale Eingänge (max. 24 VDC) · 4 × digitale Ausgänge (max. 24 VDC / 50 mA) | Fotoelektrische Strahltrigger, induktive Bodenschleifen, LED-Signaltürme, SPS-Verriegelungen |
| **Seitlicher Erweiterungsbus** | Snap-on modulare Hardware-Schnittstelle | Fügt optionalen **4G LTE + GNSS**-Zell-Backhaul oder serielle **RS-232 / CAN**-Ports hinzu |

*Umgebungshinweis:* Das Basis-FR22 verfügt über eine **IP20**-Schutzart, die für Innenraumdecken, Einzelhandels-Hinterräume oder NEMA/IP65-Elektroschaltschränke vorgesehen ist.

## Edge-Compute & Software-Ökosystem

1. **Docker-Container-Laufzeitumgebung:** Integratoren können benutzerdefinierte Python-, Node.js-, C++- oder Go-Mikroservices direkt in isolierten Docker-Containern auf dem Lesegerät bereitstellen, um lokale EPC-Filterung, Richtungsableitung und ERP/WMS-Datenbankschreibvorgänge durchzuführen.
2. **Native IoT- & Industrie-Protokolle:** Die integrierte Web-UI unterstützt die Veröffentlichung über den **MQTT**-Broker, **HTTP/REST**-Webhooks, **EPCglobal LLRP** und die **Nordic ID NUR API** ohne externe Middleware.
3. **Flottenmanagement:** Kompatibel mit dem **Brady / Nordic ID RADEA** Cloud-Gerätemanagement für Remote-Gesundheitstelemetrie, Zertifikatsrotation und Over-the-Air-Firmware-Rollouts.

## Häufig gestellte Fragen (FAQ)

### Welche Art von Antennenkabeln werden für das Brady FR22 benötigt?
Das Brady FR22 verwendet **SMA Female**-HF-Steckverbinder anstelle von RP-TNC. Beim Anschließen von handelsüblichen UHF-RFID-Panelantennen (die typischerweise mit RP-TNC Female- oder N-Type Female-Buchsen enden), geben Sie Koaxialbaugruppen mit einem **SMA Male**-Stecker am Lesegeräte-Ende an.

### Wann ist IEEE 802.3at (PoE+) anstelle von Standard-802.3af-PoE erforderlich?
Das Basis-FR22-Lesegerät arbeitet bei voller HF-Ausgangsleistung mit Standard-**IEEE 802.3af PoE**. Wenn Sie jedoch stromhungrige seitliche Erweiterungsmodule (wie das **4G LTE-Zellmodem**) anschließen oder externe Sensoren vom Lesegerät aus mit Strom versorgen, ist **IEEE 802.3at PoE+** (oder eine 12–24 VDC-externe Versorgung) erforderlich, um die Stromreserve aufrechtzuerhalten.

### Wie vergleicht sich das Brady FR22 mit dem Impinj R700?
Beide Lesegeräte laufen auf eingebettetem Linux mit Hosting benutzerdefinierter Anwendungen, MQTT/REST-APIs und LLRP. Das **Impinj R700** bietet eine überlegene Empfängerempfindlichkeit von **-92/-93 dBm**, Impinj Gen2X-Unterstützung, Gigabit-Ethernet und IP50-Versiegelung für Hochgeschwindigkeits-Docktunnel. Das **Brady FR22** zeichnet sich durch modulare Flexibilität aus – es bietet native **Docker**-Container, eingebautes **Wi-Fi/Bluetooth**, Snap-on **4G LTE / CAN**-Erweiterungsmodule und **SMA**-Steckverbinder bei einem geringeren Hardware-Footprint.
