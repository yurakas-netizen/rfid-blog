---
title: "Lecteur RFID UHF fixe Zebra FX7500 (2/4 ports, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Lecteur fixe RAIN RFID UHF compact à 2 ou 4 ports avec sensibilité monostatique de -82 dBm, alimentation PoE/PoE+, certification plénum et architecture Linux embarquée."
translationKey: "zebra-fx7500-fixed-uhf-rfid-reader"
date: 2026-11-30T18:08:00Z
weight: 25
catalogType: "reader"
sku: "FX7500-42325A50-WR"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/Image01_1.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unité"
commentsMode: "all"
math: true
highlights:
  - "2 ou 4 ports d'antenne RP-TNC monostatiques (50 Ω) avec sensibilité de -82 dBm et débit >1 200 tags/s (FM0)"
  - "Puissance RF conduite jusqu'à +31,5 dBm (via PoE+ 802.3at ou 12–48 VCC) et +30,0 dBm en PoE standard (802.3af)"
  - "Processeur ARM TI AM3505 (600 MHz) avec 256 Mo DRAM / 512 Mo Flash sous Linux embarqué"
  - "2 entrées opto-isolées et 3 sorties opto-isolées sur bornier industriel"
  - "Boîtier compact homologué plénum (IP53) avec encoches de fixation et entraxe VESA 75 × 75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Portique Retail"
  - "Certifié Plénum"
specs:
  - group: "Caractéristiques RF"
    label: "Bandes de fréquences (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance TX conduite (PoE+ / CC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Puissance TX conduite (PoE 802.3af)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Sensibilité max. en réception"
    value: "-82 (monostatique)"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Vitesse de lecture maximale"
    value: "1 200+ (mode FM0)"
    unit: "tags/s"
  - group: "Caractéristiques RF"
    label: "Protocoles radio"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Caractéristiques RF"
    label: "Ports d'antenne"
    value: "2 ou 4 × RP-TNC Femelle (50 Ω)"
  - group: "Calcul et logiciel"
    label: "Processeur et mémoire"
    value: "TI AM3505 (600 MHz) · 256 Mo DRAM · 512 Mo Flash"
  - group: "Calcul et logiciel"
    label: "Système d'exploitation et API"
    value: "Linux embarqué · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Calcul et logiciel"
    label: "Sécurité réseau"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Alimentation et connectivité"
    label: "Interfaces réseau et USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB hôte (Type-A) · USB client (Type-B)"
  - group: "Alimentation et connectivité"
    label: "Options d'alimentation"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VCC (plage 12–48 VCC)"
  - group: "Alimentation et connectivité"
    label: "GPIO opto-isolés"
    value: "2 × IN · 3 × OUT (bornier à vis)"
  - group: "Mécanique et environnement"
    label: "Indice de protection et homologation"
    value: "IP53 · Homologué plénum UL 2043"
  - group: "Mécanique et environnement"
    label: "Température de fonctionnement"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mécanique et environnement"
    label: "Dimensions et masse"
    value: "195,6 × 149,9 × 43,2 · 0,86 kg"
    unit: "mm"
documents:
  - title: "Zebra FX7500 — Fiche technique (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fx7500-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Aperçu technique et rôle système

Le **Zebra FX7500** est un lecteur fixe RAIN RFID UHF compact et extra-plat conçu pour les réserves de magasins, passages de portes retail, armoires médicales et installations en plafond. Homologué **UL 2043 Plenum Area**, il s'installe directement dans les faux plafonds et gaines techniques de traitement d'air sans coffret ignifuge additionnel.

Proposé en versions monostatiques **2 ports (`FX7500-2`)** et **4 ports (`FX7500-4`)**, il exécute la même architecture de calcul Linux **TI AM3505 à 600 MHz** que le modèle industriel FX9600 — offrant le dédoublonnage local, **Zebra IoT Connector** (MQTT/HTTP) et **LLRP** tout en réduisant l'encombrement et le coût par point de lecture.

## Étagement de puissance RF et bilan réglementaire

Le FX7500 plafonne sa puissance d'émission conduite à **+31,5 dBm** (contre +33,0 dBm sur FX9600) et ajuste son plafond maximal selon l'alimentation utilisée :

* **PoE+ (IEEE 802.3at) ou source CC externe (12–48 VCC) :** Délivre toute la plage de **+10,0 dBm à +31,5 dBm** sur tous les ports.
* **PoE standard (IEEE 802.3af) :** Plafonne la sortie RF conduite à **+30,0 dBm** (1 W).

Pour calibrer un portique sous ETSI EN 302 208 (max 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$), intégrez la perte coaxiale $L_{\text{cable}}$ et le gain d'antenne circulaire $G_{\text{ant}}$ :

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Avec un cordon court de 2 m LMR-195 ($L_{\text{cable}} \approx 0{,}75\text{ dB}$ à 866 MHz) et une antenne panneau à polarisation circulaire de $8{,}5\text{ dBiC}$ (gain linéaire effectif $\approx 5{,}5\text{ dBi}$), un réglage à $P_{\text{TX}} = +30{,}0\text{ dBm}$ atteint déjà le maximum légal ERP sur simple **PoE 802.3af** sans nécessiter de commutateur PoE+.

## Matrice alimentation, réseau et GPIO opto-isolés

Toute la connectique est regroupée sur une seule façade afin de simplifier le montage mural, VESA ($75 \times 75\text{ mm}$) ou au-dessus de faux plafond :

| Interface | Type de connecteur | Spécification électrique / protocole | Rôle d'intégration |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Données hôte (LLRP / MQTT / REST) et alimentation PoE principale |
| **Alimentation CC aux.** | Bornier / prise jack | +24 VCC nominal (12 … 48 VCC) | Source externe en l'absence de commutateur PoE |
| **GPI (2 entrées)** | Bornier | Entrées opto-isolées | Détecteurs de passage porte, cellules optiques |
| **GPO (3 sorties)** | Bornier | Sorties opto-isolées | Voyants LED de porte / EAS, avertisseurs sonores |
| **USB hôte / client** | USB Type-A / Type-B | USB 2.0 hôte et périphérique | Clés Wi-Fi/Bluetooth agréées ou configuration locale |

*Note d'intégration :* Contrairement au FX9600, le FX7500 supprime le port série DB9 RS-232 et ramène le nombre de GPIO à 2 entrées / 3 sorties pour préserver son format compact de $195{,}6 \times 149{,}9\text{ mm}$.

## Logiciel Edge et gestion de flotte

1. **Zebra IoT Connector :** Agent embarqué qui formate les lectures filtrées en charges utiles JSON et les diffuse directement en **MQTT** ou **HTTP/HTTPS POST** vers les plateformes cloud ou brokers locaux.
2. **LLRP et SDK Zebra RFID3 :** Prise en charge EPCglobal LLRP standard complétée par les SDK C, .NET et Java pour les applications d'inventaire dédiées.
3. **123RFID Desktop :** Utilitaire Windows de mise en service pour profiler la puissance par port d'antenne, mesurer les cadences de lecture et mettre à jour les firmwares.

## Foire aux questions (FAQ)

### Quand privilégier le Zebra FX7500 plutôt que le FX9600 ?

Choisissez le **FX7500** pour les boutiques retail, bureaux, armoires de santé et portiques plafonniers lorsque la compacité, la maîtrise des coûts, l'homologation **UL 2043 Plenum** et l'alimentation **PoE 802.3af standard** (+30,0 dBm) priment. Optez pour le **FX9600** sur les quais logistiques exigeant 8 ports d'antenne, une sensibilité supérieure (-86 dBm contre -82 dBm), +33,0 dBm de sortie ou une liaison automate RS-232.

### Le FX7500 peut-il fonctionner à pleine performance sur un switch PoE 802.3af standard ?

Sous **PoE 802.3af**, le FX7500 fournit jusqu'à **+30,0 dBm** (1 W) — valeur déjà suffisante pour atteindre le plafond légal de 2 W ERP en zone ETSI avec des antennes 8,5 dBiC et des câbles courts. Les **+31,5 dBm** complets requièrent le **PoE+ 802.3at** ou une alimentation CC externe.

### Le FX7500 intègre-t-il le Wi-Fi ou un port RS-232 ?

Non. D'origine, la connectivité réseau repose sur Ethernet 10/100BaseT sans port série DB9. La connectivité sans fil (Wi-Fi et Bluetooth) peut toutefois être ajoutée via des adaptateurs USB validés sur le port USB Type-A hôte.
