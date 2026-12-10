---
title: "Wielozadaniowy czytnik RFID UHF CAEN Hex (Model R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Wielozadaniowy biurkowy i naścienny czytnik RAIN UHF RFID ze zintegrowaną anteną o polaryzacji kołowej, zewnętrznym portem RP-TNC, ekranem OLED, łącznością PoE/USB oraz optoizolowanym GPIO."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ szt."
commentsMode: "all"
math: true
highlights:
  - "Zintegrowana antena o polaryzacji kołowej połączona z 1 zewnętrznym portem RP-TNC w celu poszerzenia zasięgu"
  - "Programowalna moc RF od 8 dBm do 25 dBm ERP (ETSI) / 8,5 dBm do 25,5 dBm ERP (FCC) z krokiem 1 dB"
  - "Podwójna łączność z hostem: Ethernet 10/100Base-T z IEEE 802.3af PoE oraz USB 2.0 Hi-Speed"
  - "Wbudowany monochromatyczny wyświetlacz stanu OLED, klawiatura, czujnik zbliżeniowy, wielokolorowe LED i buzzer"
  - "4 optoizolowane linie GPIO (2 IN / 2 OUT) dla zewnętrznych czujników wyzwalających i przekaźników sygnalizacyjnych"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Zintegrowany czytnik"
  - "PoE"
  - "Biurkowy i naścienny"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Wypromieniowana moc wyjściowa RF"
    value: "8 … 25 (ETSI) / 8.5 … 25.5 (FCC)"
    unit: "dBm ERP"
  - group: "Parametry RF"
    label: "Anteny"
    value: "Zintegrowana o polaryzacji kołowej + 1 × zewnętrzna RP-TNC żeńska"
  - group: "Parametry RF"
    label: "Protokoły interfejsu radiowego"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Obliczenia i interfejs użytkownika"
    label: "Protokoły integracji z hostem"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Emulacja klawiatury"
  - group: "Obliczenia i interfejs użytkownika"
    label: "Lokalna sygnalizacja operatora"
    value: "Ekran OLED · Klawiatura · Czujnik zbliżeniowy · 4 diody LED · Buzzer"
  - group: "Zasilanie i interfejsy"
    label: "Interfejsy sieciowe i USB"
    value: "Ethernet (RJ45) z IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Zasilanie i interfejsy"
    label: "Opcje zasilania"
    value: "IEEE 802.3af PoE lub 5 VDC przez USB / zasilacz zewnętrzny"
  - group: "Zasilanie i interfejsy"
    label: "GPIO z izolacją optyczną"
    value: "2 × wejścia optoizolowane · 2 × wyjścia optoizolowane"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony"
    value: "IP30"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-10 … +55"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Przegląd inżynieryjny i rola w systemie

**CAEN Hex (Model R1290I)** to płaski, wielozadaniowy czytnik RAIN UHF RFID stworzony do punktów odczytu bliskiego i średniego zasięgu — takich jak stanowiska kasowe, szafy medyczne, punkty obiegu dokumentów oraz wąskie przejścia drzwiowe. Dzięki umieszczeniu **zintegrowanej anteny o polaryzacji kołowej** w obudowie o grubości 25 mm wraz z **zewnętrznym portem RP-TNC**, jedno urządzenie zasilane przez PoE może obsłużyć zarówno blat stanowiska, jak i sąsiednią strefę.

W odróżnieniu od przemysłowych urządzeń typu „czarna skrzynka”, Hex integruje na panelu przednim **ekran OLED, klawiaturę, czujnik zbliżeniowy oraz cztery diody LED**, zapewniając operatorowi natychmiastowe potwierdzenie wizualne i dźwiękowe bez podłączania monitora.

## Pokrycie strefy RF i kalibracja mocy

Regulacja mocy w krokach co **1 dB** w zakresie **8 dBm – 25 dBm ERP** (ETSI) lub **8,5 dBm – 25,5 dBm ERP** (FCC) zapobiega przypadkowym odczytom sąsiednich produktów w zatłoczonych magazynach i przy sąsiednich stanowiskach pakowania:

* **Wewnętrzna antena kołowa:** Zoptymalizowana do stref bliskiego pola oraz stanowisk biurkowych/ściennych do ok. 1,5–2 m w zależności od rozmiaru tagu i tłumienia mocy.
* **Port anteny zewnętrznej (RP-TNC):** Pozwala podłączyć dodatkową antenę panelową do nadzoru przeciwległej ościeżnicy lub półki bez dokładania drugiego czytnika sieciowego.

## Matryca zasilania, sieci i interfejsu operatora

| Interfejs / Funkcja | Specyfikacja | Rola we wdrożeniu |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Dane i zasilanie jednym kablem dla montażu ściennego i szafowego |
| **USB 2.0 Hi-Speed** | USB Device (zasilanie 5 VDC z magistrali) | Podłączenie Plug-and-Play do komputera stacjonarnego lub kasy POS |
| **Optoizolowane GPIO** | 2 × wejścia cyfrowe · 2 × wyjścia cyfrowe | Wyzwalacze fotokomórek, przyciski, zewnętrzne kolumny sygnalizacyjne |
| **Ekran OLED i klawiatura** | Monochromatyczny OLED + przyciski dotykowe | Lokalna diagnostyka IP/stanu oraz obsługa trybu wsadowego |
| **Czujnik zbliżeniowy** | Wbudowany optyczny detektor obecności | Wybudza pole RF wyłącznie po zbliżeniu obiektu lub dłoni operatora |

## Oprogramowanie i integracja z hostem

1. **Protokół CAEN Easy2Read i SDK:** Pełna zgodność ze zunifikowanym API CAEN dla C, C#, Java i Pythona, ułatwiająca wspólną integrację z czytnikami Quattro i Proton.
2. **Emulacja klawiatury HID:** Umożliwia bezpośrednie przekazywanie znaków EPC/ASCII przez USB do starszych systemów ERP/POS bez dodatkowego oprogramowania pośredniczącego.
3. **Konfigurator WWW:** Wbudowany interfejs HTTP do ustawiania poziomów mocy TX, multipleksowania anten i reguł wyzwalania GPIO.

## Najczęściej zadawane pytania (FAQ)

### Czy CAEN Hex (R1290I) może pracować wyłącznie z zasilania USB bez PoE?

Tak. W zastosowaniach biurkowych do kodowania lub na stanowiskach POS Hex zasila się i komunikuje bezpośrednio przez **USB 2.0 (5 VDC)**. Przy montażu na ścianie lub z dala od komputera płynnie wykorzystuje zasilanie sieciowe **IEEE 802.3af PoE**.

### W czym pomaga czujnik zbliżeniowy na stanowisku biurkowym lub w kiosku?

Przy ciągłym nadawaniu RF czytnik mógłby przypadkowo sczytywać sąsiednie produkty lub się nagrzewać. Wbudowany **czujnik zbliżeniowy** utrzymuje stopień RF w stanie uśpienia do momentu pojawienia się przedmiotu lub dłoni w strefie roboczej.

### Czy do czytnika Hex można podłączyć zewnętrzną antenę dalekiego zasięgu?

Hex ma jeden zewnętrzny port **RP-TNC** obok anteny wewnętrznej. Ponieważ jednak maksymalna moc jest ograniczona do **25 dBm ERP** (zasięg średni), do pełnowymiarowych bramek dokowych (+31,5 dBm) zaleca się modele **CAEN Quattro (R4321P)** lub **Proton (R4320P)**.
