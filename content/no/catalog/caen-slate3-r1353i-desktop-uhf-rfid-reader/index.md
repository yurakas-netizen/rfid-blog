---
title: "CAEN Slate3 UHF RFID-bordleser (modell R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Slank USB-C-drevet RAIN UHF RFID-bordleser med integrert sirkulærpolarisert antenne, Impinj E310 RF-kjerne (Lepton3), innebygd HID-tastaturemulering, fysisk/ekstern triggerinngang og opptil 1 m leserekkevidde."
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
priceUnit: "/ stk."
commentsMode: "all"
math: true
highlights:
  - "Bygget rundt CAENs UHF-modul Lepton3 (Impinj E310-leserkrets) med integrert sirkulærpolarisert antenne"
  - "Justerbar RF-uteffekt fra -5 til +20 dBm (ETSI ERP) / -3 til +22 dBm (FCC EIRP) for kontrollerte soner opptil 1 m"
  - "Énkabel USB 2.0 Type-C bussmatet strøm og kommunikasjon (5 VDC, ingen ekstern strømforsyning nødvendig)"
  - "Doble driftsprofiler: driverløs USB HID-tastaturemulering og CAEN Easy2Read seriell/API-protokoll"
  - "Innebygd fysisk triggerknapp, 3,5 mm ekstern triggerinngang, totonet lydgiver, status-LED og haptisk vibrasjon"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Bordleser"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "RF-egenskaper"
    label: "Frekvensbånd (ETSI / FCC)"
    value: "865.600–867.600 (4 kan) / 902–928 (50 kan)"
    unit: "MHz"
  - group: "RF-egenskaper"
    label: "Utstrålt RF-uteffekt"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "RF-egenskaper"
    label: "RF-kjernearkitektur"
    value: "CAEN Lepton3-modul (Impinj E310 RAIN RFID IC)"
  - group: "RF-egenskaper"
    label: "Nominell leserekkevidde"
    value: "opptil 1,0 (avhengig av tagg og effekt)"
    unit: "m"
  - group: "RF-egenskaper"
    label: "Integrert antenne"
    value: "Sirkulærpolarisert intern patchantenne"
  - group: "RF-egenskaper"
    label: "Luftgrensesnittsprotokoller"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Beregning og programvare"
    label: "Driftsprofiler"
    value: "USB HID-tastaturemulering · CAEN Easy2Read (USB Virtual COM)"
  - group: "Beregning og programvare"
    label: "Konfigurasjon og SDK-er"
    value: "R1353I Configuration Tool · Easy Controller · C / C# / Java / Python SDK"
  - group: "Strøm og grensesnitt"
    label: "Verts- og strømgrensesnitt"
    value: "USB 2.0 Type-C-enhet (5 VDC bussdrevet, 3,5 W maks)"
  - group: "Strøm og grensesnitt"
    label: "Trigger og operatørtilbakemelding"
    value: "Innebygd trykknapp · 3,5 mm ekstern triggerkontakt · LED · Lydgiver · Vibrasjon"
  - group: "Fysisk og miljø"
    label: "Kapslingsgrad"
    value: "IP30 (lavprofil skrivebordsplate i ABS/polykarbonat)"
  - group: "Fysisk og miljø"
    label: "Driftstemperatur"
    value: "-10 … +55"
    unit: "°C"
  - group: "Fysisk og miljø"
    label: "Dimensjoner og vekt"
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
## Teknisk oversikt og systemrolle

**CAEN Slate3 (modell R1353I)** er en ultraslank (**17 mm** høy) bordbasert RAIN UHF RFID-leser utviklet for kassedisker i detaljhandel, stasjoner for taggkoding, utlånsdisker på bibliotek og inn-/utsjekk i helsevesenet. Bygget rundt CAENs UHF-modul **Lepton3** (**Impinj E310**-leserkrets) og en integrert sirkulærpolarisert antenne gir den rask lesing av enkeltartikler og små partier opptil **1,0 m** over én **USB 2.0 Type-C**-kabel uten ekstern strømadapter.

Fordi uskjermede UHF-bordlesere ofte plages av feillesing fra nærliggende klesstativer eller nabopakkebord, kombinerer Slate3 bred effektdemping (ned til **-5 dBm ERP**) med en **innebygd taktil triggerknapp** og en **3,5 mm ekstern triggerkontakt** for fotpedaler eller optiske sensorer—slik at RF-sending kun skjer når en vare bevisst legges på platen.

## RF-soneforming og effektdemping

I motsetning til faste portallesere som justeres for maksimal rekkevidde i fjernfeltet, er Slate3 kalibrert for kontrollerte nærfelts- og kortdistansesoner på skrivebord:

* **Bredt dynamisk dempingsområde:** Utstrålt effekt er programmerbar i 1 dB trinn fra **-5 dBm til +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) eller **-3 dBm til +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), slik at integratører kan krympe lesesonen til noen få centimeter for koding av enkeltbrikker eller utvide den til ~1,0 m for skanning av handlekurver.
* **Sirkulær polarisering:** Den interne patchantennen fjerner døde orienteringsvinklar når merkede plagg, dokumenter eller esker legges flatt eller stående på leserflaten.

## Matrise for maskinvaregrensesnitt, triggere og tilbakemelding

All vertskommunikasjon, strømlevering og eksterne triggersignaler er ryddig samlet på det slanke skrivebordschassiset:

| Grensesnitt / Funksjon | Elektrisk / Protokollspesifikasjon | Integrasjonsrolle ved disk og arbeidsstasjon |
| :--- | :--- | :--- |
| **USB Type-C-port** | USB 2.0-enhet · 5 VDC bussdrevet (3,5 W maks) | Énkabelstrøm og data (HID-tastatur eller Virtual COM) |
| **Innebygd trigger** | Taktil trykknapp på oversiden | Manuell trykk-for-å-lese/kode-kontroll ved kassedisker |
| **Ekstern triggerkontakt** | 3,5 mm TRS aux-inngang | Kobler til industrielle fotpedaler eller optiske nærværssensorer |
| **Multimodal tilbakemelding** | Status-LED + Totonet lydgiver + Vibrasjonsmotor | Tydelige lyd-, lys- og vibrasjonsvarsler i støyende omgivelser |

## Driftsprofiler og programvareintegrasjon

1. **Driverløs USB HID-tastaturemulering:** Rett ut av esken kan Slate3 fungere som et standard USB-tastatur på Windows, Linux, macOS og Android—og skrive formaterte EPC-, TID- eller User-minnestrenger rett inn i aktive ERP-, WMS- eller nettleserfelt med konfigurerbare prefikser/suffikser og tidsfilter mot duplikater.
2. **CAEN Easy2Read-protokoll og SDK-er:** Ved å bytte til Virtual COM-profilen får du tilgang til CAENs komplette binære **Easy2Read**-API (med biblioteker for C, C#, Java og Python), som åpner for rask taggklargjøring, EPC-skriving, passordlåsing og RSSI-filtrering.
3. **R1353I Configuration Tool & Easy Controller:** Windows-verktøy for å teste lese-/skriveoperasjoner, finjustere RF-demping, sette opp triggeroppførsel og oppdatere fastvare over USB-C.

## Ofte stilte spørsmål (FAQ)

### Hvordan skiller CAEN Slate3 (R1353I) seg fra CAEN Hex (R1290I)?

**Slate3 (R1353I)** er en ren **USB-C-skrivebordsplate** med Impinj E310 RF-kjerne, driverløs HID-tastaturemulering, fysiske/fotpedal-triggerinnganger og haptisk vibrasjon. **Hex (R1290I)** er en allsidig vegg-/diskleser som legger til **Ethernet med PoE**, en **ekstern RP-TNC-antenneport**, **4 optoisolerte GPIO-linjer** og en **OLED-skjerm**.

### Kan Slate3 skrive og låse EPC-data, eller er den kun lesbar?

Selv om standardprofilen **USB HID** kun leser for tastaturinndata, gir bytte til seriell **Easy2Read**-modus full funksjonalitet for lesing, skriving, passordlåsing og kill-kommandoer på EPC-, TID- og User-minnebanker.

### Hvordan kan jeg hindre Slate3 i å lese nærliggende merkede varer på tilstøtende hyller?

Du kan kombinere to innebygde kontroller: senk den utstrålte RF-effekten mot **-5 dBm ERP** via konfigurasjonsverktøyet for å begrense lesesonen til selve platen, og still leseren til å sende RF kun når den **innebygde triggerknappen** eller en **ekstern 3,5 mm fotpedal** trykkes inn.
