---
title: "Stacjonarny czytnik RFID UHF Brady FR22 (4-portowy, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Modułowy, przemysłowy 4-portowy czytnik stacjonarny RAIN UHF RFID: moc TX przewodzona +30/+33 dBm, czułość odbiornika do -84 dBm, szybkość odczytu 1 000 tagów/s, PoE/PoE+ IEEE 802.3af/at, środowisko Linux Docker oraz opcjonalna zintegrowana antena ze sterowaniem wiązką."
translationKey: "brady-fr22-fixed-uhf-rfid-reader"
date: 2026-12-03T06:49:00Z
weight: 19
catalogType: "reader"
sku: "B-FR22-EU-4P"
manufacturer: "Brady Corporation"
availability: "order"
image: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ szt."
commentsMode: "all"
math: true
highlights:
  - "4 zewnętrzne porty antenowe SMA (50 Ω) z opcją zintegrowanej anteny fazowanej sterowanej programowo (wariant FR22+1)"
  - "Przewodzona moc TX do +30 dBm (ETSI 865–868 MHz) i +33 dBm (FCC 902–928 MHz) z krokiem 1 dB oraz szybkością odczytu do 1 000 tagów/s"
  - "Wbudowany komputer brzegowy Linux obsługujący kontenery Docker, MQTT, API REST, LLRP oraz Nordic ID NUR API"
  - "Elastyczne zasilanie przemysłowe: PoE IEEE 802.3af, PoE+ IEEE 802.3at lub szerokozakresowe 12–24 VDC"
  - "Modułowa szyna rozszerzeń dla zatrzaskowych modułów 4G LTE / GPS lub przemysłowych interfejsów RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Przewodzona moc wyjściowa TX"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · krok 1 dB"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maks. czułość odbiornika"
    value: "-84"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maksymalna szybkość odczytu"
    value: "do 1 000"
    unit: "tagów/s"
  - group: "Parametry RF"
    label: "Protokoły interfejsu radiowego"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Parametry RF"
    label: "Porty antenowe i opcja zintegrowana"
    value: "4 × SMA żeńskie (50 Ω) + opcjonalna antena zintegrowana (4+1)"
  - group: "Obliczenia brzegowe i oprogramowanie"
    label: "System operacyjny i kontenery"
    value: "Wbudowany Linux · Docker Container Runtime · interfejs WWW"
  - group: "Obliczenia brzegowe i oprogramowanie"
    label: "Protokoły integracji z hostem"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Zasilanie i interfejsy"
    label: "Łączność sieciowa i lokalna"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Zasilanie i interfejsy"
    label: "Opcje zasilania"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Zasilanie i interfejsy"
    label: "GPIO z izolacją optyczną"
    value: "4 × wejścia optoizolowane (maks. 24 VDC) · 4 × wyjścia optoizolowane (maks. 24 VDC / 50 mA)"
  - group: "Zasilanie i interfejsy"
    label: "Modułowa szyna rozszerzeń"
    value: "Boczne moduły zatrzaskowe 4G LTE / GPS lub RS-232 / magistrala CAN"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony"
    value: "IP20 (obudowa aluminiowo-poliwęglanowa)"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "180 × 125 × 29 · 430 g"
    unit: "mm"
documents:
  - title: "Nordic-ID-FR22-datasheet-1v5"
    docType: "datasheet"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Nordic-ID-FR22-datasheet-1v5.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "BRADY_FR22_RFID_Fixed_Reader_User_Guide"
    docType: "manual"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/BRADY_FR22_RFID_Fixed_Reader_User_Guide.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
  - kind: "case"
    translationKey: "rfid-logistics-implementation-guide"
---
## Przegląd inżynieryjny i rola w systemie

**Brady FR22** (opracowany na przemysłowej platformie Nordic ID NUR2) to kompaktowy, modułowy czytnik stacjonarny RAIN UHF RFID przeznaczony do inteligentnych linii produkcyjnych, automatycznych bramek magazynowych, zapleczy sklepów detalicznych oraz dedykowanych kiosków przemysłowych. Przy wymiarach zaledwie **180 × 125 × 29 mm** i masie **430 g** łączy silnik RF Gen2v2 o wydajności **1 000 tagów/s** z otwartym komputerem **wbudowanego systemu Linux** zdolnym do uruchamiania kontenerów **Docker** bezpośrednio na brzegu sieci.

Dostępny zarówno w standardowej konfiguracji **4-portowej (`FR22`)**, jak i w wersji **4+1 (`FR22+1`)** ze zintegrowaną, sterowaną programowo anteną fazowaną, czytnik udostępnia także boczną szynę rozszerzeń umożliwiającą dopięcie modułów **4G LTE / GPS** lub **RS-232 / CAN** bez zewnętrznych bramek.

## Budżet łącza RF i architektura złączy SMA

W przeciwieństwie do większości czytników północnoamerykańskich wyposażanych w gniazda RP-TNC, Brady FR22 wykorzystuje **4 porty koncentryczne SMA żeńskie (50 Ω)** — wymagające przewodów pośrednich SMA-na-RP-TNC lub SMA-na-N przy pracy z typowymi antenami panelowymi firm trzecich. Zgodnie z normą ETSI EN 302 208 (limit 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) należy skalibrować przewodzoną moc TX $P_{\text{TX}}$ względem tłumienia kabla $L_{\text{cable}}$ i zysku anteny kołowej $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Strojenie bramki ETSI:** Przy 3 m kabla LMR-240 ($L_{\text{cable}} \approx 0{,}72\text{ dB}$ przy 866 MHz) i antenie o polaryzacji kołowej $8{,}5\text{ dBiC}$ (efektywny zysk liniowy $\approx 5{,}5\text{ dBi}$), maksymalna moc ETSI urządzenia FR22 wynosząca **+30,0 dBm (1 W)** daje $\approx 34{,}8\text{ dBm EIRP}$ — wykorzystując pełny limit prawny 2 W ERP na standardowym **IEEE 802.3af PoE**.
* **Opcja zintegrowanej anteny FR22+1:** Łączy cztery zewnętrzne porty SMA z wbudowaną wieloelementową anteną sterowaną programowo, umożliwiając pokrycie przejścia z sufitu w połączeniu z bocznymi antenami strefowymi.

## Matryca zasilania, sieci, GPIO i rozszerzeń modułowych

FR22 integruje przewodowy Ethernet, wbudowane moduły bezprzewodowe, optoizolowane wejścia/wyjścia przemysłowe oraz zatrzaskowe moduły rozszerzeń w niskoprofilowej obudowie:

| Interfejs / Podsystem | Specyfikacja techniczna | Rola w integracji przemysłowej |
| :--- | :--- | :--- |
| **Ethernet & PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Transmisja danych i zasilanie jednym kablem (PoE+ zalecane przy modułach rozszerzeń) |
| **Pomocnicze zasilanie DC** | Przemysłowe wejście zaciskowe 12 … 24 VDC | Bezpośrednie podłączenie do szaf PLC 12 V / 24 V lub szyn zasilających AGV/wózków |
| **Wbudowana łączność bezprzewodowa** | Wi-Fi (802.11a/b/g/n) & Bluetooth 4.2 | Wdrożenia bez okablowania Ethernet w miejscach bez dostępu do sieci LAN |
| **Optoizolowane GPIO** | 4 × wejścia (maks. 24 VDC) · 4 × wyjścia (maks. 24 VDC / 50 mA) | Fotokomórki, pętle indukcyjne, kolumny sygnalizacyjne LED, blokady PLC |
| **Boczna szyna rozszerzeń** | Zatrzaskowy modułowy interfejs sprzętowy | Opcjonalna łączność **4G LTE + GNSS** lub porty szeregowe **RS-232 / CAN** |

*Uwaga środowiskowa:* Podstawowy wariant FR22 posiada klasę **IP20**, przeznaczoną do montażu nad sufitami podwieszanymi, na zapleczach sklepów lub w hermetycznych szafach elektrycznych NEMA/IP65.

## Ekosystem obliczeń brzegowych i oprogramowania

1. **Środowisko kontenerów Docker:** Integratorzy mogą wdrażać własne mikroserwisy w Pythonie, Node.js, C++ lub Go w izolowanych kontenerach Docker bezpośrednio na czytniku — realizując lokalne filtrowanie EPC, detekcję kierunku ruchu i zapis do ERP/WMS.
2. **Natywne protokoły IoT i przemysłowe:** Wbudowany interfejs webowy obsługuje publikację **MQTT**, webhooki **HTTP/REST**, **EPCglobal LLRP** oraz **Nordic ID NUR API** bez zewnętrznego middleware.
3. **Zarządzanie flotą:** Zgodność z chmurową platformą **Brady / Nordic ID RADEA** do zdalnej telemetrii stanu, rotacji certyfikatów i aktualizacji firmware OTA.

## Najczęściej zadawane pytania (FAQ)

### Jakiego typu kable antenowe są wymagane dla Brady FR22?

Brady FR22 wykorzystuje złącza RF **SMA żeńskie** zamiast RP-TNC. Przy podłączaniu standardowych panelowych anten UHF RFID (zwykle zakończonych gniazdami RP-TNC żeńskimi lub typu N żeńskimi) należy zastosować przewody koncentryczne z wtykiem **SMA męskim** od strony czytnika.

### Kiedy wymagane jest zasilanie IEEE 802.3at (PoE+) zamiast standardowego 802.3af PoE?

Sam czytnik FR22 osiąga pełną moc RF na standardowym **IEEE 802.3af PoE**. Jeśli jednak podłączane są energochłonne moduły rozszerzeń (np. **modem komórkowy 4G LTE**) lub zewnętrzne czujniki zasilane z czytnika, wymagane jest **IEEE 802.3at PoE+** (albo zewnętrzne zasilanie 12–24 VDC).

### Jak Brady FR22 wypada w porównaniu z Impinj R700?

Oba czytniki pracują pod kontrolą wbudowanego Linuksa z obsługą lokalnych aplikacji, MQTT/REST i LLRP. **Impinj R700** zapewnia wyższą czułość odbiornika (**-92/-93 dBm**), obsługę Impinj Gen2X, Gigabit Ethernet i klasę IP50 dla szybkich tuneli dokowych. **Brady FR22** wyróżnia się modułowością — natywnymi kontenerami **Docker**, wbudowanym **Wi-Fi/Bluetooth**, modułami **4G LTE / CAN** oraz złączami **SMA** w mniejszej obudowie.
