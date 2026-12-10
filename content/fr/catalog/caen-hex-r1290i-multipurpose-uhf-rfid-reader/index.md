---
title: "Lecteur RFID UHF polyvalent CAEN Hex (Modèle R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Lecteur RAIN UHF RFID de bureau et mural polyvalent avec antenne à polarisation circulaire intégrée, port externe RP-TNC, écran OLED, connectivité PoE/USB et GPIO opto-isolés."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "Antenne à polarisation circulaire intégrée couplée à 1 port RP-TNC externe pour étendre la zone de couverture"
  - "Puissance RF programmable de 8 à 25 dBm ERP (ETSI) / 8,5 à 25,5 dBm ERP (FCC) par pas de 1 dB"
  - "Double interface hôte : Ethernet 10/100Base-T avec PoE IEEE 802.3af et USB 2.0 Hi-Speed"
  - "Écran d'état OLED monochrome intégré, clavier, capteur de proximité, LED multicolores et avertisseur sonore"
  - "4 lignes GPIO opto-isolées (2 IN / 2 OUT) pour capteurs de déclenchement et relais de signalisation"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Integrated Reader"
  - "PoE"
  - "Desktop & Wall Mount"
specs:
  - group: "Caractéristiques RF"
    label: "Bande de fréquences (ETSI / FCC)"
    value: "865.600–867.600 (4 canaux) / 902–928 (50 canaux)"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance de sortie RF rayonnée"
    value: "8 … 25 (ETSI) / 8.5 … 25.5 (FCC)"
    unit: "dBm ERP"
  - group: "Caractéristiques RF"
    label: "Antennes"
    value: "Polarisation circulaire intégrée + 1 × RP-TNC Femelle externe"
  - group: "Caractéristiques RF"
    label: "Protocoles radio"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Calcul & interface utilisateur"
    label: "Protocoles d'intégration hôte"
    value: "CAEN RFID Easy2Read (TCP/IP, USB COM virtuel) · Émulation clavier"
  - group: "Calcul & interface utilisateur"
    label: "Retour opérateur local"
    value: "Écran OLED · Clavier · Capteur de proximité · 4 LED d'état · Buzzer"
  - group: "Alimentation & interfaces"
    label: "Interfaces réseau et USB"
    value: "Ethernet (RJ45) avec PoE IEEE 802.3af · USB 2.0 Hi-Speed"
  - group: "Alimentation & interfaces"
    label: "Options d'alimentation"
    value: "PoE IEEE 802.3af ou 5 VCC via USB / alimentation externe"
  - group: "Alimentation & interfaces"
    label: "GPIO opto-isolés"
    value: "2 × Entrées opto-isolées · 2 × Sorties opto-isolées"
  - group: "Mécanique & environnement"
    label: "Indice de protection"
    value: "IP30"
  - group: "Mécanique & environnement"
    label: "Température de fonctionnement"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mécanique & environnement"
    label: "Dimensions & masse"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Aperçu technique et rôle système

Le **CAEN Hex (Modèle R1290I)** est un lecteur RAIN UHF RFID fin et polyvalent conçu pour les points de lecture à courte et moyenne portée : comptoirs d'encaissement, armoires hospitalières, postes de suivi documentaire et passages de porte étroits. Intégrant une **antenne à polarisation circulaire** dans un boîtier plat de 25 mm ainsi qu'un **port externe RP-TNC**, il couvre simultanément une surface principale et une zone adjacente sur une seule prise PoE.

À la différence des boîtiers industriels aveugles, le Hex dispose en façade d'un **écran OLED, d'un clavier, d'un capteur de proximité et de quatre LED multicolores**, fournissant à l'opérateur une confirmation visuelle et sonore immédiate sans moniteur supplémentaire.

## Couverture de zone RF et calibration de puissance

Réglable par **pas de 1 dB** entre **8 et 25 dBm ERP** (ETSI) ou **8,5 et 25,5 dBm ERP** (FCC), le Hex évite les lectures parasites entre postes voisins d'emballage ou d'encodage :

* **Antenne circulaire interne :** Optimisée pour le champ proche et les zones de bureau/murales jusqu'à ~1,5–2 m selon la taille du tag et l'atténuation appliquée.
* **Port d'antenne externe (RP-TNC) :** Permet de raccorder une antenne auxiliaire linéaire ou circulaire pour surveiller le montant opposé d'une porte ou une étagère voisine sans ajouter un second lecteur réseau.

## Matrice alimentation, réseau et interface opérateur

| Interface / Fonction | Spécification | Rôle de déploiement |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · PoE IEEE 802.3af | Câble unique données + alimentation pour montage mural ou armoire |
| **USB 2.0 Hi-Speed** | Périphérique USB (auto-alimenté 5 VCC) | Raccordement plug-and-play sur poste d'encodage ou caisse POS |
| **GPIO opto-isolés** | 2 × Entrées · 2 × Sorties | Cellules photoélectriques, boutons-poussoirs, colonnes lumineuses |
| **OLED & Clavier** | OLED monochrome + touches tactiles | Diagnostic IP/état local et contrôle en mode autonome |
| **Capteur de proximité** | Détecteur optique de présence intégré | Active l'étage RF uniquement à l'approche d'un article ou d'un opérateur |

## Logiciels et intégration hôte

1. **Protocole CAEN Easy2Read & SDK :** Compatibilité totale avec l'API unifiée CAEN en C, C#, Java et Python aux côtés des lecteurs Quattro et Proton.
2. **Émulation clavier HID :** Injection directe des chaînes EPC/ASCII par USB dans les logiciels ERP/POS existants sans middleware dédié.
3. **Configurateur Web :** Interface HTTP embarquée pour ajuster la puissance TX, le multiplexage d'antennes et les déclencheurs GPIO.

## Foire aux questions (FAQ)

### Le CAEN Hex (R1290I) peut-il fonctionner uniquement sur l'alimentation USB sans PoE ?

Oui. Utilisé comme station d'encodage de bureau ou terminal point de vente, le Hex fonctionne directement sur le **5 VCC du port USB** tout en communiquant en USB 2.0. En montage mural ou déporté, il bascule sur l'alimentation **PoE IEEE 802.3af** via Ethernet.

### Quel est l'intérêt du capteur de proximité en poste de bureau ou borne ?

En lecture continue sur un comptoir, un champ RF permanent peut lire par erreur des articles voisins ou échauffer l'appareil. Le **capteur de proximité** intégré maintient l'étage RF en veille jusqu'à l'approche d'un objet ou d'une main.

### Peut-on connecter une antenne longue portée sur le Hex ?

Le Hex dispose bien d'un connecteur **RP-TNC** externe en plus de son antenne interne. Toutefois, sa puissance étant limitée à **25 dBm ERP** (moyenne portée), les portiques de quai pleine largeur (+31,5 dBm conduits) nécessitent plutôt un **CAEN Quattro (R4321P)** ou **Proton (R4320P)**.
