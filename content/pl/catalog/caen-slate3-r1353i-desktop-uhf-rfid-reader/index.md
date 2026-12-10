---
title: "Biurkowy czytnik RFID UHF CAEN Slate3 (Model R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Smukły biurkowy czytnik RAIN UHF RFID zasilany przez USB-C ze zintegrowaną anteną o polaryzacji kołowej, układem RF Impinj E310 (Lepton3), natywną emulacją klawiatury HID, przyciskiem/wejściem wyzwalającym i zasięgiem do 1 m."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ szt."
commentsMode: "all"
math: true
highlights:
  - "Zbudowany na module UHF CAEN Lepton3 (układ Impinj E310) ze zintegrowaną anteną o polaryzacji kołowej"
  - "Regulowana moc wyjściowa RF od -5 do +20 dBm (ETSI ERP) / -3 do +22 dBm (FCC EIRP) dla stref kontrolnych do 1 m"
  - "Jednoprzewodowe zasilanie i transmisja danych USB 2.0 Type-C (5 VDC z magistrali, bez zewnętrznego zasilacza)"
  - "Podwójny profil pracy: bezsterownikowa emulacja klawiatury USB HID oraz protokół szeregowy/API CAEN Easy2Read"
  - "Wbudowany przycisk wyzwalający, gniazdo jack 3,5 mm na pedał/czujnik zewnętrzny, dwutonowy buzzer, diody LED i wibracja haptyczna"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Czytnik biurkowy"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Wypromieniowana moc wyjściowa RF"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Architektura rdzenia RF"
    value: "Moduł CAEN Lepton3 (układ RAIN RFID Impinj E310)"
  - group: "Parametry RF"
    label: "Nominalny zasięg odczytu"
    value: "do 1,0 (zależnie od tagu i mocy)"
    unit: "m"
  - group: "Parametry RF"
    label: "Zintegrowana antena"
    value: "Wewnętrzna antena patch o polaryzacji kołowej"
  - group: "Parametry RF"
    label: "Protokoły interfejsu radiowego"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Obliczenia i oprogramowanie"
    label: "Profile pracy"
    value: "Emulacja klawiatury USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Obliczenia i oprogramowanie"
    label: "Konfiguracja i pakiety SDK"
    value: "R1353I Configuration Tool · Easy Controller · SDK C / C# / Java / Python"
  - group: "Zasilanie i interfejsy"
    label: "Interfejs hosta i zasilanie"
    value: "USB 2.0 Type-C Device (zasilanie z magistrali 5 VDC, maks. 3,5 W)"
  - group: "Zasilanie i interfejsy"
    label: "Wyzwalanie i sygnalizacja operatora"
    value: "Wbudowany przycisk · Gniazdo Trigger 3,5 mm · LED · Buzzer · Wibracja"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony"
    value: "IP30 (niskoprofilowa podkładka biurkowa ABS/poliwęglan)"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Przegląd inżynieryjny i rola w systemie

**CAEN Slate3 (Model R1353I)** to wyjątkowo smukły (**17 mm** wysokości) biurkowy czytnik RAIN UHF RFID stworzony na stanowiska kasowe POS, stacje kodowania etykiet, lady biblioteczne oraz punkty rejestracji w ochronie zdrowia. Zbudowany wokół modułu UHF **CAEN Lepton3** (**układ Impinj E310**) i zintegrowanej anteny o polaryzacji kołowej, zapewnia szybki odczyt pojedynczych sztuk i małych partii na odległość do **1,0 m** za pomocą jednego kabla **USB 2.0 Type-C**, bez zewnętrznego zasilacza sieciowego.

Ponieważ nieekranowane czytniki biurkowe UHF często odczytują przypadkowe artykuły z sąsiednich wieszaków lub stołów pakowania, Slate3 łączy szeroki zakres tłumienia mocy (aż do **-5 dBm ERP**) z **wbudowanym przyciskiem wyzwalającym** oraz **wejściem jack 3,5 mm** dla pedału nożnego lub fotokomórki — gwarantując emisję RF wyłącznie w chwili celowego położenia towaru na podkładce.

## Kształtowanie strefy RF i tłumienie mocy

W odróżnieniu od czytników bramkowych projektowanych pod maksymalny zasięg, Slate3 skalibrowano do precyzyjnie kontrolowanych stref pola bliskiego i krótkiego zasięgu na blacie:

* **Szeroka dynamika tłumienia:** Wypromieniowana moc programowana jest co 1 dB od **-5 dBm do +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) lub **-3 dBm do +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), co pozwala zawęzić strefę odczytu do kilku centymetrów przy kodowaniu pojedynczej etykiety lub rozszerzyć ją do ~1,0 m dla koszyków wieloartykułowych.
* **Polaryzacja kołowa:** Wewnętrzna antena patch eliminuje martwe punkty orientacji, gdy oznakowana odzież, dokumenty czy pudełka leżą płasko lub pionowo na obudowie czytnika.

## Matryca interfejsów, wyzwalaczy i sygnalizacji operatora

Komunikacja z hostem, zasilanie i sygnały wyzwalaczy zewnętrznych mieszczą się w smukłej obudowie biurkowej:

| Interfejs / Funkcja | Specyfikacja elektryczna / protokół | Rola na stanowisku roboczym |
| :--- | :--- | :--- |
| **Port USB Type-C** | USB 2.0 Device · Zasilanie z magistrali 5 VDC (maks. 3,5 W) | Zasilanie i dane jednym przewodem (klawiatura HID lub Virtual COM) |
| **Wbudowany wyzwalacz** | Przycisk dotykowy na górnej powierzchni | Ręczne wyzwalanie odczytu lub kodowania na stanowisku POS |
| **Zewnętrzne gniazdo Trigger** | Pomocnicze wejście jack TRS 3,5 mm | Podłączenie przemysłowych pedałów nożnych lub optycznych czujników obecności |
| **Sygnalizacja multimodalna** | Diody stanu LED + dwutonowy buzzer + silnik wibracyjny | Wyraźne powiadomienia dźwiękowe, świetlne i dotykowe w głośnych pomieszczeniach |

## Profile pracy i integracja programowa

1. **Bezsterownikowa emulacja klawiatury USB HID:** Od razu po podpięciu Slate3 zgłasza się jako standardowa klawiatura USB w Windows, Linux, macOS i Android — wpisując sformatowane ciągi EPC, TID lub pamięci użytkownika bezpośrednio w aktywne pole ERP, WMS czy przeglądarki z regulowanym prefiksem/sufiksem i blokadą duplikatów.
2. **Protokół CAEN Easy2Read i SDK:** Przełączenie w tryb Virtual COM udostępnia pełne binarne API **Easy2Read** (biblioteki C, C#, Java i Python), dając dostęp do masowego kodowania, zapisu EPC, zabezpieczania hasłem Access/Kill oraz filtrowania RSSI.
3. **R1353I Configuration Tool & Easy Controller:** Narzędzia Windows do testowania odczytu/zapisu, regulacji tłumienia RF, konfiguracji wyzwalacza i aktualizacji firmware przez USB-C.

## Najczęściej zadawane pytania (FAQ)

### Czym różni się CAEN Slate3 (R1353I) od modelu CAEN Hex (R1290I)?

**Slate3 (R1353I)** to typowa **biurkowa podkładka USB-C** z rdzeniem RF Impinj E310, emulacją klawiatury HID bez sterowników, wejściami wyzwalacza przycisk/pedał oraz wibracją haptyczną. **Hex (R1290I)** to czytnik ścienno-stanowiskowy dodający **Ethernet PoE**, **zewnętrzny port antenowy RP-TNC**, **4 linie GPIO** oraz **wyświetlacz OLED**.

### Czy Slate3 umożliwia zapis i blokowanie danych EPC, czy działa tylko w trybie odczytu?

Domyślny profil **USB HID** służy wyłącznie do odczytu i wpisywania danych jako klawiatura, ale przełączenie czytnika w tryb szeregowy **Easy2Read** odblokowuje pełny odczyt, zapis, zabezpieczanie hasłem i komendę *kill* dla banków EPC, TID oraz User.

### Jak zapobiec odczytywaniu przez Slate3 sąsiedniego towaru na pobliskich regałach?

Należy połączyć dwie wbudowane funkcje: obniżyć wypromieniowaną moc RF w kierunku **-5 dBm ERP** w narzędziu konfiguracyjnym (zawężenie strefy do powierzchni podkładki) oraz ustawić emisję RF wyłącznie po wciśnięciu **przycisku na obudowie** lub **zewnętrznego pedału 3,5 mm**.
