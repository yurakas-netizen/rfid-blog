---
title: "Stacjonarny czytnik RFID UHF Zebra FX7500 (2/4-portowy, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Kompaktowy 2- lub 4-portowy czytnik stacjonarny RAIN UHF RFID o czułości monostatycznej -82 dBm, zasilaniu PoE/PoE+, certyfikacie Plenum oraz architekturze wbudowanego systemu Linux."
translationKey: "zebra-fx7500-fixed-uhf-rfid-reader"
date: 2026-11-30T18:08:00Z
weight: 25
catalogType: "reader"
sku: "FX7500-42325A50-WR"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/Image01_1.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ szt."
commentsMode: "all"
math: true
highlights:
  - "2 lub 4 monostatyczne porty antenowe RP-TNC (50 Ω) o czułości -82 dBm i szybkości do 1 200+ tagów/s (FM0)"
  - "Przewodzona moc RF do +31,5 dBm (przez PoE+ 802.3at lub 12–48 VDC) oraz +30,0 dBm przez standardowe PoE (802.3af)"
  - "Procesor ARM TI AM3505 (600 MHz) z 256 MB DRAM / 512 MB Flash pracujący pod wbudowanym Linuksem"
  - "2 optycznie izolowane wejścia i 3 optycznie izolowane wyjścia na przemysłowej listwie zaciskowej"
  - "Kompaktowa obudowa klasy IP53 z certyfikatem Plenum Area, otworami montażowymi oraz rozstawem VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Bramka Retail"
  - "Certyfikat Plenum"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Przewodzona moc TX (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Przewodzona moc TX (PoE 802.3af)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maks. czułość odbiornika"
    value: "-82 (monostatyczna)"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maksymalna szybkość odczytu"
    value: "1 200+ (tryb FM0)"
    unit: "tagów/s"
  - group: "Parametry RF"
    label: "Protokoły interfejsu radiowego"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Parametry RF"
    label: "Porty antenowe"
    value: "2 lub 4 × RP-TNC żeńskie (50 Ω)"
  - group: "Obliczenia i oprogramowanie"
    label: "Procesor i pamięć"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Obliczenia i oprogramowanie"
    label: "System operacyjny i API"
    value: "Wbudowany Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Obliczenia i oprogramowanie"
    label: "Bezpieczeństwo sieciowe"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Zasilanie i łączność"
    label: "Interfejsy sieciowe i USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Zasilanie i łączność"
    label: "Opcje zasilania"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (zakres 12–48 VDC)"
  - group: "Zasilanie i łączność"
    label: "GPIO z izolacją optyczną"
    value: "2 × IN · 3 × OUT (listwa zaciskowa)"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony i certyfikat"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "195,6 × 149,9 × 43,2 · 0,86 kg"
    unit: "mm"
documents:
  - title: "Zebra FX7500 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fx7500-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Przegląd inżynieryjny i rola w systemie

**Zebra FX7500** to kompaktowy, niskoprofilowy czytnik stacjonarny RAIN UHF RFID zaprojektowany dla zapleczy sklepowych, przejść w handlu detalicznym, szaf medycznych oraz instalacji podsufitowych. Dzięki certyfikatowi **UL 2043 Plenum Area** można go montować bezpośrednio w przestrzeniach wentylacyjnych i nad sufitami podwieszanymi bez dodatkowych obudów ognioodpornych.

Dostępny w wariantach monostatycznych **2-portowym (`FX7500-2`)** i **4-portowym (`FX7500-4`)**, wykorzystuje tę samą architekturę obliczeniową Linux **600 MHz TI AM3505** co przemysłowy FX9600 — oferując lokalną deduplikację tagów, **Zebra IoT Connector** (MQTT/HTTP) oraz **LLRP** przy mniejszych gabarytach i niższym koszcie na punkt odczytu.

## Skalowanie mocy RF i budżet przepisowy

FX7500 ogranicza maksymalną moc przewodzoną do **+31,5 dBm** (wobec +33,0 dBm w FX9600) i dobiera górny limit w zależności od źródła zasilania:

* **PoE+ (IEEE 802.3at) lub zewnętrzne DC (12–48 VDC):** Pełny zakres wyjściowy od **+10,0 dBm do +31,5 dBm** na wszystkich portach.
* **Standardowe PoE (IEEE 802.3af):** Maksymalna przewodzona moc wyjściowa ograniczona do **+30,0 dBm** (1 W).

Przy kalibracji bramek pod ETSI EN 302 208 (maks. 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$) uwzględnij tłumienie kabla $L_{\text{cable}}$ oraz zysk anteny kołowej $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Używając krótkiego 2 m kabla LMR-195 ($L_{\text{cable}} \approx 0{,}75\text{ dB}$ przy 866 MHz) z anteną panelową kołową $8{,}5\text{ dBiC}$ ($\approx 5{,}5\text{ dBi}$ efektywnego zysku liniowego), nastawa $P_{\text{TX}} = +30{,}0\text{ dBm}$ osiąga maksymalne dopuszczalne ERP na zwykłym **PoE 802.3af** bez modernizacji przełączników do PoE+.

## Matryca zasilania, sieci i optoizolowanego GPIO

Wszystkie złącza wyprowadzono na jednej krawędzi, co ułatwia montaż naścienny, VESA ($75 \times 75\text{ mm}$) lub nad sufitem:

| Interfejs | Typ złącza | Specyfikacja elektryczna / protokół | Rola integracyjna |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Dane hosta (LLRP / MQTT / REST) i zasilanie PoE |
| **Pomocnicze zasilanie DC** | Listwa / Gniazdo | +24 VDC nominalnie (12 … 48 VDC) | Zasilacz zewnętrzny przy braku przełącznika PoE |
| **GPI (2 wejścia)** | Listwa zaciskowa | Wejścia optoizolowane | Czujniki ruchu w przejściu, fotokomórki |
| **GPO (3 wyjścia)** | Listwa zaciskowa | Wyjścia optoizolowane | Sygnalizacja LED EAS/drzwi, sygnalizatory akustyczne |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Certyfikowane adaptery Wi-Fi/Bluetooth lub serwis |

*Uwaga konstrukcyjna:* W przeciwieństwie do FX9600 model FX7500 rezygnuje ze złącza szeregowego DB9 RS-232 i redukuje GPIO do 2 wejść / 3 wyjść w celu zachowania kompaktowej obudowy $195{,}6 \times 149{,}9\text{ mm}$.

## Oprogramowanie Edge i zarządzanie flotą

1. **Zebra IoT Connector:** Wbudowany agent formatujący przefiltrowane odczyty w komunikaty JSON i przesyłający je bezpośrednio przez **MQTT** lub **HTTP/HTTPS POST** do chmury albo lokalnych brokerów.
2. **LLRP i Zebra RFID3 SDK:** Standardowa obsługa EPCglobal LLRP wraz z bibliotekami C, .NET oraz Java dla dedykowanych aplikacji.
3. **123RFID Desktop:** Narzędzie Windows do uruchomienia, profilowania mocy portów antenowych, testów szybkości odczytu i aktualizacji firmware.

## Najczęściej zadawane pytania (FAQ)

### Kiedy wybrać Zebra FX7500 zamiast FX9600?

Wybierz **FX7500** do sklepów detalicznych, biur, magazynków medycznych i bramek sufitowych, gdzie liczy się mały rozmiar, niższy koszt, certyfikat **UL 2043 Plenum** oraz praca na zwykłym **PoE 802.3af** (+30,0 dBm). Model **FX9600** wybierz na ciężkie doki magazynowe wymagające 8 portów antenowych, wyższej czułości (-86 dBm vs -82 dBm), mocy +33,0 dBm lub portu RS-232 do PLC.

### Czy FX7500 działa z pełną wydajnością na zwykłym przełączniku PoE 802.3af?

Na **802.3af PoE** FX7500 osiąga **+30,0 dBm** (1 W) — wartość w zupełności wystarczającą do osiągnięcia ustawowego limitu 2 W ERP w Europie przy antenach 8,5 dBiC i krótkich przewodach. Uzyskanie **+31,5 dBm** wymaga **802.3at PoE+** lub zasilacza DC.

### Czy FX7500 ma wbudowane Wi-Fi lub port RS-232?

Nie. Fabrycznie łączność sieciowa realizowana jest przez Ethernet 10/100BaseT bez złącza DB9. Komunikację bezprzewodową (Wi-Fi i Bluetooth) można dodać poprzez obsługiwane adaptery USB podpinane do portu USB Type-A Host.
