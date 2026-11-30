---
title: "Impinj R700 Series industrielle 4-Port RAIN RFID-Lesegeräte (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Lesegeräte für den Unternehmenseinsatz (R700v1, R700v2, R720) mit Unterstützung für EPC Gen2v2 und Impinj Gen2X™, Linux-basierter Edge-Verarbeitung, PoE/PoE+-Stromversorgung und bis zu 1100 Tags/s Leserate."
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
  - "Unterstützung für EPCglobal UHF Gen2 v2 / ISO 18000-63 und Impinj Gen2X™-Protokoll"
  - "4 monostatische RP-TNC-Ports (50 Ω) · Leserate bis zu 1.100 Tags/s"
  - "Flexible Stromversorgung: PoE (802.3af) oder PoE+ (802.3at) mit LLDP-Verhandlung"
  - "Eingebettetes Linux-OS mit nativer REST API, LLRP und MQTT-Unterstützung"
  - "Gehäuse aus Druckguss-Aluminium, Schutzart IP50, MIL-STD-810G Schock-/Vibrationsbeständigkeit"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge Processing"
specs:
  - group: "HF-Architektur"
    label: "Frequenzbänder"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japan: 916.7–920.9"
    unit: "MHz"
  - group: "HF-Architektur"
    label: "Leitungsgebundene TX-Ausgangsleistung"
    value: "10 … 33 (0.25 dB Schritt, regionsabhängig)"
    unit: "dBm"
  - group: "HF-Architektur"
    label: "Empfängerempfindlichkeit"
    value: "-93 (Typisch CISC 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "HF-Architektur"
    label: "Luftschnittstellen-Protokolle"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "HF-Architektur"
    label: "Antennenports"
    value: "4 × Monostatische RP-TNC (50 Ω)"
  - group: "HF-Architektur"
    label: "Spitzen-Leserate"
    value: "bis zu 1.100"
    unit: "Tags/s"
  - group: "Rechenleistung & Speicher"
    label: "Prozessor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1.4 GHz ARM"
  - group: "Rechenleistung & Speicher"
    label: "Speicher"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1.6 GHz bei R700v2)"
  - group: "Rechenleistung & Speicher"
    label: "Custom App Partition (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Rechenleistung & Speicher"
    label: "Betriebssystem"
    value: "Sicheres Linux (Kernel 6.6 oder 5.10) mit Impinj Octane Firmware"
  - group: "Strom & Schnittstellen"
    label: "Netzwerk & Strom"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Strom & Schnittstellen"
    label: "USB-Anschluss"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Strom & Schnittstellen"
    label: "Optoentkoppelte GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-polig, 3.81 mm)"
  - group: "Mechanik & Umgebung"
    label: "Schutzart"
    value: "IP50 (Druckguss-Aluminium)"
  - group: "Mechanik & Umgebung"
    label: "Betriebstemperatur"
    value: "-20 … +55 (bei 31.5 dBm) / -20 … +50 (bei 33 dBm)"
    unit: "°C"
  - group: "Mechanik & Umgebung"
    label: "Abmessungen & Gewicht"
    value: "21.4 × 14.9 × 3.0 (ohne Halterung) · 0.96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series RAIN RFID Readers Datasheet (1)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v1.0"
    lang: "UK"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Technischer Überblick & Systemrolle

Die Impinj R700-Serie (R700v1, R700v2, R720) sind 4-Port-RAIN-RFID-Lesegeräte für den Unternehmenseinsatz, entwickelt für leistungsstarke IoT-Deployments. Basierend auf fortschrittlichen HF-Kernen, die EPC Gen2v2 und Impinj Gen2X™ unterstützen, liefern sie bis zu 1.100 Lesevorgänge/Sekunde mit einer typischen Empfängerempfindlichkeit von -93 dBm. Das eingebettete Linux-OS bietet eine sichere, aktualisierbare Umgebung für die Edge-Datenverarbeitung mit nativer MQTT-, REST API- und LLRP-Unterstützung, wodurch der Bedarf an schwerfälliger Middleware entfällt.

## HF-Linkbudget & Leistungskalibrierung

Die maximale leitungsgebundene Sendeleistung beträgt 33 dBm (2 W) bei PoE+-Stromversorgung. In ETSI-Regionen liegt die regulatorische Abstrahlgrenze bei 2 W ERP (≈ 35.15 dBm EIRP bezogen auf einen Dipol). Bei Verwendung einer zirkular polarisierten Antenne mit 8 dBiC Gewinn (effektiver linearer Gewinn ≈ 5.5–6 dBi) muss die leitungsgebundene Leistung auf ≈ 29 dBm reduziert werden, um die EIRP-Grenzwerte einzuhalten. In FCC/SRRC-Regionen ist die volle leitungsgebundene Leistung von 33 dBm zulässig.

## Strom- & GPIO-Matrix

| Modell | PoE (802.3af) | PoE+ (802.3at) | Hinweis |
| --- | --- | --- | --- |
| R700v1 | Unterstützt (max. 30 dBm) | Unterstützt (max. 33 dBm) | LLDP-Verhandlung |
| R700v2 | Nicht unterstützt | Erforderlich (max. 33 dBm) | Erfordert PoE+ für alle Modi |
| R720 | Unterstützt (max. 20 dBm) | Unterstützt (max. 33 dBm) | LLDP-Verhandlung |

GPIO (2 IN / 3 OUT) ist vollständig optoentkoppelt. Stecker: Phoenix Contact 9-polig, 3.81 mm Raster. Eingänge akzeptieren 3–30 V (Logik 1), Ausgänge bieten Schaltung bis zu 1.5 A (Source/Sink).

## Häufig gestellte Fragen (FAQ)

**Kann das Lesegerät über Standard-PoE (802.3af) betrieben werden?**
Ja, für die Modelle R700v1 und R720, aber die maximale Sendeleistung ist begrenzt (30 dBm bzw. 20 dBm). Das Modell R700v2 erfordert PoE+ für jeden Betrieb.

**Was bietet die Unterstützung von Impinj Gen2X™?**
Es ist eine Erweiterung des RAIN-Standards, die die Inventargeschwindigkeit verbessert, die Lesereichweite erhöht und große Tag-Populationen effizient verwaltet, wobei es nahtlos neben Standard-Gen2-Tags ohne Konflikte funktioniert.

**Wie viel geräteinterner Speicher steht für benutzerdefinierte Anwendungen zur Verfügung?**
Die Custom Application Partition (CAP) bietet 256 MB auf R700v1/R720 und 768 MB auf R700v2, wodurch robuste Edge-Verarbeitungslogik direkt auf dem Lesegerät bereitgestellt werden kann.
