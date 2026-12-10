---
title: "Przemysłowe 4-portowe czytniki RAIN RFID serii Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Czytniki klasy korporacyjnej (R700v1, R700v2, R720) obsługujące EPC Gen2v2 i Impinj Gen2X™, przetwarzanie brzegowe pod Linux, zasilanie PoE/PoE+ oraz szybkość odczytu do 1 100 tagów/s."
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
  - "Obsługa standardu EPCglobal UHF Gen2 v2 / ISO 18000-63 oraz protokołu Impinj Gen2X™"
  - "4 monostatyczne porty RP-TNC (50 Ω) · szybkość odczytu do 1 100 tagów/s"
  - "Elastyczne zasilanie: PoE (802.3af) lub PoE+ (802.3at) z negocjacją LLDP"
  - "Wbudowany system Linux z natywną obsługą REST API, LLRP oraz MQTT"
  - "Odlewana obudowa aluminiowa, stopień ochrony IP50, odporność na wstrząsy i wibracje MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Przetwarzanie Edge"
specs:
  - group: "Architektura RF"
    label: "Zakresy częstotliwości"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japonia: 916,7–920,9"
    unit: "MHz"
  - group: "Architektura RF"
    label: "Przewodzona moc wyjściowa TX"
    value: "10 … 33 (krok 0,25 dB, zależnie od regionu)"
    unit: "dBm"
  - group: "Architektura RF"
    label: "Czułość odbiornika"
    value: "-93 (Typowa CISC 90% PSR), Idealna: -94"
    unit: "dBm"
  - group: "Architektura RF"
    label: "Protokoły interfejsu radiowego"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Architektura RF"
    label: "Porty antenowe"
    value: "4 × monostatyczne RP-TNC (50 Ω)"
  - group: "Architektura RF"
    label: "Maksymalna szybkość odczytu"
    value: "do 1 100"
    unit: "tagów/s"
  - group: "Obliczenia i pamięć"
    label: "Procesor"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Obliczenia i pamięć"
    label: "Pamięć"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz w R700v2)"
  - group: "Obliczenia i pamięć"
    label: "Partycja aplikacji własnych (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Obliczenia i pamięć"
    label: "System operacyjny"
    value: "Bezpieczny Linux (jądro 6.6 lub 5.10) z firmware Impinj Octane"
  - group: "Zasilanie i interfejsy"
    label: "Sieć i zasilanie"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Zasilanie i interfejsy"
    label: "Łączność USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Zasilanie i interfejsy"
    label: "Optoizolowane GPIO"
    value: "2 × IN · 3 × OUT (listwa Phoenix Contact 9-pin 3,81 mm)"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony"
    value: "IP50 (odlewana obudowa aluminiowa)"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-20 … +55 (przy 31,5 dBm) / -20 … +50 (przy 33 dBm)"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "21,4 × 14,9 × 3,0 (bez uchwytów) · 0,96"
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
## Przegląd inżynieryjny i rola w systemie

Seria **Impinj R700** (R700v1, R700v2, R720) obejmuje 4-portowe czytniki RAIN RFID klasy korporacyjnej przeznaczone do zaawansowanych wdrożeń IoT. Oparte na nowoczesnych układach RF obsługujących EPC Gen2v2 oraz **Impinj Gen2X™**, osiągają szybkość do **1 100 odczytów/sekundę** przy typowej czułości odbiornika **-93 dBm**. Wbudowany system Linux zapewnia bezpieczne i aktualizowalne środowisko przetwarzania danych brzegowych z natywnym wsparciem MQTT, REST API oraz LLRP, eliminując potrzebę ciężkich serwerów pośredniczących.

## Budżet łącza RF i kalibracja mocy

Maksymalna moc nadawania na złączu antenowym wynosi **33 dBm (2 W)** przy zasilaniu PoE+. W regionach ETSI przepisowy limit promieniowania to 2 W ERP ($\approx 35{,}15\text{ dBm EIRP}$ względem dipola). Przy użyciu anteny o polaryzacji kołowej o zysku 8 dBiC (efektywny zysk liniowy $\approx 5{,}5\text{–}6\text{ dBi}$), moc wyjściową na porcie należy obniżyć do $\approx 29\text{ dBm}$, aby spełnić normy EIRP. W regionach FCC/SRRC dopuszczalne jest pełne 33 dBm na złączu.

## Matryca zasilania i GPIO

| Model | PoE (802.3af) | PoE+ (802.3at) | Uwagi |
| --- | --- | --- | --- |
| R700v1 | Obsługiwane (maks. 30 dBm) | Obsługiwane (maks. 33 dBm) | Negocjacja LLDP |
| R700v2 | Nieobsługiwane | Wymagane (maks. 33 dBm) | Wymaga PoE+ w każdym trybie |
| R720 | Obsługiwane (maks. 20 dBm) | Obsługiwane (maks. 33 dBm) | Negocjacja LLDP |

Złącze **GPIO (2 IN / 3 OUT)** jest w pełni optoizolowane (listwa Phoenix Contact 9-pin, raster 3,81 mm). Wejścia akceptują 3–30 V (logiczna 1), a wyjścia przełączają obciążenia do 1,5 A (Source/Sink).

## Najczęściej zadawane pytania (FAQ)

**Czy czytnik można zasilać przez zwykłe PoE (802.3af)?**
Tak dla modeli R700v1 i R720, ale maksymalna moc wyjściowa będzie ograniczona (odpowiednio do 30 dBm i 20 dBm). Model R700v2 wymaga zasilania PoE+ (802.3at) do jakiegokolwiek działania.

**Co daje obsługa Impinj Gen2X™?**
Jest to rozszerzenie standardu RAIN przyspieszające inwentaryzację, zwiększające zasięg odczytu i poprawiające obsługę dużych populacji tagów, działające bezkonfliktowo ze standardowymi tagami Gen2.

**Ile pamięci urządzenia jest dostępne dla własnych aplikacji?**
Partycja aplikacji niestandardowych (*Custom Application Partition*, CAP) udostępnia **256 MB** w R700v1/R720 oraz **768 MB** w R700v2, umożliwiając uruchamianie rozbudowanej logiki brzegowej bezpośrednio na czytniku.
