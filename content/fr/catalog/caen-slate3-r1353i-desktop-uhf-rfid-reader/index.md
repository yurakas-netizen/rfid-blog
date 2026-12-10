---
title: "Lecteur de bureau RFID UHF CAEN Slate3 (Modèle R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Lecteur de bureau RAIN RFID UHF ultra-plat alimenté en USB-C intégrant une antenne à polarisation circulaire, le cœur RF Impinj E310 (Lepton3), l'émulation clavier HID native, un déclencheur physique/externe et une portée jusqu'à 1 m."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "Architecture basée sur le module UHF CAEN Lepton3 (puce Impinj E310) avec antenne intégrée à polarisation circulaire"
  - "Puissance de sortie RF réglable de -5 à +20 dBm (ETSI ERP) / -3 à +22 dBm (FCC EIRP) pour zones contrôlées jusqu'à 1 m"
  - "Alimentation et communication sur un seul câble USB 2.0 Type-C (5 VCC, sans bloc secteur externe)"
  - "Double profil de fonctionnement : émulation clavier USB HID sans pilote et protocole série/API CAEN Easy2Read"
  - "Bouton déclencheur intégré, prise jack 3,5 mm pour pédale/capteur externe, buzzer bi-ton, LED d'état et retour haptique"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Lecteur de bureau"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Caractéristiques RF"
    label: "Bandes de fréquences (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance de sortie RF rayonnée"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Architecture du cœur RF"
    value: "Module CAEN Lepton3 (puce RAIN RFID Impinj E310)"
  - group: "Caractéristiques RF"
    label: "Portée de lecture nominale"
    value: "jusqu'à 1,0 (selon le tag et la puissance)"
    unit: "m"
  - group: "Caractéristiques RF"
    label: "Antenne intégrée"
    value: "Antenne patch interne à polarisation circulaire"
  - group: "Caractéristiques RF"
    label: "Protocoles radio"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Calcul et logiciel"
    label: "Profils de fonctionnement"
    value: "Émulation clavier USB HID · CAEN Easy2Read (port COM virtuel USB)"
  - group: "Calcul et logiciel"
    label: "Outils de configuration et SDK"
    value: "R1353I Configuration Tool · Easy Controller · SDK C / C# / Java / Python"
  - group: "Alimentation et interfaces"
    label: "Interface hôte et alimentation"
    value: "USB 2.0 Type-C périphérique (alimenté par bus 5 VCC, 3,5 W max)"
  - group: "Alimentation et interfaces"
    label: "Déclencheur et retour opérateur"
    value: "Bouton-poussoir intégré · Prise jack 3,5 mm · LED · Buzzer · Vibration"
  - group: "Mécanique et environnement"
    label: "Indice de protection"
    value: "IP30 (plateau de bureau profilé ABS/polycarbonate)"
  - group: "Mécanique et environnement"
    label: "Température de fonctionnement"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mécanique et environnement"
    label: "Dimensions et masse"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Fiche technique"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Aperçu technique et rôle système

Le **CAEN Slate3 (modèle R1353I)** est un lecteur de bureau RAIN RFID UHF ultra-plat (**17 mm** d'épaisseur) conçu pour les comptoirs d'encaissement retail, les postes d'encodage de tags, les guichets de bibliothèques et les points d'enregistrement en milieu médical. Construit autour du module UHF **CAEN Lepton3** (**puce Impinj E310**) et d'une antenne intégrée à polarisation circulaire, il assure des lectures rapides à l'unité ou en petits lots jusqu'à **1,0 m** via un simple câble **USB 2.0 Type-C**, sans alimentation secteur externe.

Comme les lecteurs UHF de bureau non blindés provoquent souvent des lectures parasites sur les portants ou postes d'emballage voisins, le Slate3 associe une large plage d'atténuation RF (jusqu'à **-5 dBm ERP**) à un **bouton déclencheur tactile intégré** et à une **entrée jack 3,5 mm** pour pédale ou capteur optique — garantissant que l'émission RF n'a lieu que lorsqu'un article est volontairement présenté sur le plateau.

## Mise en forme de zone RF et atténuation de puissance

Contrairement aux lecteurs fixes de portique réglés pour une portée lointaine maximale, le Slate3 est calibré pour des enveloppes de champ proche et courte portée maîtrisées sur plan de travail :

* **Large dynamique d'atténuation :** La puissance rayonnée est programmable par pas de 1 dB de **-5 dBm à +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) ou de **-3 dBm à +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), permettant de réduire la bulle de lecture à quelques centimètres pour l'encodage unitaire ou de l'étendre à ~1,0 m pour les paniers multi-articles.
* **Polarisation circulaire :** L'antenne patch interne supprime les zones mortes liées à l'orientation des tags lorsque des vêtements, dossiers ou cartons étiquetés sont déposés à plat ou verticalement sur le lecteur.

## Matrice d'interfaces matérielles, déclenchement et retour opérateur

Toutes les communications hôtes, l'alimentation et les signaux de déclenchement externe sont regroupés sur un châssis de bureau compact :

| Interface / Fonction | Spécification électrique / protocole | Rôle d'intégration au poste de travail |
| :--- | :--- | :--- |
| **Port USB Type-C** | USB 2.0 périphérique · Alimentation bus 5 VCC (3,5 W max) | Alimentation et données sur un câble (clavier HID ou port COM virtuel) |
| **Déclencheur intégré** | Bouton-poussoir tactile sur la face supérieure | Commande manuelle d'appui pour lire/encoder au comptoir de caisse |
| **Entrée déclencheur externe** | Prise jack auxiliaire TRS 3,5 mm | Raccordement de pédales industrielles ou capteurs optiques de présence |
| **Retour multimodal** | LED d'état + Buzzer bi-ton + Vibreur haptique | Alertes visuelles, sonores et tactiles distinctes en environnement bruyant |

## Profils de fonctionnement et intégration logicielle

1. **Émulation clavier USB HID sans pilote :** Dès le branchement, le Slate3 se comporte comme un clavier USB standard sous Windows, Linux, macOS et Android — injectant les chaînes EPC, TID ou User Memory formatées directement dans tout champ actif d'ERP, WMS ou navigateur avec préfixes/suffixes et anti-rebond configurables.
2. **Protocole CAEN Easy2Read et SDK :** Le passage en profil port COM virtuel ouvre l'API binaire complète **Easy2Read** (bibliothèques natives C, C#, Java et Python), donnant accès à l'encodage rapide, à l'écriture EPC, au verrouillage par mot de passe Access/Kill et au filtrage RSSI.
3. **R1353I Configuration Tool & Easy Controller :** Utilitaires Windows pour tester les opérations lecture/écriture, ajuster l'atténuation RF, paramétrer le déclencheur et mettre à jour le firmware par USB-C.

## Foire aux questions (FAQ)

### En quoi le CAEN Slate3 (R1353I) diffère-t-il du CAEN Hex (R1290I) ?

Le **Slate3 (R1353I)** est un **plateau de bureau USB-C** dédié doté du cœur RF Impinj E310, de l'émulation clavier HID sans pilote, d'entrées de déclenchement physique/pédale et du retour haptique. Le **Hex (R1290I)** est un lecteur polyvalent mural ou de comptoir qui ajoute l'**Ethernet PoE**, un **port d'antenne RP-TNC externe**, **4 lignes GPIO opto-isolées** et un **écran OLED**.

### Le Slate3 peut-il écrire et verrouiller des données EPC ou est-il en lecture seule ?

Si le profil **USB HID** par défaut injecte uniquement les données lues comme un clavier, le basculement du lecteur en mode série **Easy2Read** offre les fonctions complètes de lecture, écriture, verrouillage par mot de passe et destruction (*kill*) sur les banques EPC, TID et User.

### Comment éviter que le Slate3 ne lise des articles étiquetés sur les étagères voisines ?

Combinez deux réglages intégrés : abaissez la puissance RF rayonnée vers **-5 dBm ERP** via l'utilitaire de configuration pour confiner la zone de lecture à la surface du plateau, et configurez l'émission RF uniquement sur appui du **bouton intégré** ou d'une **pédale externe sur jack 3,5 mm**.
