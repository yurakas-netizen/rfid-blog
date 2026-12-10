---
title: "Lecteur RFID UHF industriel 4 ports CAEN Proton (Modèle R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Lecteur fixe RAIN UHF RFID durci à 4 ports en boîtier aluminium IP65 : puissance TX conduite +31,5 dBm (ETSI), sensibilité -84 dBm, alimentation PoE ou 9–36 VCC industriel, RS-232 et Debian Linux embarqué."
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
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "4 ports d'antenne monostatiques RP-TNC (50 Ω) délivrant jusqu'à +31,5 dBm (1,4 W) conduits en bande ETSI"
  - "Châssis robuste en aluminium moulé sous pression certifié IP65 pour entrepôts poussiéreux, zones de lavage et ateliers sévères"
  - "Entrée CC industrielle large plage (9–36 VCC) complétée par le PoE IEEE 802.3af pour chariots élévateurs ou armoires automates"
  - "Processeur Atmel AT91SAM9G25 (ARM9 @ 400 MHz) sous Debian Linux embarqué avec moteur de scripts et support Java"
  - "8 lignes GPIO opto-isolées (4 IN / 4 OUT) plus port série RS-232 pour pilotage direct d'automates et convoyeurs"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Industrial Portal"
  - "PoE"
  - "RS-232"
specs:
  - group: "Caractéristiques RF"
    label: "Bande de fréquences (ETSI / FCC)"
    value: "865.600–867.600 (4 canaux) / 902–928 (50 canaux)"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance de sortie TX conduite"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Sensibilité max. en réception"
    value: "-84"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Protocoles radio"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Caractéristiques RF"
    label: "Ports d'antenne"
    value: "4 × RP-TNC Femelle (50 Ω)"
  - group: "Calcul et logiciel"
    label: "Processeur & mémoire"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 Mo RAM · 256 Mo Flash"
  - group: "Calcul et logiciel"
    label: "Système d'exploitation & applications"
    value: "Debian Linux embarqué · Moteur de scripts intégré · Support Java"
  - group: "Calcul et logiciel"
    label: "Protocoles d'intégration hôte"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Interface Web"
  - group: "Alimentation & interfaces"
    label: "Interfaces réseau et série"
    value: "Ethernet 10/100/1000Base-T · Série RS-232 · USB 2.0 Host"
  - group: "Alimentation & interfaces"
    label: "Options d'alimentation"
    value: "PoE IEEE 802.3af (12,95 W max) ou 9 … 36 VCC (12 W max)"
  - group: "Alimentation & interfaces"
    label: "GPIO opto-isolés"
    value: "4 × Entrées opto-isolées · 4 × Sorties opto-isolées (500 mA max)"
  - group: "Mécanique & environnement"
    label: "Indice de protection"
    value: "IP65 (boîtier aluminium étanche à la poussière et aux jets d'eau)"
  - group: "Mécanique & environnement"
    label: "Température de fonctionnement"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mécanique & environnement"
    label: "Dimensions & masse"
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
## Aperçu technique et rôle système

Le **CAEN Proton (Modèle R4320P)** est le lecteur fixe durci à 4 ports phare de la gamme CAEN RFID, pensé pour les ateliers exigeants, quais de chargement ouverts, tunnels convoyeurs et postes embarqués sur chariot élévateur. Partageant le cœur **ARM9 @ 400 MHz** sous Debian Linux du Quattro (R4321P), le Proton protège son électronique dans un châssis aluminium **IP65** résistant à la poussière, aux projections d'eau et aux températures jusqu'à **-20 °C**.

Au-delà de l'étanchéité, le Proton renforce la connectivité d'automatisme : il double les E/S opto-isolées (**4 entrées / 4 sorties**), ajoute un port série natif **RS-232** pour les automates existants et accepte une large plage **9 à 36 VCC** en complément du **PoE IEEE 802.3af**.

## Bilan de liaison RF et calibration de portique

Délivrant jusqu'à **+31,5 dBm (1,4 W)** de puissance conduite en ETSI (+30,0 dBm FCC) avec une sensibilité de **-84 dBm** et le filtrage Dense Reader Mode (DRM), le Proton compense aisément les longs câbles coaxiaux de portiques larges :

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Portique de quai large :** Sous ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$), l'association de 6 m de câble LMR-240 ($L_{\text{cable}} \approx 1.45\text{ dB}$ à 866 MHz) et d'une antenne panneau circulaire $8.5\text{ dBiC}$ ($\approx 5.5\text{ dBi}$ linéaires effectifs) permet de régler $P_{\text{TX}} = +31.0\text{ dBm}$ pour exploiter la puissance légale maximale des deux côtés d'une porte de 3,5 m.
* **Multiplexage 4 ports :** Chacun des quatre ports RP-TNC peut être séquencé indépendamment avec sa propre durée de séjour, puissance RF et session Gen2 (S0–S3) afin d'éviter les lectures croisées entre zones.

## Matrice alimentation industrielle, port série et GPIO opto-isolés

| Interface | Spécification | Rôle d'intégration industrielle |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · PoE IEEE 802.3af | Liaison réseau Gigabit et alimentation PoE par un seul câble |
| **Entrée CC large plage** | 9 … 36 VCC (12 W max) | Raccordement direct aux batteries 12 V / 24 V de chariots ou bus API |
| **GPI (4 entrées)** | Entrées numériques opto-isolées | Cellules photoélectriques de sens de passage, boucles au sol, contacts de quai |
| **GPO (4 sorties)** | Relais statiques opto-isolés (500 mA max) | Colonnes lumineuses Vert/Rouge, vérins d'aiguillage, avertisseurs sonores |
| **Série RS-232** | Interface série industrielle | Dialogue ASCII/Easy2Read direct avec automates et ponts-bascules |
| **USB 2.0 Host** | Port hôte USB Type-A | Dongles Wi-Fi/cellulaires homologués, douchettes code-barres ou stockage USB |

## Calcul Edge et écosystème logiciel

1. **Debian Linux embarqué & scripts internes :** Exécute un OS Linux complet sur 256 Mo Flash / 128 Mo RAM avec moteur de scripts et machine Java pour filtrer les tags, calculer le sens de passage et tamponner les événements lors des coupures réseau.
2. **Protocole CAEN Easy2Read & SDK :** API unifiée en C, C#, Java et Python garantissant une portabilité totale entre Quattro, Lepton4, Hex et Proton.
3. **Configurateur Web & LLRP :** Configuration complète via navigateur web et prise en charge EPCglobal LLRP pour les middlewares WMS tiers.

## Foire aux questions (FAQ)

### Quelles différences séparent le CAEN Proton (R4320P) du Quattro (R4321P) ?

Tous deux partagent les mêmes performances RF (+31,5 dBm conduits, sensibilité -84 dBm) et le processeur ARM9 Debian Linux, mais le **Proton (R4320P)** fait passer l'étanchéité de IP30 à **IP65**, étend la température basse de -10 °C à **-20 °C**, double les GPIO (de 2/2 à **4/4**), ajoute un port **RS-232** et accepte une alimentation large plage **9–36 VCC** au lieu du 5 VCC fixe.

### Le CAEN Proton peut-il être monté directement sur un chariot élévateur ou un AGV ?

Oui. Son entrée **9–36 VCC** se branche directement sur les circuits électriques 12 V ou 24 V des engins sans convertisseur DC-DC externe, tandis que le boîtier aluminium **IP65** résiste aux vibrations, poussières et intempéries.

### Le Proton conserve-t-il ses +31,5 dBm en sortie sous PoE standard ?

Oui. Comme le Quattro et le Lepton4, le Proton atteint sa pleine puissance conduite de **+31,5 dBm (1,4 W)** sur un simple port **PoE IEEE 802.3af** (12,95 W max), sans nécessiter de switch PoE+ 802.3at.
