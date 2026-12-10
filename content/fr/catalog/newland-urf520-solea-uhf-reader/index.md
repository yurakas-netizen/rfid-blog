---
title: "Lecteur RFID UHF industriel Newland URF520 Solea (4 ports, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Lecteur RFID UHF industriel 4 ports basé sur la puce Impinj E710, avec PoE/PoE+, GPIO opto-isolés, cache edge de 1 000 tags et détection automatique des défauts d'antenne."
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
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "Cœur RF Impinj E710 · sensibilité en réception < -84 dBm · jusqu'à 900 tags/s"
  - "4 ports TNC avec détection automatique de présence et d'état des antennes"
  - "Alimentation flexible : 9–24 VCC, PoE (802.3af) ou PoE+ (802.3at), consommation 10,5 W"
  - "Mémoire cache EPC embarquée de 1 000 tags pour le filtrage local des doublons"
  - "Boîtier IP53 en alliage d'aluminium · plage -20…+60 °C · capteur de température ambiante"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Filtrage Edge"
specs:
  - group: "Architecture RF"
    label: "Bande de fréquences"
    value: "ETSI : 865–868 · FCC : 902–928 · SRRC : 920–925"
    unit: "MHz"
  - group: "Architecture RF"
    label: "Puissance de sortie"
    value: "5 … 33 (pas ±1)"
    unit: "dBm"
  - group: "Architecture RF"
    label: "Sensibilité en réception"
    value: "< -84"
    unit: "dBm"
  - group: "Architecture RF"
    label: "Protocoles radio"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "Architecture RF"
    label: "Ports d'antenne"
    value: "4 × TNC (50 Ω) avec détection de présence"
  - group: "Architecture RF"
    label: "Portée de lecture nominale"
    value: "> 14 (avec antenne 8 dBi, tag ALN9740)"
    unit: "m"
  - group: "Architecture RF"
    label: "Vitesse de lecture maximale"
    value: "≥ 900"
    unit: "tags/s"
  - group: "Architecture RF"
    label: "Mode fréquentiel"
    value: "FHSS (saut de fréquence) ou FF (fréquence fixe)"
  - group: "Traitement des données"
    label: "Modes de lecture"
    value: "Temps réel (continu) ou sur déclencheur (Trigger)"
  - group: "Traitement des données"
    label: "Cache de tags"
    value: "1 000 (dédoublonnage sur le lecteur)"
  - group: "Traitement des données"
    label: "Mesure de température ambiante"
    value: "Capteur thermique environnemental intégré"
  - group: "Interfaces et alimentation"
    label: "Réseau"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfaces et alimentation"
    label: "Interfaces série"
    value: "RS-232 · RS-485"
  - group: "Interfaces et alimentation"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfaces et alimentation"
    label: "GPIO"
    value: "4 × IN (optocoupleur) · 4 × OUT (relais)"
  - group: "Interfaces et alimentation"
    label: "Entrée CC"
    value: "9 … 24 (nominal 12 V / 3 A)"
    unit: "VCC"
  - group: "Interfaces et alimentation"
    label: "Consommation électrique"
    value: "10,5"
    unit: "W"
  - group: "Mécanique et environnement"
    label: "Boîtier"
    value: "Alliage d'aluminium (dissipation thermique efficace)"
  - group: "Mécanique et environnement"
    label: "Indice de protection"
    value: "IP53"
  - group: "Mécanique et environnement"
    label: "Température de fonctionnement"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mécanique et environnement"
    label: "Température de stockage"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mécanique et environnement"
    label: "Humidité"
    value: "5–95 (sans condensation)"
    unit: "%"
  - group: "Mécanique et environnement"
    label: "Dimensions (L×H×P)"
    value: "227 × 166 × 42 (avec support : 256 × 166 × 42)"
    unit: "mm"
  - group: "Mécanique et environnement"
    label: "Masse"
    value: "1,5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Fiche technique"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Aperçu technique et rôle système

Le **Newland URF520 Solea** est un lecteur UHF industriel compact fondé sur la puce **Impinj E710**, optimisé pour les caisses automatiques, portes de quai logistique et lignes de convoyage. Il accepte la connexion simultanée de 4 antennes via des ports TNC, assurant une couverture multi-zones depuis un seul contrôleur. Sa mémoire cache matérielle de **1 000 EPC** filtre les doublons directement en périphérie afin d'alléger la charge réseau. Les entrées opto-isolées et sorties relais permettent un raccordement direct aux cellules photoélectriques, boucles inductives et voyants sans automate intermédiaire.

## Bilan de liaison RF et calibration de puissance

La portée de lecture >14 m s'entend en espace libre avec une antenne 8 dBi et un tag ALN9740. En zone ETSI, la réglementation limite la puissance rayonnée à 2 W ERP ($\approx 33\text{ dBm ERP}$ ou $35{,}15\text{ dBm EIRP}$ par rapport à un dipôle). Avec une antenne à polarisation circulaire de 8 dBiC (gain linéaire effectif $\approx 5{,}5\text{–}6\text{ dBi}$), la puissance conduite maximale doit être réduite à $\approx 27{,}5\text{–}28\text{ dBm}$ pour respecter la limite EIRP. En régions FCC/SRRC, la pleine sortie de 33 dBm (2 W) est autorisée.

## Modes de lecture et filtrage Edge

- **Mode Temps réel :** Scrutation continue avec remontée immédiate des trames sur TCP/IP ou ports série.
- **Mode Déclencheur (Trigger) :** La lecture ne démarre que sur signal externe (ex. coupure de barrière lumineuse), garantissant une synchronisation temporelle exacte de l'événement.
- **Mise en cache :** La mémoire interne conserve jusqu'à 1 000 EPC uniques et supprime les relectures redondantes d'un même tag dans le champ, préservant ainsi le processeur hôte et la bande passante.

## Matrice d'alimentation et d'interfaces

| Source d'alimentation | Spécification | Remarque |
| --- | --- | --- |
| PoE+ (802.3at) | Jusqu'à 30 W via RJ-45 | Recommandé pour simplifier le câblage (données + puissance sur un câble) |
| PoE (802.3af) | Jusqu'à 15,4 W via RJ-45 | Pleinement compatible grâce à la faible consommation (10,5 W) |
| Adaptateur CC | 9–24 VCC (12 V / 3 A nominal) | Alimentation principale ou redondante sur bornier |

La matrice **GPIO 4 IN / 4 OUT** est intégralement opto-isolée, protégeant l'électronique du lecteur contre les parasites industriels et les surtensions des machines voisines.

## Foire aux questions (FAQ)

**L'URF520 détecte-t-il les antennes débranchées ou défectueuses ?**
Oui. L'appareil contrôle automatiquement la présence et l'état de fonctionnement de chaque antenne raccordée. En cas de rupture de câble, d'oxydation de connecteur ou de désadaptation d'impédance, un défaut est aussitôt signalé sans nécessiter de contrôle manuel des coaxiaux.

**Comment l'URF520 gère-t-il les doublons en lecture continue ?**
Le cache matériel de 1 000 tags filtre les relectures directement au niveau du lecteur. Seuls les nouveaux tags ou changements d'état sont transmis sur le réseau, économisant la bande passante et les ressources du serveur hôte.

**Peut-on alimenter le lecteur uniquement en PoE sans bloc secteur externe ?**
Oui. La consommation typique de **10,5 W** reste nettement sous l'enveloppe 802.3af (15,4 W) et très confortable sous 802.3at (PoE+, 30 W). L'entrée CC séparée n'est utile que pour la redondance ou en l'absence de commutateur PoE.
