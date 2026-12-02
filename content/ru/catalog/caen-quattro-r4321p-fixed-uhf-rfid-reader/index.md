---
title: "CAEN Quattro — стационарный UHF RFID-считыватель (модель R4321P, 4 порта)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Компактный 4-портовый стационарный RAIN UHF RFID-считыватель с проводимой выходной мощностью передатчика до +31.5 дБм (ETSI), чувствительностью приемника -84 дБм, питанием IEEE 802.3af PoE, встроенной ОС Debian Linux и оптоизолированными GPIO."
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
  - "4 моностатических порта антенны RP-TNC (50 Ом), обеспечивающие проводимую выходную мощность передатчика до +31.5 дБм (1.4 Вт) в диапазонах ETSI"
  - "Чувствительность приемника -84 дБм с управлением режимом плотного считывания (Dense Reader Mode, DRM) Gen2"
  - "Питание по одному кабелю IEEE 802.3af PoE (12.95 Вт) или внешний источник 5 ВDC (12 Вт)"
  - "Процессор Atmel AT91SAM9G25 (ARM9 @ 400 МГц) под управлением встроенной ОС Debian Linux с поддержкой внутренних скриптов и Java"
  - "4 оптоизолированные линии GPIO (2 входа / 2 выхода) через 10-полюсную винтовую клеммную колодку в тонком корпусе 27 мм"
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
    label: "Частотный диапазон (ETSI / FCC)"
    value: "865.600–867.600 (4 канала) / 902–928 (50 каналов)"
    unit: "MHz"
  - group: "РЧ-характеристики"
    label: "Проводимая выходная мощность передатчика"
    value: "До +31.5 (1.4 Вт ETSI) / До +30.0 (1 Вт FCC)"
    unit: "dBm"
  - group: "РЧ-характеристики"
    label: "Макс. чувствительность приемника"
    value: "-84"
    unit: "dBm"
  - group: "Вычисления и ПО"
    label: "Процессор и операционная система"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 МГц) · Встроенный Debian Linux"
  - group: "Питание и интерфейсы"
    label: "Варианты питания"
    value: "IEEE 802.3af PoE (12.95 Вт) или 5 ВDC (12 Вт)"
  - group: "Физические и экологические параметры"
    label: "Габариты и масса"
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
## Инженерный обзор и роль в системе

**CAEN Quattro (модель R4321P)** — это компактный 4-портовый стационарный RAIN UHF RFID-считыватель, разработанный для розничных порталов, умных полок и узких мест на складах. Имея тонкий профиль всего **27 мм**, он обеспечивает проводимую выходную мощность до **+31.5 дБм (1.4 Вт)** на четырех моностатических портах RP-TNC. 

Работая на процессоре **ARM9 @ 400 МГц** со встроенной ОС **Debian Linux**, устройство поддерживает локальные Java-приложения, пользовательские скрипты и прямое подключение периферийных устройств USB без необходимости во внешнем ПК.

## Ключевые характеристики и интерфейсы

* **РЧ и питание:** Работает в диапазонах ETSI/FCC с мощностью до +31.5 дБм, чувствительностью -84 дБм и стандартным питанием **IEEE 802.3af PoE** (12.95 Вт) или 5 ВDC.
* **Подключение и вводы/выводы:** Имеет Gigabit Ethernet, порты USB Host/Device и 2 оптоизолированных цифровых входа / 2 выхода твердотельного реле через винтовую клеммную колодку.
* **Среда:** Размещен в корпусе с рейтингом IP30, рассчитанном на работу в помещениях при температурах от -10 °C до +55 °C.

## Часто задаваемые вопросы (FAQ)

* **Требует ли он PoE+ (802.3at)?** Нет, полная мощность +31.5 дБм достигается с помощью стандартного **IEEE 802.3af PoE** или источника питания 5 ВDC.
* **Для чего предназначен порт USB Host?** Он позволяет подключать внешние периферийные устройства, такие как сканеры штрих-кодов или принтеры, непосредственно к считывателю на базе Linux.
* **Как он сравнивается с CAEN Lepton4 (R4328P)?** Обе модели имеют идентичные габариты (210 × 140 × 27 мм), 4 порта RP-TNC и спецификации PoE, тогда как Lepton4 обновлен до чипа Impinj E710 для улучшения чувствительности до -90 дБм.
