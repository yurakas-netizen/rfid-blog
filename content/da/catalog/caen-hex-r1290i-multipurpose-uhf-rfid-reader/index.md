---
title: "CAEN Hex alsidig UHF RFID-læser (model R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Alsidig skrivebords- og vægmonteret RAIN UHF RFID-læser med integreret cirkulært polariseret antenne, ekstern RP-TNC-port, OLED-display, PoE/USB-forbindelse og optoisolerede GPIO."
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
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "Integreret cirkulært polariseret antenne parret med 1 ekstern RP-TNC-port for at udvide dækningen"
  - "Programmerbar RF-effekt fra 8 dBm til 25 dBm ERP (ETSI) / 8.5 dBm til 25.5 dBm ERP (FCC) i 1 dB-trin"
  - "Dobbelt værtstilslutning: 10/100Base-T Ethernet med IEEE 802.3af PoE og USB 2.0 Hi-Speed"
  - "Indbygget monokromt OLED-statusdisplay, tastatur, nærhedssensor, flerfarvede LED'er og summer"
  - "4 optoisolerede GPIO-linjer (2 IN / 2 OUT) til eksterne triggersensorer og indikatorrelæer"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Integreret læser"
  - "PoE"
  - "Skrivebords- og vægmontering"
specs:
  - group: "RF-egenskaber"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kanaler) / 902–928 (50 kanaler)"
    unit: "MHz"
  - group: "RF-egenskaber"
    label: "Udstrålet RF-udgangseffekt"
    value: "8 … 25 (ETSI) / 8.5 … 25.5 (FCC)"
    unit: "dBm ERP"
  - group: "RF-egenskaber"
    label: "Antenner"
    value: "Integreret cirkulær polarisation + 1 × ekstern RP-TNC Female"
  - group: "RF-egenskaber"
    label: "Luftgrænsefladeprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Beregning og brugergrænseflade"
    label: "Værtsintegrationsprotokoller"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · tastaturemulering"
  - group: "Beregning og brugergrænseflade"
    label: "Lokal operatørfeedback"
    value: "OLED-display · tastatur · nærhedssensor · 4 status-LED'er · summer"
  - group: "Strøm og grænseflader"
    label: "Netværks- og USB-grænseflader"
    value: "Ethernet (RJ45) med IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Strøm og grænseflader"
    label: "Strømforsyningsmuligheder"
    value: "IEEE 802.3af PoE eller 5 VDC via USB / ekstern strømforsyning"
  - group: "Strøm og grænseflader"
    label: "Optoisolerede GPIO"
    value: "2 × optoisolerede indgange · 2 × optoisolerede udgange"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Kapslingsklasse"
    value: "IP30"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Driftstemperatur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysiske og miljømæssige egenskaber"
    label: "Mål og vægt"
    value: "220 × 170 × 25 · 475"
    unit: "g"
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
## Teknisk oversigt og systemrolle

**CAEN Hex (model R1290I)** er en slank, alsidig RAIN UHF RFID-læser, der er designet til læsepunkter med kort til mellemstor rækkevidde, herunder selvbetjeningskasser, forsyningsskabe på hospitaler, dokumentsporingsstationer og smalle døråbninger. I et 25 mm fladt kabinet huser den en **integreret cirkulært polariseret antenne** sammen med en **ekstern RP-TNC-port**, hvilket gør det muligt at dække både en primær skrivebordsoverflade og en sekundær tilstødende zone fra et enkelt PoE-fald.

I modsætning til nøgne industrielle sorte kasser integrerer Hex en frontpanel-**OLED-skærm, tastatur, nærhedssensor og fire farvekodede LED'er**, hvilket giver operatører øjeblikkelig visuel og hørbar bekræftelse af tag-læsninger uden at kræve en tilsluttet skærm.

## RF-zonedækning og effektkalibrering

Programmerbar i **1 dB-trin** fra **8 dBm til 25 dBm ERP** (ETSI) eller **8.5 dBm til 25.5 dBm ERP** (FCC), forhindrer Hex utilsigtede krydslæsninger i tætte detailbaglokaler og pakkeborde med flere stationer:

* **Intern cirkulær antenne:** Optimeret til nær-felt- og skrivebords-/væglæsezoner op til ~1.5–2 m afhængigt af tag-størrelse og effektdæmpning.
* **Ekstern antenneport (RP-TNC):** Forbinder en ekstra lineær eller cirkulær panelantenne til at overvåge en modsat dørkarm eller hyldeetage uden at tilføje en anden netværkslæser.

## Strøm-, netværks- og operatørgrænsefladematrix

| Grænseflade / Funktion | Specifikation | Implementeringsrolle |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Enkeltkabel data og strøm til faste væg-/skabmonteringer |
| **USB 2.0 Hi-Speed** | USB Device (5 VDC bus-drevet) | Plug-and-play skrivebordsarbejdsstation eller POS-terminalforbindelse |
| **Optoisolerede GPIO** | 2 × digitale indgange · 2 × digitale udgange | Lysbarriere-triggere, trykknapper, eksterne tårnlys |
| **OLED og tastatur** | Monokrom OLED + taktile knapper | Lokal IP-/statusdiagnostik og selvstændig batch-feedback |
| **Nærhedssensor** | Indbygget optisk tilstedeværelsesdetektor | Vækker RF-feltet kun, når en genstand eller hånd nærmer sig puden |

## Software og værtintegration

1. **CAEN Easy2Read-protokol og SDK'er:** Fuld kompatibilitet med CAENs forenede API på tværs af C, C#, Java og Python for sømløs integration sammen med Quattro- og Proton-læsere.
2. **HID-tastaturemulering:** Understøtter direkte EPC/ASCII-tastaturindsprøjtning over USB til ældre ERP/POS-skærme uden brugerdefineret middleware.
3. **Web-konfigurator:** Indbygget HTTP-administrationsgrænseflade til konfiguration af TX-effektniveauer, antennemultipleksering og GPIO-triggerregler.

## Ofte stillede spørgsmål (FAQ)

### Kan CAEN Hex (R1290I) udelukkende køre på USB-strøm uden PoE?
Ja. Når den bruges som en skrivebordskodnings- eller POS-station, kører Hex direkte på **5 VDC USB**-strøm, mens den kommunikerer over USB 2.0. Til vægmonterede eller eksterne faste punkter skifter den sømløst til **IEEE 802.3af PoE** over Ethernet.

### Hvordan hjælper nærhedssensoren i skrivebords- og kiosk-implementeringer?
I skrivebordsopsætninger med kontinuerlig læsning kan konstant RF-emission utilsigtet læse nærliggende mærkede genstande eller forårsage varmeophobning. Den indbyggede **nærhedssensor** holder RF-trinnet inaktivt, indtil en genstand eller hånd kommer ind i læsezonen, hvilket udløser øjeblikkelig inventaroptagelse.

### Kan jeg tilslutte en ekstern lang-rækkevidde antenne til Hex?
Hex inkluderer én ekstern **RP-TNC**-stik sammen med sin interne antenne. Men fordi dens maksimale effekt er begrænset til **25 dBm ERP** (mellemstor rækkevidde), bør fuldbredde lagerdock-portaler (+31.5 dBm ledet effekt) i stedet bruge **CAEN Quattro (R4321P)** eller **Proton (R4320P)**.
