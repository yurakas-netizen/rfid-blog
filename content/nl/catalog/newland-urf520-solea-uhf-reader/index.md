---
title: "Newland URF520 Solea industriële UHF RFID-lezer (4-poorts, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Industriële 4-poorts UHF RFID-lezer op basis van de Impinj E710-chip, met PoE/PoE+-ondersteuning, opto-geïsoleerde GPIO, 1000-tag edge-cache en automatische antennefoutdetectie."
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
priceUnit: "/ stuk"
commentsMode: "all"
math: true
highlights:
  - "Impinj E710 RF-kern · ontvangergevoeligheid < -84 dBm · tot 900 tags/s"
  - "4 TNC-poorten met automatische antenne-aanwezigheids- en statusdetectie"
  - "Flexibele voeding: DC 9–24 V, PoE (802.3af) of PoE+ (802.3at), 10,5 W verbruik"
  - "Ingebouwde 1000-tag EPC-cache voor duplicaatfiltering aan de edge"
  - "Aluminiumlegering IP53-behuizing · -20…+60 °C bereik · omgevingstemperatuurdetectie"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Edge-filtering"
specs:
  - group: "RF-architectuur"
    label: "Frequentieband"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "RF-architectuur"
    label: "Uitgangsvermogen"
    value: "5 … 33 (±1 stap)"
    unit: "dBm"
  - group: "RF-architectuur"
    label: "Ontvangergevoeligheid"
    value: "< -84"
    unit: "dBm"
  - group: "RF-architectuur"
    label: "Luchtinterfaceprotocollen"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "RF-architectuur"
    label: "Antennepoorten"
    value: "4 × TNC (50 Ω) met aanwezigheidsdetectie"
  - group: "RF-architectuur"
    label: "Nominaal leesbereik"
    value: "> 14 (met 8 dBi-antenne, ALN9740-tag)"
    unit: "m"
  - group: "RF-architectuur"
    label: "Piek leessnelheid"
    value: "≥ 900"
    unit: "tags/s"
  - group: "RF-architectuur"
    label: "Frequentiemodus"
    value: "FHSS (Frequency Hopping) of FF (Vaste frequentie)"
  - group: "Gegevensverwerking"
    label: "Leesmodi"
    value: "Real-time (continu) of op basis van trigger"
  - group: "Gegevensverwerking"
    label: "Tag-cache"
    value: "1000 (on-device duplicaatfiltering)"
  - group: "Gegevensverwerking"
    label: "Omgevingstemperatuurdetectie"
    value: "Ingebouwde omgevingstemperatuursensor"
  - group: "Interfaces en voeding"
    label: "Netwerk"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfaces en voeding"
    label: "Seriële interfaces"
    value: "RS-232 · RS-485"
  - group: "Interfaces en voeding"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfaces en voeding"
    label: "GPIO"
    value: "4 × IN (optocoupler) · 4 × OUT (relais)"
  - group: "Interfaces en voeding"
    label: "DC-ingang"
    value: "9 … 24 (nominaal 12 V / 3 A)"
    unit: "VDC"
  - group: "Interfaces en voeding"
    label: "Energieverbruik"
    value: "10,5"
    unit: "W"
  - group: "Mechanisch en omgeving"
    label: "Behuizing"
    value: "Aluminiumlegering (effectieve warmteafvoer)"
  - group: "Mechanisch en omgeving"
    label: "Beschermingsgraad"
    value: "IP53"
  - group: "Mechanisch en omgeving"
    label: "Bedrijfstemperatuur"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mechanisch en omgeving"
    label: "Opslagtemperatuur"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mechanisch en omgeving"
    label: "Luchtvochtigheid"
    value: "5–95 (niet-condenserend)"
    unit: "%"
  - group: "Mechanisch en omgeving"
    label: "Afmetingen (B×H×D)"
    value: "227 × 166 × 42 (met beugel: 256 × 166 × 42)"
    unit: "mm"
  - group: "Mechanisch en omgeving"
    label: "Gewicht"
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
## Technisch overzicht en systeemrol

De Newland URF520 Solea is een compacte industriële UHF-lezer op basis van de Impinj E710-chip, geoptimaliseerd voor zelfscankassa's, magazijnlaaddeuren en transportbandlijnen. Hij ondersteunt gelijktijdige aansluiting van maximaal 4 antennes via TNC-interfaces voor multi-zonedekking vanaf één controller. De ingebouwde hardware-cache voor 1000 EPC's filtert duplicaten aan de edge en verlaagt zo de netwerkbelasting. Opto-geïsoleerde GPIO-ingangen en relaisuitgangen maken directe koppeling met fotocellen, inductielussen en signaaltorens mogelijk zonder tussenliggende PLC's.

## RF-linkbudget en vermogenskalibratie

Het leesbereik van >14 m wordt opgegeven voor open ruimte met een 8 dBi-antenne en ALN9740-tag. In ETSI-regio's maximeren voorschriften het uitgestraalde vermogen op 2 W ERP (≈ 33 dBm ERP of 35,15 dBm EIRP ten opzichte van een dipool). Voor een circulair gepolariseerde antenne met 8 dBiC versterking (effectieve lineaire versterking ≈ 5,5–6 dBi) moet het maximaal toegestane geleide TX-vermogen worden teruggebracht tot ≈ 27,5–28 dBm om binnen de EIRP-limieten te blijven. In FCC/SRRC-regio's is het volledige geleide vermogen van 33 dBm (2 W) toegestaan.

## Leesmodi en edge-filtering

- **Real-time modus:** Continu scannen met directe gegevensverzending via TCP-IP of seriële poorten.
- **Trigger-modus:** Scannen wordt uitsluitend geactiveerd na een extern signaal (bijv. doorbreken van een lichtscherm), wat zorgt voor exacte tijdsuitlijning van de leesgebeurtenis.
- **Caching:** Intern geheugen slaat tot 1000 unieke EPC's op en onderdrukt herhaalde uitlezingen van dezelfde tag in het antenneveld, wat CPU en bandbreedte bespaart.

## Matrix voor voeding en interfaces

| Voedingsbron | Specificatie | Opmerking |
| --- | --- | --- |
| PoE+ (802.3at) | Tot 30 W via RJ-45 | Aanbevolen voor vereenvoudigde bekabeling (data + voeding in één kabel) |
| PoE (802.3af) | Tot 15,4 W via RJ-45 | Volledig ondersteund dankzij laag verbruik (10,5 W) |
| DC-adapter | 9–24 VDC (12 V / 3 A nominaal) | Redundante of primaire voeding via klemmenstrook |

De 4 IN / 4 OUT GPIO-matrix is volledig opto-geïsoleerd en beschermt de elektronica van de lezer tegen industriële elektrische storingen en spanningspieken van externe machines.

## Veelgestelde vragen (FAQ)

**Detecteert de URF520 losgekoppelde of defecte antennes?**
Ja. Het apparaat detecteert automatisch de aanwezigheid en operationele status van elke aangesloten antenne. Bij een kabelbreuk, geoxideerd contact of impedantiemisfit meldt het systeem direct een storing, wat handmatig kabelonderzoek overbodig maakt.

**Hoe gaat de URF520 om met duplicaten tijdens continu lezen?**
De 1000-tag hardwarecache filtert herhaalde lezingen op apparaatniveau. Alleen nieuwe of gewijzigde tagdata worden naar het netwerk verzonden, wat bandbreedte en hostcapaciteit spaart.

**Kan het apparaat alleen via PoE worden gevoed zonder externe voeding?**
Ja. Het typische verbruik is 10,5 W, wat ruim binnen het 802.3af-budget (15,4 W) en moeiteloos binnen 802.3at (PoE+, 30 W) past. Een aparte DC-ingang is alleen nodig voor redundantie of omgevingen zonder PoE-switch.
