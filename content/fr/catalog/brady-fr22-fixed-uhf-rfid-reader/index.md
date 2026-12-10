---
title: "Lecteur RFID UHF fixe Brady FR22 (4 ports, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Lecteur RFID UHF RAIN fixe modulaire à 4 ports : puissance d'émission conduite +30/+33 dBm, sensibilité jusqu'à -84 dBm, vitesse de lecture 1 000 tags/s, PoE/PoE+ IEEE 802.3af/at, environnement Docker Linux et antenne intégrée à faisceau orientable en option."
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
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "4 ports d'antenne SMA externes (50 Ω) avec option d'antenne réseau intégrée orientable par logiciel (réf. FR22+1)"
  - "Puissance TX conduite jusqu'à +30 dBm (ETSI 865–868 MHz) et +33 dBm (FCC 902–928 MHz) par pas de 1 dB, débit jusqu'à 1 000 tags/s"
  - "Calculateur embarqué Linux prenant en charge les conteneurs Docker, MQTT, API REST, LLRP et Nordic ID NUR API"
  - "Alimentation industrielle polyvalente : PoE IEEE 802.3af, PoE+ IEEE 802.3at ou 12–24 VCC"
  - "Bus d'extension modulaire acceptant des modules latéraux 4G LTE / GPS ou RS-232 / bus CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Caractéristiques RF"
    label: "Bandes de fréquences (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance de sortie TX conduite"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · pas de 1 dB"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Sensibilité max. en réception"
    value: "-84"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Vitesse de lecture maximale"
    value: "jusqu'à 1 000"
    unit: "tags/s"
  - group: "Caractéristiques RF"
    label: "Protocoles radio"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Caractéristiques RF"
    label: "Ports d'antenne & option intégrée"
    value: "4 × SMA Femelle (50 Ω) + Antenne intégrée en option (4+1)"
  - group: "Calcul et logiciel Edge"
    label: "Système d'exploitation & conteneurs"
    value: "Linux embarqué · Docker Container Runtime · Interface Web"
  - group: "Calcul et logiciel Edge"
    label: "Protocoles d'intégration hôte"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Alimentation & interfaces"
    label: "Connectivité réseau et sans fil"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Alimentation & interfaces"
    label: "Options d'alimentation"
    value: "PoE IEEE 802.3af · PoE+ IEEE 802.3at · 12 … 24 VCC"
  - group: "Alimentation & interfaces"
    label: "GPIO opto-isolés"
    value: "4 × Entrées opto-isolées (max 24 VCC) · 4 × Sorties opto-isolées (max 24 VCC / 50 mA)"
  - group: "Alimentation & interfaces"
    label: "Bus d'extension modulaire"
    value: "Modules latéraux clipsables 4G LTE / GPS ou RS-232 / bus CAN"
  - group: "Mécanique & environnement"
    label: "Indice de protection"
    value: "IP20 (châssis aluminium/polycarbonate)"
  - group: "Mécanique & environnement"
    label: "Température de fonctionnement"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mécanique & environnement"
    label: "Dimensions & masse"
    value: "180 × 125 × 29 · 430 g"
    unit: "mm"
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
## Aperçu technique et rôle système

Le **Brady FR22** (développé sur la plateforme industrielle Nordic ID NUR2) est un lecteur fixe RAIN UHF RFID modulaire et compact, conçu pour les chaînes de fabrication intelligentes, les portiques d'entrepôt automatisés, les réserves de vente au détail et les bornes industrielles sur mesure. Pour un encombrement de seulement **180 × 125 × 29 mm** et **430 g**, il associe un moteur RF Gen2v2 à **1 000 tags/s** et un calculateur **Linux embarqué** capable d'exécuter des conteneurs **Docker** directement en périphérie réseau (edge).

Décliné en version standard **4 ports (`FR22`)** et en variante **4+1 (`FR22+1`)** dotée d'une antenne réseau intégrée orientable par logiciel, le lecteur intègre également un bus d'extension latéral permettant de clipser des modules **4G LTE / GPS** ou **RS-232 / CAN** sans passerelle externe.

## Bilan de liaison RF et connectique SMA

Contrairement à la majorité des lecteurs fixes nord-américains standardisés en RP-TNC, le Brady FR22 adopte **4 ports coaxiaux SMA Femelle (50 Ω)** — nécessitant des cordons SMA-vers-RP-TNC ou SMA-vers-N avec les antennes panneaux tierces. Sous réglementation ETSI EN 302 208 (limite 2 W ERP $\approx 35.15\text{ dBm EIRP}$), calibrez la puissance conduite $P_{\text{TX}}$ selon l'atténuation câble $L_{\text{cable}}$ et le gain d'antenne $G_{\text{ant}}$ :

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Réglage de portique ETSI :** Avec 3 m de câble LMR-240 ($L_{\text{cable}} \approx 0.72\text{ dB}$ à 866 MHz) et une antenne à polarisation circulaire de $8.5\text{ dBiC}$ (gain linéaire effectif $\approx 5.5\text{ dBi}$), la sortie ETSI max de **+30.0 dBm (1 W)** du FR22 atteint $\approx 34.8\text{ dBm EIRP}$ — exploitant la limite légale de 2 W ERP sous simple alimentation **PoE IEEE 802.3af**.
* **Option antenne intégrée FR22+1 :** Associe quatre ports SMA externes à une antenne multi-éléments pilotable par logiciel, assurant une couverture de porte en plafonnier combinée à des antennes latérales de zone.

## Matrice alimentation, réseau, GPIO et extensions modulaires

Le FR22 réunit Ethernet filaire, interfaces sans fil natives, E/S industrielles opto-isolées et extensions matérielles clipsables dans un châssis profilé :

| Interface / Sous-système | Spécification technique | Rôle d'intégration industrielle |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Liaison hôte et alimentation par un seul câble (PoE+ recommandé avec extensions) |
| **Alimentation CC auxiliaire** | Entrée industrielle sur bornier 12 … 24 VCC | Raccordement direct aux armoires automates 12 V / 24 V ou aux bus AGV/chariots |
| **Sans fil natif** | Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 intégrés | Déploiement sans câble Ethernet lorsque le câblage réseau est absent |
| **GPIO opto-isolés** | 4 × Entrées (max 24 VCC) · 4 × Sorties (max 24 VCC / 50 mA) | Cellules photoélectriques, boucles inductives, colonnes lumineuses, asservissements API |
| **Bus d'extension latéral** | Interface matérielle modulaire clipsable | Ajout optionnel de liaison **4G LTE + GNSS** ou ports série **RS-232 / CAN** |

*Note d'environnement :* Le boîtier de base FR22 présente un indice **IP20**, adapté aux faux plafonds intérieurs, réserves ou coffrets électriques étanches NEMA/IP65.

## Écosystème de calcul Edge et logiciel

1. **Environnement Docker :** Déploiement direct de microservices Python, Node.js, C++ ou Go dans des conteneurs Docker isolés sur le lecteur pour le filtrage EPC local, la détection de sens de passage et les écritures vers ERP/WMS.
2. **Protocoles IoT et industriels natifs :** L'interface web intégrée prend en charge la publication **MQTT**, les webhooks **HTTP/REST**, **EPCglobal LLRP** et l'API **Nordic ID NUR** sans middleware externe.
3. **Gestion de flotte :** Compatible avec la plateforme cloud **Brady / Nordic ID RADEA** pour la télémétrie d'état, la rotation des certificats et le déploiement de firmwares OTA.

## Foire aux questions (FAQ)

### Quel type de câbles d'antenne faut-il pour le Brady FR22 ?

Le Brady FR22 utilise des connecteurs RF **SMA Femelle** au lieu du RP-TNC. Pour raccorder des antennes panneaux UHF RFID standard (généralement en RP-TNC Femelle ou Type-N Femelle), prévoyez des cordons coaxiaux équipés d'une fiche **SMA Mâle** côté lecteur.

### Quand le PoE+ IEEE 802.3at est-il requis à la place du PoE 802.3af standard ?

Le lecteur FR22 nu fonctionne à pleine puissance RF sous **PoE IEEE 802.3af** standard. En revanche, dès que vous connectez des modules d'extension latéraux consommateurs (comme le **modem cellulaire 4G LTE**) ou des capteurs alimentés par le lecteur, une alimentation **PoE+ IEEE 802.3at** (ou une source externe 12–24 VCC) est requise.

### Comment le Brady FR22 se positionne-t-il face à l'Impinj R700 ?

Les deux lecteurs exécutent Linux embarqué avec hébergement applicatif local, MQTT/REST et LLRP. L'**Impinj R700** offre une sensibilité supérieure (**-92/-93 dBm**), le support Impinj Gen2X, le Gigabit Ethernet et une étanchéité IP50 pour les tunnels à haute vitesse. Le **Brady FR22** se distingue par sa modularité — conteneurs **Docker** natifs, **Wi-Fi/Bluetooth** intégrés, modules clipsables **4G LTE / CAN** et connecteurs **SMA** dans un format ultra-compact.
