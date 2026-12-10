---
title: "Przemysłowy 4-portowy czytnik RFID UHF CAEN Proton (Model R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Wytrzymały 4-portowy czytnik stacjonarny RAIN UHF RFID w aluminiowej obudowie IP65 z przewodzoną mocą TX +31,5 dBm (ETSI), czułością -84 dBm, zasilaniem PoE lub 9–36 VDC, portem RS-232 oraz wbudowanym systemem Debian Linux."
translationKey: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
date: 2026-12-03T00:37:00Z
weight: 16
catalogType: "reader"
sku: "WR4320PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ szt."
commentsMode: "all"
math: true
highlights:
  - "4 monostatyczne porty antenowe RP-TNC (50 Ω) dostarczające do +31,5 dBm (1,4 W) mocy przewodzonej w paśmie ETSI"
  - "Wytrzymała obudowa z odlewanego aluminium o klasie IP65 do zapylonych magazynów, stref mycia i hal przemysłowych"
  - "Szerokozakresowe wejście przemysłowe 9–36 VDC oraz IEEE 802.3af PoE do wózków widłowych i szaf PLC"
  - "Procesor Atmel AT91SAM9G25 (ARM9 @ 400 MHz) z systemem Debian Linux, wbudowanym silnikiem skryptowym i obsługą Java"
  - "8 optoizolowanych linii GPIO (4 IN / 4 OUT) oraz port szeregowy RS-232 do bezpośredniego sterowania PLC i liniami automatyki"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Bramka przemysłowa"
  - "PoE"
  - "RS-232"
specs:
  - group: "Parametry RF"
    label: "Zakres częstotliwości (ETSI / FCC)"
    value: "865.600–867.600 (4 ch) / 902–928 (50 ch)"
    unit: "MHz"
  - group: "Parametry RF"
    label: "Przewodzona moc wyjściowa TX"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Maks. czułość odbiornika"
    value: "-84"
    unit: "dBm"
  - group: "Parametry RF"
    label: "Protokoły interfejsu radiowego"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Parametry RF"
    label: "Porty antenowe"
    value: "4 × RP-TNC żeńskie (50 Ω)"
  - group: "Obliczenia i oprogramowanie"
    label: "Procesor i pamięć"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Obliczenia i oprogramowanie"
    label: "System operacyjny i aplikacje własne"
    value: "Wbudowany Debian Linux · wbudowany silnik skryptowy · obsługa Java"
  - group: "Obliczenia i oprogramowanie"
    label: "Protokoły integracji z hostem"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Interfejs WWW"
  - group: "Zasilanie i interfejsy"
    label: "Interfejsy sieciowe i szeregowe"
    value: "Ethernet 10/100/1000Base-T · RS-232 · USB 2.0 Host"
  - group: "Zasilanie i interfejsy"
    label: "Opcje zasilania"
    value: "IEEE 802.3af PoE (maks. 12,95 W) lub 9 … 36 VDC (maks. 12 W)"
  - group: "Zasilanie i interfejsy"
    label: "GPIO z izolacją optyczną"
    value: "4 × wejścia optoizolowane · 4 × wyjścia optoizolowane (maks. 500 mA)"
  - group: "Mechanika i środowisko"
    label: "Stopień ochrony"
    value: "IP65 (pyłoszczelna i strugoodporna obudowa aluminiowa)"
  - group: "Mechanika i środowisko"
    label: "Temperatura pracy"
    value: "-20 … +55"
    unit: "°C"
  - group: "Mechanika i środowisko"
    label: "Wymiary i masa"
    value: "256 × 146 × 48 · 1,50 kg"
    unit: "mm"
documents:
  - title: "CAEN Proton (R4320P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Przegląd inżynieryjny i rola w systemie

**CAEN Proton (Model R4320P)** to flagowy wzmocniony 4-portowy czytnik stacjonarny RAIN UHF RFID w ofercie CAEN RFID, zaprojektowany do wymagających hal produkcyjnych, otwartych ramp załadunkowych, tuneli przenośnikowych oraz stanowisk na wózkach widłowych. Dzieląc sprawdzony rdzeń obliczeniowy **ARM9 @ 400 MHz** z systemem Debian Linux z modelu Quattro (R4321P), Proton zamyka elektronikę w masywnej obudowie aluminiowej **IP65**, odpornej na zapylenie, mycie i mróz do **-20 °C**.

Poza szczelnością Proton rozszerza interfejsy automatyki — podwaja liczbę optoizolowanych linii I/O do **4 wejść / 4 wyjść**, dodaje natywny port szeregowy **RS-232** dla starszych sterowników PLC oraz przyjmuje szerokie napięcie wejściowe **9–36 VDC** obok standardowego **IEEE 802.3af PoE**.

## Budżet łącza RF i kalibracja bramki

Zapewniając do **+31,5 dBm (1,4 W)** przewodzonej mocy wyjściowej w paśmie ETSI (+30,0 dBm FCC) i czułość odbiornika **-84 dBm** z filtrowaniem Gen2 Dense Reader Mode (DRM), Proton obsługuje długie linie kablowe na szerokich dokach przeładunkowych:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Konfiguracja szerokiej bramy dokowej:** Zgodnie z ETSI EN 302 208 (maks. 2 W ERP $\approx 35{,}15\text{ dBm EIRP}$), połączenie 6 m kabla LMR-240 ($L_{\text{cable}} \approx 1{,}45\text{ dB}$ przy 866 MHz) z anteną panelową kołową $8{,}5\text{ dBiC}$ (efektywny zysk liniowy $\approx 5{,}5\text{ dBi}$) pozwala ustawić $P_{\text{TX}} = +31{,}0\text{ dBm}$, uzyskując maksymalne dopuszczalne ERP po obu stronach standardowej bramy o szerokości 3,5 m.
* **Multipleksowanie 4 portów antenowych:** Wszystkie cztery gniazda RP-TNC żeńskie mogą mieć niezależne czasy aktywacji, moce RF i profile sesji Gen2 (S0–S3), eliminując odczyty sąsiednich stref.

## Matryca zasilania przemysłowego, portu szeregowego i optoizolowanego GPIO

Urządzenie zaprojektowano do bezpośredniego łączenia z czujnikami obiektowymi, kolumnami świetlnymi i sterownikami PLC bez dodatkowych modułów I/O:

| Interfejs | Specyfikacja | Rola w integracji przemysłowej |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Łącze gigabitowe i zasilanie PoE jednym przewodem |
| **Szerokozakresowe wejście DC** | 9 … 36 VDC (maks. 12 W) | Bezpośrednie zasilanie z akumulatorów 12 V / 24 V wózków lub szyn PLC |
| **GPI (4 wejścia)** | Optoizolowane wejścia cyfrowe | Podwójne fotokomórki kierunkowe, pętle indukcyjne, krańcówki doków |
| **GPO (4 wyjścia)** | Przekaźniki półprzewodnikowe (maks. 500 mA) | Kolumny świetlne Przejazd/Stop, zwrotnice pneumatyczne, syreny |
| **Port szeregowy RS-232** | Przemysłowy interfejs szeregowy | Komunikacja ASCII/Easy2Read ze starszymi PLC i wagami samochodowymi |
| **USB 2.0 Host** | Port hosta USB Type-A | Modemy Wi-Fi/komórkowe, skanery kodów lub lokalny zapis na USB |

## Obliczenia brzegowe i oprogramowanie

1. **Wbudowany Debian Linux i skrypty lokalne:** Pełny system Linux (256 MB Flash / 128 MB RAM) z silnikiem skryptowym i środowiskiem Java — umożliwia lokalne filtrowanie tagów, logikę kierunku i buforowanie HTTP/TCP w trakcie awarii sieci.
2. **Protokół CAEN Easy2Read i SDK:** Jednolite API w językach C, C#, Java i Python gwarantujące 100% zgodności kodu między modelami Quattro, Lepton4, Hex i Proton.
3. **Konfigurator WWW i LLRP:** Konfiguracja profili RF, harmonogramów anten i wyzwalaczy GPIO w przeglądarce oraz obsługa EPCglobal LLRP dla systemów WMS firm trzecich.

## Najczęściej zadawane pytania (FAQ)

### Jakie są główne różnice między CAEN Proton (R4320P) a Quattro (R4321P)?

Oba dzielą identyczne parametry RF (+31,5 dBm mocy przewodzonej, czułość -84 dBm) oraz procesor ARM9 Debian Linux, natomiast **Proton (R4320P)** podnosi klasę szczelności z IP30 do **IP65**, obniża próg temperatury pracy z -10 °C do **-20 °C**, podwaja GPIO z 2-in/2-out do **4-in/4-out**, dodaje port **RS-232** i akceptuje szeroki zakres zasilania **9–36 VDC** zamiast stałego 5 VDC.

### Czy CAEN Proton może być montowany bezpośrednio na wózku widłowym lub AGV?

Tak. Wejście **9–36 VDC** podłącza się bezpośrednio do instalacji 12 V lub 24 V pojazdu bez zewnętrznych przetwornic DC-DC, a aluminiowa obudowa **IP65** chroni przed wibracjami, pyłem i warunkami atmosferycznymi.

### Czy Proton osiąga pełne +31,5 dBm przy zasilaniu przez standardowe PoE?

Tak. Podobnie jak Quattro i Lepton4, Proton dostarcza pełne **+31,5 dBm (1,4 W)** na standardowym **IEEE 802.3af PoE** (maks. 12,95 W) bez wymogu przełącznika 802.3at PoE+.
