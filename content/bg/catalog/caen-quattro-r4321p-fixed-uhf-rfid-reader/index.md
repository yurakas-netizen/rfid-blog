---
title: "Стационарен UHF RFID четец CAEN Quattro (модел R4321P, 4-портов)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Компактен 4-портов стационарен RAIN UHF RFID четец с до +31,5 dBm проведена TX мощност (ETSI), чувствителност -84 dBm, IEEE 802.3af PoE, вграден Debian Linux и оптоизолиран GPIO."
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
  - "4 моностатични антенни порта RP-TNC (50 Ω), осигуряващи до +31,5 dBm (1,4 W) проведена TX мощност в ETSI лентите"
  - "Чувствителност на приемника -84 dBm с управление на режима Gen2 Dense Reader Mode (DRM)"
  - "Захранване по един кабел чрез IEEE 802.3af PoE (12,95 W) или външен източник 5 VDC (12 W)"
  - "Процесор Atmel AT91SAM9G25 (ARM9 @ 400 MHz) с вграден Debian Linux, скриптов модул и поддръжка на Java"
  - "4 оптоизолирани GPIO линии (2 IN / 2 OUT) на 10-пинов винтов клемник в тънък корпус от 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Стационарен четец"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "RF характеристики"
    label: "Честотна лента (ETSI / FCC)"
    value: "865,600–867,600 (4 канала) / 902–928 (50 канала)"
    unit: "MHz"
  - group: "RF характеристики"
    label: "Проведена изходна TX мощност"
    value: "До +31,5 (1,4 W ETSI) / До +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "RF характеристики"
    label: "Макс. чувствителност на приемника"
    value: "-84"
    unit: "dBm"
  - group: "Изчисления и софтуер"
    label: "Процесор и операционна система"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · вграден Debian Linux"
  - group: "Захранване и интерфейси"
    label: "Опции за захранване"
    value: "IEEE 802.3af PoE (12,95 W) или 5 VDC (12 W)"
  - group: "Физически и екологични параметри"
    label: "Размери и тегло"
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
## Технически преглед и роля в системата

**CAEN Quattro (модел R4321P)** е компактен 4-портов стационарен RAIN UHF RFID четец, предназначен за търговски портали, интелигентни стелажи и складови пропусквателни точки. С тънък профил от едва **27 mm**, той осигурява до **+31,5 dBm (1,4 W)** проведена изходна мощност през четири моностатични RP-TNC порта.

Работейки на процесор **ARM9 @ 400 MHz** с вграден **Debian Linux**, устройството поддържа локални Java приложения, потребителски скриптове и директно свързване на USB периферия без необходимост от външен компютър.

## Основни характеристики и интерфейси

* **RF и захранване:** Работи на ETSI/FCC честоти с мощност до +31,5 dBm, чувствителност -84 dBm и стандартно захранване **IEEE 802.3af PoE** (12,95 W) или 5 VDC.
* **Свързаност и I/O:** Разполага с Gigabit Ethernet, USB Host/Device портове и 2 оптоизолирани цифрови входа / 2 полупроводникови релейни изхода чрез винтов клемник.
* **Околна среда:** Корпус с рейтинг IP30 за работа на закрито при температура от -10 °C до +55 °C.

## Често задавани въпроси (FAQ)

* **Изисква ли PoE+ (802.3at)?** Не, пълната мощност от +31,5 dBm се постига чрез стандартно **IEEE 802.3af PoE** или захранване 5 VDC.
* **За какво служи портът USB Host?** Позволява директно свързване на външни периферни устройства като баркод скенери или принтери към базирания на Linux четец.
* **Как се сравнява с CAEN Lepton4 (R4328P)?** И двата споделят еднакви размери (210 × 140 × 27 mm), 4 RP-TNC порта и PoE спецификации, като Lepton4 преминава към чип Impinj E710 за по-добра чувствителност от -90 dBm.
