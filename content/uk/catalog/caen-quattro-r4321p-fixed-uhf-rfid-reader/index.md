---
title: "CAEN Quattro — стаціонарний UHF RFID-зчитувач (модель R4321P, 4 порти)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Компактний 4-портовий стаціонарний RAIN UHF RFID-зчитувач із провідною вихідною потужністю передавача до +31.5 дБм (ETSI), чутливістю приймача -84 дБм, живленням IEEE 802.3af PoE, вбудованою ОС Debian Linux та оптоізольованими GPIO."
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
  - "4 моностатичні порти антени RP-TNC (50 Ом), що забезпечують провідну вихідну потужність передавача до +31.5 дБм (1.4 Вт) у діапазонах ETSI"
  - "Чутливість приймача -84 дБм із керуванням режимом щільного зчитування (Dense Reader Mode, DRM) Gen2"
  - "Живлення через один кабель IEEE 802.3af PoE (12.95 Вт) або зовнішнє джерело 5 ВDC (12 Вт)"
  - "Процесор Atmel AT91SAM9G25 (ARM9 @ 400 МГц) під управлінням вбудованої ОС Debian Linux з підтримкою внутрішніх скриптів та Java"
  - "4 оптоізольовані лінії GPIO (2 входи / 2 виходи) через 10-полюсну гвинтову клемну колодку в тонкому корпусі 27 мм"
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
  - group: "РЧ-характеристики"
    label: "Частотний діапазон (ETSI / FCC)"
    value: "865.600–867.600 (4 канали) / 902–928 (50 каналів)"
    unit: "MHz"
  - group: "РЧ-характеристики"
    label: "Провідна вихідна потужність передавача"
    value: "До +31.5 (1.4 Вт ETSI) / До +30.0 (1 Вт FCC)"
    unit: "dBm"
  - group: "РЧ-характеристики"
    label: "Макс. чутливість приймача"
    value: "-84"
    unit: "dBm"
  - group: "Обчислення та ПЗ"
    label: "Процесор та операційна система"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 МГц) · Вбудований Debian Linux"
  - group: "Живлення та інтерфейси"
    label: "Варіанти живлення"
    value: "IEEE 802.3af PoE (12.95 Вт) або 5 ВDC (12 Вт)"
  - group: "Фізичні та екологічні параметри"
    label: "Габарити та маса"
    value: "210 × 140 × 27 · 740"
    unit: "г"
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
## Інженерний огляд та роль у системі

**CAEN Quattro (модель R4321P)** — це компактний 4-портовий стаціонарний RAIN UHF RFID-зчитувач, розроблений для роздрібних порталів, розумних полиць та вузьких місць на складах. Маючи тонкий профіль всього **27 мм**, він забезпечує провідну вихідну потужність до **+31.5 дБм (1.4 Вт)** на чотирьох моностатичних портах RP-TNC. 

Працюючи на процесорі **ARM9 @ 400 МГц** із вбудованою ОС **Debian Linux**, пристрій підтримує локальні Java-додатки, користувацькі скрипти та пряме підключення периферійних пристроїв USB без необхідності у зовнішньому ПК.

## Ключові характеристики та інтерфейси

* **РЧ та живлення:** Працює в діапазонах ETSI/FCC із потужністю до +31.5 дБм, чутливістю -84 дБм та стандартним живленням **IEEE 802.3af PoE** (12.95 Вт) або 5 ВDC.
* **Підключення та вводи/виводи:** Має Gigabit Ethernet, порти USB Host/Device та 2 оптоізольовані цифрові входи / 2 виходи твердотільного реле через гвинтову клемну колодку.
* **Середовище:** Розміщений у корпусі з рейтингом IP30, розрахованому на роботу в приміщеннях при температурах від -10 °C до +55 °C.

## Часті запитання (FAQ)

* **Чи вимагає він PoE+ (802.3at)?** Ні, повна потужність +31.5 дБм досягається за допомогою стандартного **IEEE 802.3af PoE** або джерела живлення 5 ВDC.
* **Для чого призначений порт USB Host?** Він дозволяє підключати зовнішні периферійні пристрої, такі як сканери штрих-кодів або принтери, безпосередньо до зчитувача на базі Linux.
* **Як він порівнюється з CAEN Lepton4 (R4328P)?** Обидві моделі мають ідентичні габарити (210 × 140 × 27 мм), 4 порти RP-TNC та специфікації PoE, тоді як Lepton4 оновлено до чипа Impinj E710 для покращення чутливості до -90 дБм.
