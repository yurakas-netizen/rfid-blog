---
title: "Lecteurs RAIN RFID industriels 4 ports série Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Lecteurs de classe entreprise (R700v1, R700v2, R720) compatibles EPC Gen2v2 et Impinj Gen2X™, traitement Edge sous Linux embarqué, alimentation PoE/PoE+ et débit jusqu'à 1 100 tags/s."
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
  - "Prise en charge EPCglobal UHF Gen2 v2 / ISO 18000-63 et du protocole Impinj Gen2X™"
  - "4 ports monostatiques RP-TNC (50 Ω) · vitesse de lecture jusqu'à 1 100 tags/s"
  - "Alimentation flexible : PoE (802.3af) ou PoE+ (802.3at) avec négociation LLDP"
  - "Système Linux embarqué avec prise en charge native des API REST, LLRP et MQTT"
  - "Châssis en aluminium moulé sous pression, indice IP50, résistance chocs/vibrations MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Traitement Edge"
specs:
  - group: "Architecture RF"
    label: "Bandes de fréquences"
    value: "ETSI : 865–868, 915–921 · FCC : 902–928 · Japon : 916,7–920,9"
    unit: "MHz"
  - group: "Architecture RF"
    label: "Puissance TX conduite"
    value: "10 … 33 (pas de 0,25 dB, selon région)"
    unit: "dBm"
  - group: "Architecture RF"
    label: "Sensibilité en réception"
    value: "-93 (Typique CISC 90 % PSR), Idéale : -94"
    unit: "dBm"
  - group: "Architecture RF"
    label: "Protocoles radio"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Architecture RF"
    label: "Ports d'antenne"
    value: "4 × RP-TNC monostatiques (50 Ω)"
  - group: "Architecture RF"
    label: "Vitesse de lecture maximale"
    value: "jusqu'à 1 100"
    unit: "tags/s"
  - group: "Calcul et mémoire"
    label: "Processeur"
    value: "R700v1/v2 : Dual-Core 1 GHz · R720 : Quad-Core 1,4 GHz ARM"
  - group: "Calcul et mémoire"
    label: "Mémoire"
    value: "1 Go Flash · 1 Go RAM (LPDDR4 1,6 GHz sur R700v2)"
  - group: "Calcul et mémoire"
    label: "Partition d'applications (CAP)"
    value: "256 Mo (R700v1/R720) · 768 Mo (R700v2)"
  - group: "Calcul et mémoire"
    label: "Système d'exploitation"
    value: "Linux sécurisé (noyau 6.6 ou 5.10) avec firmware Impinj Octane"
  - group: "Alimentation et interfaces"
    label: "Réseau et alimentation"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Alimentation et interfaces"
    label: "Connectivité USB"
    value: "3 × USB Type-A hôte · 1 × Micro-USB périphérique"
  - group: "Alimentation et interfaces"
    label: "GPIO opto-isolés"
    value: "2 × IN · 3 × OUT (bornier Phoenix Contact 9 broches 3,81 mm)"
  - group: "Mécanique et environnement"
    label: "Indice de protection"
    value: "IP50 (aluminium moulé sous pression)"
  - group: "Mécanique et environnement"
    label: "Température de fonctionnement"
    value: "-20 … +55 (à 31,5 dBm) / -20 … +50 (à 33 dBm)"
    unit: "°C"
  - group: "Mécanique et environnement"
    label: "Dimensions et masse"
    value: "21,4 × 14,9 × 3,0 (hors équerres) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Fiche technique (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Aperçu technique et rôle système

La série **Impinj R700** (R700v1, R700v2, R720) rassemble des lecteurs RAIN RFID 4 ports de classe entreprise conçus pour les déploiements IoT industriels exigeants. Bâtis autour de cœurs RF avancés compatibles EPC Gen2v2 et **Impinj Gen2X™**, ils délivrent jusqu'à **1 100 lectures/seconde** avec une sensibilité typique en réception de **-93 dBm**. Le système Linux embarqué offre un environnement sécurisé et évolutif pour le traitement de données en périphérie (edge) avec prise en charge native MQTT, API REST et LLRP, supprimant le besoin de middleware lourd.

## Bilan de liaison RF et calibration de puissance

La puissance d'émission conduite maximale atteint **33 dBm (2 W)** sous alimentation PoE+. Dans les régions ETSI, la limite réglementaire rayonnée est fixée à 2 W ERP ($\approx 35{,}15\text{ dBm EIRP}$ par rapport à un dipôle). Avec une antenne à polarisation circulaire de 8 dBiC de gain (gain linéaire effectif $\approx 5{,}5\text{–}6\text{ dBi}$), la puissance conduite doit être ramenée à $\approx 29\text{ dBm}$ pour respecter les limites EIRP. Dans les régions FCC/SRRC, la sortie conduite complète de 33 dBm est autorisée.

## Matrice d'alimentation et GPIO

| Modèle | PoE (802.3af) | PoE+ (802.3at) | Remarque |
| --- | --- | --- | --- |
| R700v1 | Pris en charge (max 30 dBm) | Pris en charge (max 33 dBm) | Négociation LLDP |
| R700v2 | Non pris en charge | Requis (max 33 dBm) | Exige PoE+ dans tous les modes |
| R720 | Pris en charge (max 20 dBm) | Pris en charge (max 33 dBm) | Négociation LLDP |

Les E/S **GPIO (2 IN / 3 OUT)** sont entièrement opto-isolées sur bornier Phoenix Contact 9 broches au pas de 3,81 mm. Les entrées acceptent 3–30 V (niveau logique 1) et les sorties commutent jusqu'à 1,5 A (Source/Sink).

## Foire aux questions (FAQ)

**Le lecteur peut-il être alimenté en PoE standard (802.3af) ?**
Oui pour les modèles R700v1 et R720, mais la puissance d'émission maximale sera plafonnée (respectivement 30 dBm et 20 dBm). Le modèle R700v2 exige impérativement une alimentation PoE+ (802.3at) pour fonctionner.

**Qu'apporte la prise en charge d'Impinj Gen2X™ ?**
Il s'agit d'une extension du standard RAIN qui accélère l'inventaire, augmente la portée de lecture et optimise la gestion des très fortes densités de tags, tout en coexistant sans conflit avec les tags Gen2 standard.

**De combien de mémoire dispose-t-on sur le lecteur pour des applications personnalisées ?**
La partition d'application personnalisée (*Custom Application Partition*, CAP) offre **256 Mo** sur R700v1/R720 et **768 Mo** sur R700v2, permettant d'héberger une logique de traitement edge avancée directement sur le lecteur.
