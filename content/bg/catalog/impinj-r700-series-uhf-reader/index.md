---
title: "Индустриални 4-портови RAIN RFID четци серия Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Корпоративни четци (R700v1, R700v2, R720) с поддръжка на EPC Gen2v2 и Impinj Gen2X™, edge обработка на Linux, PoE/PoE+ захранване и скорост на четене до 1 100 тага/s."
translationKey: "impinj-r700-series-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "IPJ-R700-341 / IPJ-R700-341-B / IPJ-R720-343"
manufacturer: "Impinj"
availability: "order"
image: "/uploads/catalog/impinj-r700-series-uhf-reader/Image01_1.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "Поддръжка на EPCglobal UHF Gen2 v2 / ISO 18000-63 и протокола Impinj Gen2X™"
  - "4 моностатични RP-TNC порта (50 Ω) · скорост на четене до 1 100 тага/s"
  - "Гъвкаво захранване: PoE (802.3af) или PoE+ (802.3at) с LLDP договаряне"
  - "Вградена Linux ОС с нативна поддръжка на REST API, LLRP и MQTT"
  - "Лято алуминиево шаси, защита IP50, устойчивост на удари и вибрации MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Edge обработка"
specs:
  - group: "RF архитектура"
    label: "Честотни ленти"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Япония: 916,7–920,9"
    unit: "MHz"
  - group: "RF архитектура"
    label: "Проведена изходна TX мощност"
    value: "10 … 33 (стъпка 0,25 dB, в зависимост от региона)"
    unit: "dBm"
  - group: "RF архитектура"
    label: "Чувствителност на приемника"
    value: "-93 (Типична CISC 90% PSR), Идеална: -94"
    unit: "dBm"
  - group: "RF архитектура"
    label: "Радиочестотни протоколи"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "RF архитектура"
    label: "Антенни портове"
    value: "4 × моностатични RP-TNC (50 Ω)"
  - group: "RF архитектура"
    label: "Пикова скорост на четене"
    value: "до 1 100"
    unit: "тага/s"
  - group: "Изчисления и памет"
    label: "Процесор"
    value: "R700v1/v2: Двуядрен 1 GHz · R720: Четириядрен 1,4 GHz ARM"
  - group: "Изчисления и памет"
    label: "Памет"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz при R700v2)"
  - group: "Изчисления и памет"
    label: "Дял за потребителски приложения (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Изчисления и памет"
    label: "Операционна система"
    value: "Защитен Linux (ядро 6.6 или 5.10) с фърмуер Impinj Octane"
  - group: "Захранване и интерфейси"
    label: "Мрежа и захранване"
    value: "10/100/1000 BASE-T Ethernet · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Захранване и интерфейси"
    label: "USB свързаност"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Захранване и интерфейси"
    label: "Оптоизолирани GPIO"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9-pin 3,81 mm)"
  - group: "Механика и среда"
    label: "Степен на защита"
    value: "IP50 (лят алуминий)"
  - group: "Механика и среда"
    label: "Работна температура"
    value: "-20 … +55 (при 31,5 dBm) / -20 … +50 (при 33 dBm)"
    unit: "°C"
  - group: "Механика и среда"
    label: "Размери и тегло"
    value: "21,4 × 14,9 × 3,0 (без скоби) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Datasheet (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Технически преглед и роля в системата

Серията **Impinj R700** (R700v1, R700v2, R720) представлява корпоративни 4-портови RAIN RFID четци, проектирани за високопроизводителни IoT внедрявания. Изградени около усъвършенствани RF ядра с поддръжка на EPC Gen2v2 и Impinj Gen2X™, те осигуряват до 1 100 четения в секунда при типична чувствителност на приемане -93 dBm. Вградената Linux ОС предоставя защитена и обновяема среда за edge обработка на данни с нативна поддръжка на MQTT, REST API и LLRP, елиминирайки нуждата от тежък middleware.

## Бюджет на RF връзката и калибриране на мощността

Максималната проведена мощност на предаване е 33 dBm (2 W) при PoE+ захранване. В регионите ETSI регулаторният лимит на излъчване е 2 W ERP ($\approx 35{,}15\text{ dBm}$ EIRP спрямо дипол). При използване на кръгово поляризирана антена с усилване 8 dBiC (ефективно линейно усилване $\approx 5{,}5$–$6\text{ dBi}$), проведената мощност трябва да се намали до $\approx 29\text{ dBm}$, за да се спазят ограниченията на EIRP. В регионите FCC/SRRC е допустим пълният проведен изход от 33 dBm.

## Матрица на захранване и GPIO

| Модел | PoE (802.3af) | PoE+ (802.3at) | Бележка |
| --- | --- | --- | --- |
| R700v1 | Поддържа се (макс. 30 dBm) | Поддържа се (макс. 33 dBm) | LLDP договаряне |
| R700v2 | Не се поддържа | Изисква се (макс. 33 dBm) | Изисква PoE+ за всички режими |
| R720 | Поддържа се (макс. 20 dBm) | Поддържа се (макс. 33 dBm) | LLDP договаряне |

GPIO (2 IN / 3 OUT) е напълно оптоизолиран. Конектор: Phoenix Contact 9-pin, стъпка 3,81 mm. Входовете приемат 3–30 V (лог. 1), а изходите осигуряват комутация до 1,5 A (Source/Sink).

## Често задавани въпроси (FAQ)

**Може ли четецът да се захранва през стандартно PoE (802.3af)?**
Да, при моделите R700v1 и R720, но максималната мощност на предаване ще бъде ограничена (съответно 30 dBm и 20 dBm). Моделът R700v2 изисква PoE+ за всякаква работа.

**Какво осигурява поддръжката на Impinj Gen2X™?**
Това е подобрение на стандарта RAIN, което увеличава скоростта на инвентаризация, удължава обхвата на четене и управлява ефективно големи популации от тагове, работейки безконфликтно със стандартни Gen2 тагове.

**Колко памет в устройството е налична за потребителски приложения?**
Дялът Custom Application Partition (CAP) предоставя 256 MB при R700v1/R720 и 768 MB при R700v2, позволявайки разгръщането на мощна edge логика директно в четеца.
