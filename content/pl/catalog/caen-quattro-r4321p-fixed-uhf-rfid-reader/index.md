---
title: "Stacjonarny czytnik RFID UHF CAEN Quattro (Model R4321P, 4-portowy)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Kompaktowy 4-portowy czytnik stacjonarny RAIN UHF RFID z przewodzoną mocą TX do +31,5 dBm (ETSI), czułością odbiornika -84 dBm, zasilaniem PoE IEEE 802.3af, systemem Debian Linux oraz optoizolowanym GPIO."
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
  - "4 monostatyczne porty antenowe RP-TNC (50 Ω) dostarczające do +31,5 dBm (1,4 W) mocy przewodzonej w pasmach ETSI"
  - "Czułość odbiornika -84 dBm z obsługą trybu Dense Reader Mode (DRM)"
  - "Zasilanie jednym kablem IEEE 802.3af PoE (12,95 W) lub zewnętrznym źródłem 5 VDC (12 W)"
  - "Procesor Atmel AT91SAM9G25 (ARM9 @ 400 MHz) z wbudowanym systemem Debian Linux, obsługą skryptów i Java"
  - "4 optoizolowane linie GPIO (2 IN / 2 OUT) na 10-stykowym złączu śrubowym w smukłej obudowie 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Czytnik stacjonarny"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Przewodzona moc wyjściowa TX"
    value: "Do +31,5 (1,4 W ETSI) / Do +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maks. czułość odbiornika"
    value: "-84"
    unit: "dBm"
  - group: "Obliczenia i oprogramowanie"
    label: "Procesor i system operacyjny"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Wbudowany Debian Linux"
  - group: "Zasilanie i interfejsy"
    label: "Opcje zasilania"
    value: "IEEE 802.3af PoE (12,95 W) lub 5 VDC (12 W)"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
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
## Przegląd inżynieryjny i rola w systemie

**CAEN Quattro (Model R4321P)** to kompaktowy 4-portowy czytnik stacjonarny RAIN UHF RFID do bramek handlowych, inteligentnych półek oraz punktów kontrolnych w magazynach. Przy grubości obudowy zaledwie **27 mm** dostarcza do **+31,5 dBm (1,4 W)** mocy wyjściowej na czterech monostatycznych gniazdach RP-TNC.

Zasilany procesorem **ARM9 @ 400 MHz** pod kontrolą wbudowanego systemu **Debian Linux**, czytnik uruchamia lokalne aplikacje Java, własne skrypty oraz bezpośrednio obsługuje urządzenia peryferyjne USB bez konieczności stosowania zewnętrznego komputera PC.

## Kluczowe parametry i interfejsy

* **RF i zasilanie:** Praca w pasmach ETSI/FCC z mocą do +31,5 dBm, czułością -84 dBm i zasilaniem przez standardowe **IEEE 802.3af PoE** (12,95 W) lub 5 VDC.
* **Łączność i I/O:** Wyposażony w Gigabit Ethernet, porty USB Host/Device oraz 2 optoizolowane wejścia cyfrowe / 2 wyjścia przekaźnikowe SSR na listwie zaciskowej.
* **Środowisko pracy:** Obudowa o klasie ochrony IP30 przeznaczona do pracy wewnątrz budynków w zakresie temperatur od -10 °C do +55 °C.

## Najczęściej zadawane pytania (FAQ)

* **Czy wymaga zasilania PoE+ (802.3at)?** Nie, pełne +31,5 dBm uzyskiwane jest ze standardowego **IEEE 802.3af PoE** lub zasilacza 5 VDC.
* **Do czego służy port USB Host?** Pozwala na bezpośrednie podłączenie urządzeń zewnętrznych takich jak skanery kodów kreskowych lub drukarki do czytnika pracującego pod Linuksem.
* **Jak wypada w porównaniu z CAEN Lepton4 (R4328P)?** Oba modele mają identyczne wymiary (210 × 140 × 27 mm), 4 porty RP-TNC i parametry PoE, natomiast Lepton4 wykorzystuje nowszy układ Impinj E710 zapewniający czułość -90 dBm.
