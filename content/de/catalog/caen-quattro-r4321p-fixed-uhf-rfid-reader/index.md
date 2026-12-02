---
title: "CAEN Quattro stationäres UHF-RFID-Lesegerät (Modell R4321P, 4-Port)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktes 4-Port stationäres RAIN UHF-RFID-Lesegerät mit bis zu +31.5 dBm leitungsgebundener TX-Ausgangsleistung (ETSI), -84 dBm Empfängerempfindlichkeit, IEEE 802.3af PoE, eingebettetem Debian Linux und optoentkoppelten GPIOs."
translationKey: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "WR4321PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "4 monostatische RP-TNC-Antennenports (50 Ω), die bis zu +31.5 dBm (1.4 W) leitungsgebundene TX-Ausgangsleistung in ETSI-Bändern liefern"
  - "-84 dBm Empfängerempfindlichkeit mit Gen2 Dense Reader Mode (DRM)-Verwaltung"
  - "Ein-Kabel-Stromversorgung über IEEE 802.3af PoE (12.95 W) oder externe 5 VDC (12 W) Stromversorgung"
  - "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) Prozessor, der eingebettetes Debian Linux mit interner Skripting- und Java-Unterstützung ausführt"
  - "4 optoentkoppelte GPIO-Leitungen (2 IN / 2 OUT) über eine 10-polige Schraubklemmleiste in einem schlanken 27-mm-Gehäuse"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Fixed Reader"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "HF-Eigenschaften"
    label: "Frequenzband (ETSI / FCC)"
    value: "865.600–867.600 (4 Kanäle) / 902–928 (50 Kanäle)"
    unit: "MHz"
  - group: "HF-Eigenschaften"
    label: "Leitungsgebundene TX-Ausgangsleistung"
    value: "Bis zu +31.5 (1.4 W ETSI) / Bis zu +30.0 (1 W FCC)"
    unit: "dBm"
  - group: "HF-Eigenschaften"
    label: "Max. Empfängerempfindlichkeit"
    value: "-84"
    unit: "dBm"
  - group: "Rechenleistung & Software"
    label: "Prozessor & Betriebssystem"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Eingebettetes Debian Linux"
  - group: "Strom & Schnittstellen"
    label: "Stromversorgungsoptionen"
    value: "IEEE 802.3af PoE (12.95 W) oder 5 VDC (12 W)"
  - group: "Mechanik & Umgebung"
    label: "Abmessungen & Gewicht"
    value: "210 × 140 × 27 · 740"
    unit: "g"
documents:
  - title: "CAEN Quattro (R4321P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Caen_R4321P_Quattro_datasheet.pdf"
    lang: "EN"
  - title: "CAEN Quattro (R4321P) — Technical Information Manual (Rev. 05)"
    docType: "manual"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/R4321P_Quattro_Technical-Information-Manual_Rev_05.pdf"
    version: "Rev. 05"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Technischer Überblick & Systemrolle

Das **CAEN Quattro (Modell R4321P)** ist ein kompaktes, 4-Port stationäres RAIN-UHF-RFID-Lesegerät, das für Einzelhandelsportale, intelligente Regale und Engpässe in Lagern entwickelt wurde. Mit einem schlanken Profil von nur **27 mm** liefert es bis zu **+31.5 dBm (1.4 W)** leitungsgebundene Ausgangsleistung über vier monostatische RP-TNC-Ports. 

Angetrieben von einem **ARM9 @ 400 MHz**-Prozessor mit eingebettetem **Debian Linux** unterstützt das Gerät lokale Java-Anwendungen, benutzerdefiniertes Skripting und die direkte Verbindung von USB-Peripheriegeräten ohne die Notwendigkeit eines externen PCs.

## Hauptspezifikationen & Schnittstellen

* **HF & Strom:** Läuft auf ETSI/FCC-Frequenzen mit bis zu +31.5 dBm Leistung, -84 dBm Empfindlichkeit und standardmäßiger **IEEE 802.3af PoE**-Stromversorgung (12.95 W) oder 5 VDC.
* **Konnektivität & I/O:** Verfügt über Gigabit-Ethernet, USB-Host/Device-Ports und 2 optoentkoppelte digitale Eingänge / 2 Solid-State-Relais-Ausgänge über eine Schraubklemmleiste.
* **Umgebung:** Untergebracht in einem IP30-zertifizierten Gehäuse, das für den Innenbetrieb von -10 °C bis +55 °C ausgelegt ist.

## Häufig gestellte Fragen (FAQ)

* **Benötigt es PoE+ (802.3at)?** Nein, die volle +31.5 dBm Leistung wird mit Standard-**IEEE 802.3af PoE** oder einer 5 VDC-Versorgung erreicht.
* **Wofür wird der USB-Host-Port verwendet?** Er ermöglicht den Anschluss externer Peripheriegeräte wie Barcode-Scanner oder Drucker direkt an den Linux-basierten Leser.
* **Wie vergleicht es sich mit dem CAEN Lepton4 (R4328P)?** Beide teilen sich identische Abmessungen (210 × 140 × 27 mm), 4 RP-TNC-Ports und PoE-Spezifikationen, während das Lepton4 auf den Impinj E710-Chip aktualisiert wurde, um eine verbesserte Empfindlichkeit von -90 dBm zu erreichen.
