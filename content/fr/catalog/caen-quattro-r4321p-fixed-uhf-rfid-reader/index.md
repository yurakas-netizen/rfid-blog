---
title: "Lecteur RFID UHF fixe CAEN Quattro (Modèle R4321P, 4 ports)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Lecteur fixe RAIN UHF RFID compact à 4 ports offrant jusqu'à +31,5 dBm de puissance TX conduite (ETSI), sensibilité -84 dBm, PoE IEEE 802.3af, Debian Linux embarqué et GPIO opto-isolés."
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
  - "4 ports d'antenne monostatiques RP-TNC (50 Ω) délivrant jusqu'à +31,5 dBm (1,4 W) conduits en bande ETSI"
  - "Sensibilité de réception -84 dBm avec gestion Gen2 Dense Reader Mode (DRM)"
  - "Alimentation par câble unique PoE IEEE 802.3af (12,95 W) ou source externe 5 VCC (12 W)"
  - "Processeur Atmel AT91SAM9G25 (ARM9 @ 400 MHz) sous Debian Linux embarqué avec scripts et support Java"
  - "4 lignes GPIO opto-isolées (2 IN / 2 OUT) sur bornier à vis 10 points dans un châssis fin de 27 mm"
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
  - group: "Caractéristiques RF"
    label: "Bande de fréquences (ETSI / FCC)"
    value: "865.600–867.600 (4 canaux) / 902–928 (50 canaux)"
    unit: "MHz"
  - group: "Caractéristiques RF"
    label: "Puissance de sortie TX conduite"
    value: "Jusqu'à +31.5 (1,4 W ETSI) / Jusqu'à +30.0 (1 W FCC)"
    unit: "dBm"
  - group: "Caractéristiques RF"
    label: "Sensibilité max. en réception"
    value: "-84"
    unit: "dBm"
  - group: "Calcul et logiciel"
    label: "Processeur & OS"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Debian Linux embarqué"
  - group: "Alimentation & interfaces"
    label: "Options d'alimentation"
    value: "PoE IEEE 802.3af (12,95 W) ou 5 VCC (12 W)"
  - group: "Mécanique & environnement"
    label: "Dimensions & masse"
    value: "210 × 140 × 27 · 740 g"
    unit: "mm"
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
## Aperçu technique et rôle système

Le **CAEN Quattro (Modèle R4321P)** est un lecteur fixe RAIN UHF RFID compact à 4 ports conçu pour les portiques retail, étagères intelligentes et points de contrôle d'entrepôt. Dans un boîtier profilé de seulement **27 mm**, il délivre jusqu'à **+31,5 dBm (1,4 W)** de puissance de sortie conduite sur quatre ports monostatiques RP-TNC.

Animé par un processeur **ARM9 @ 400 MHz** sous **Debian Linux** embarqué, il prend en charge les applications Java locales, les scripts personnalisés et les périphériques USB directs sans PC externe.

## Caractéristiques et interfaces clés

* **RF et alimentation :** Fonctionne sur les bandes ETSI/FCC jusqu'à +31,5 dBm avec -84 dBm de sensibilité, alimenté en **PoE IEEE 802.3af** (12,95 W) ou 5 VCC.
* **Connectivité et E/S :** Intègre Gigabit Ethernet, ports USB Host/Device et 2 entrées opto-isolées / 2 sorties à relais statique sur bornier à vis.
* **Environnement :** Boîtier IP30 prévu pour une exploitation intérieure de -10 °C à +55 °C.

## Foire aux questions (FAQ)

* **Exige-t-il du PoE+ (802.3at) ?** Non, la puissance maximale de +31,5 dBm est atteinte sous **PoE IEEE 802.3af** standard ou alimentation 5 VCC.
* **À quoi sert le port USB Host ?** Il permet de raccorder directement des périphériques externes (lecteurs code-barres, imprimantes, adaptateurs) au lecteur sous Linux.
* **Comment se compare-t-il au CAEN Lepton4 (R4328P) ?** Les deux partagent des dimensions identiques (210 × 140 × 27 mm), 4 ports RP-TNC et le PoE, le Lepton4 intégrant la puce Impinj E710 pour atteindre -90 dBm de sensibilité.
