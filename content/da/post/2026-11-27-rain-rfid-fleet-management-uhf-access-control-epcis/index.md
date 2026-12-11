---
title: "Integration af RAIN RFID (UHF) i systemer til styring af virksomhedsvognparker: arkitektur, RF-nuancer og Track & Trace-kerne"
slug: rain-rfid-fleet-management-uhf-access-control-epcis
description: "Ingeniørvejledning til automatisering af kontrolposter for vognparker på 5.000–10.000 køretøjer: transpondervalg til metal og atermisk glas, beregning af portal-linkbudget, Dense Reader Mode, LLRP/MQTT-edge-behandling og synkronisering af passagebegivenheder med ERP/TMS via GS1 EPCIS 2.0."
date: 2026-11-27T14:00:00.000Z
image: Image01_9.webp
tags:
  - RAIN RFID
  - Flådestyring
  - UHF-læsere
  - GS1 EPCIS 2.0
  - Køretøjsadgangskontrol
  - Industriel software
translationKey: rain-rfid-fleet-management-uhf-access-control-epcis
---
## Problemstilling: hvorfor stregkoder og basal RFID ikke skalerer

I vognparker med 5.000–10.000 køretøjer er flaskehalsen ikke bogføringssystemet, men identifikationens fysik. Stregkoder kræver fri sigtelinje og stop; HF (13.56 MHz) giver rækkevidde på få decimeter. Ved spidsbelastning på kontrolposten bliver det til kø og manuelt operatørarbejde.

| Teknologi | Distance | Læsebetingelse | Passage uden stop | Degradation i snavs/is |
| ---|---|---|---|---|
| Stregkode / QR | 0.1–1 m | Fri sigtelinje + sigtning | Nej | Kritisk |
| HF RFID 13.56 MHz | 0.05–0.3 m | Tæt præsentation | Nej | Lav |
| RAIN UHF 865–928 MHz | 6–15 m (portal) | Ingen fri sigtelinje påkrævet | Ja, op til 40–60 km/t | Moderat (linkbudget-margin) |

Tenderkrav på niveau med **DENMARK · 00703512-2026 (DNK)** fastlåser tre kriterier, der ikke kan opfyldes med kompromiser: kontaktløs passage uden stop, læsefuldstændighed ≥99.5% og sporbarhed af hver passagebegivenhed. Det flytter opgaven fra "vælg et tag" til beregning af radiokanalen, portal-topologi og en begivenhedsdrevet datamodel.

## RF-fysik på køretøjer: metal, atermisk glas, vejr

**Afskærmning og resonans-detuning.** Karrosseriet virker som en reflekterende skærm: en dipol, der klæbes direkte på metal, mister tilpasningen og forskydes fra resonans. Metalliseret atermisk (IR-reflekterende) forrude introducerer dæmpning i størrelsesordenen **20–30 dB** og opfører sig som et delvist Faraday-bur. Monteringspraksis: enten et dedikeret windshield-tag med dielektrisk spacer i et område uden metallisering (typisk den øvre stribe ved spejlbeslaget), eller en on-metal-transponder på en plastikdel af eksteriøret. Belægningstypen verificeres pr. model under RF Site Survey — ikke ud fra OEM-dokumentationen.

**Polarisation.** Køretøjer nærmer sig med vilkårlig giring og krængning. For en lineær antenne er mismatch-tabet:

$$L_{\text{pol}} = -20\log_{10}|\cos\theta|$$

Ved $\theta = 80°$ er det ~15 dB, dvs. et multiplum-fald i tag-eksitationsrækkevidden. Cirkulær polarisation (8–9 dBiC) fjerner vinkelafhængigheden mod et fast tab på ~3 dB i forhold til ideel lineær tilpasning — altid en fordelagtig afvejning ved en portal.

**Vejr og ledende elementer.** En vandfilm, sjap og snavs på glasset øger absorptionen; regn-/fugtsensorer og opvarmede forruder tilføjer lokale ledende områder. Kompensationen kommer fra linkbudget-margin og flytning af tagget væk fra direkte fugtkontakt — ikke fra at "skrue effekten op til maksimum" (hvilket støder mod det regulatoriske loft).

**Hukommelsesbanker og latenstid i luftgrænsefladen.** Beslutningen om at åbne bommen skal træffes uden opslag i den centrale database:

| Bank | Størrelse (typisk) | Indhold | Rolle |
| ---|---|---|---|
| EPC | 96–128 bit | Køretøjs-ID (GIAI-96 / internt flåde-ID) | Masseinventarisering; den eneste bank, der læses i passagecyklussen |
| TID | 48–96 bit | Fabriksunikt IC-nummer | Anti-kloning (EPC↔TID-krydstjek) |
| User Memory | 512 bit og derover | Adgangsflag, zone, servicedato | Lokal gateway-beslutning, når WAN er nede |

Læsning af User Memory tilføjer ekstra kommandoer i luftgrænsefladen, så kun EPC læses under passagecyklussen; adgangsstatus caches på forhånd af gatewayen (skiftets whitelist).

**Dense Reader Mode.** Ved en flerbanet kontrolpost arbejder læsere i tæt nærhed. DRM (Miller M=4/M=8, Session S2/S3, Target A/B) fordeler dem over kanaler og undertrykker gentagen "blokering" af radiokanalen fra statiske tags i nabospor. Bivirkning: DRM-tilstande giver bedre modtagerfølsomhed (den typiske −93 dBm-værdi måles netop i DRM M8), men reducerer den maksimale inventariseringshastighed i forhold til mode 0.

## Hardware-arkitektur ved kontrolposten: læsere, antenner, feederkabler

Portalens linkbudget kalibreres mod det regulatoriske loft, ikke mod læserens datablad-maksimum:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

ETSI EN 302 208-grænse (nedre bånd): 2 W ERP ≈ **35.15 dBm EIRP**. Eksempel for en typisk portal: 6 m LMR-400-feeder ($L_{\text{cable}} \approx 0.85$ dB ved 866 MHz), konnektorer $\approx 0.2$ dB, 8.5 dBiC-panel ($\approx 5.5$ dBi effektiv lineær forstærkning):

$$P_{\text{TX}} \le 35.15 - 5.5 + 0.85 + 0.2 = 30.7\text{ dBm} \Rightarrow \text{indstilling } +30.5\text{ dBm}$$

Et trin på 0.25 dB på moderne læsere gør det muligt at ramme grænsen uden at runde ned med et helt decibel.

| Delsystem | Specifikation | Rolle ved kontrolposten |
| --- | --- | --- |
| Læser | 4 × RP-TNC, −93 dBm (typ.), op til 1.100 tags/s, PoE+ | Spor-inventarisering; PoE+ påkrævet for fuld effekt |
| Antenner | Cirkulær polarisation 8–9 dBiC, side + overhead | Overlap af Fresnel-zoner, uafhængighed af indkørsvinkel |
| Feederkabler | LMR-400 / low-loss, vejrtætning af konnektorer | Minimering af $L_{\text{cable}}$; VSWR-kontrol før PA aktiveres |
| Triggere | Induktionssløjfe + A→B-fotoceller | RF aktiveres kun ved køretøj til stede, In/Out-vektor |
| GPIO | Optoisolerede IN/OUT | Styring af bom, trafiklys, sammenlåsninger |
| Beskyttelse | IP65/IP67 eller IP50/IP52 i NEMA/IP65-skab | 24/7-drift på åben plads |

**Læsevindue.** Tiden i zonen bestemmes af geometri, ikke af effekt:

$$t_{\text{read}} = \frac{L_{\text{zone}}}{v}$$

| Passagehastighed | 3 m zone | 6 m zone |
| ---|---|---|
| 20 km/t (5.56 m/s) | 0.54 s | 1.08 s |
| 40 km/t (11.11 m/s) | 0.27 s | 0.54 s |
| 60 km/t (16.67 m/s) | 0.18 s | 0.36 s |

Ved 0.3–0.5 s og snesevis af inventariseringsforsøg pr. sekund er marginen i antal forsøg tilstrækkelig; den begrænsende faktor er ikke læserhastighed, men korrekt zonegeometri og fravær af fantom-tags fra nabosporet.

## Softwarekerne: fra LLRP-stream til EPCIS 2.0 og ERP

Arkitekturen afviser at streame rå EPC-data til serveren — filtrering sker på netværkskanten:

1. **Læserniveau (LLRP 1.1 / ROSpec):** port- og effektbegrænsninger, Session S2/S3, RSSI-tærskel-frasortering, deduplikering af gentagelser. Bomstyring sker lokalt via GPIO uden at vente på ERP-svar.
2. **Gateway-niveau (Edge):** fase- og RSSI-analyse til bestemmelse af In/Out-vektoren, korrelation med sløjfe-/focelle-triggere, binding til køretøjets GPS-spor, frasortering af tags uden for den kontrollerede zone.
3. **EPCIS 2.0-middleware:** omdannelse af en valideret passage til en `ObjectEvent` (eller `TransactionEvent` ved binding til en forespørgsel/slot) med felterne `bizLocation` (kontrolpost), `readPoint` (spor), `disposition`, retning og NTP/PTP-tidsstempler.
4. **Enterprise API:** tovejs-synkronisering via REST/GraphQL eller MQTT med ERP (SAP, 1C), TMS og slotbooking-systemet; ankomststatus opdateres uden operatørinddragelse.

Nøgleprincip: **åbningsbeslutningen ligger på kanten, bogføringen ligger i centrum.** Et WAN-brud må ikke stoppe trafikken.

## Fejltolerance, offline-tilstand og skalerbarhed

* **Store-and-forward:** passagebegivenheder persisteres i ikke-flygtig hukommelse i gatewayen/læseren og uploades i kronologisk rækkefølge, når forbindelsen er genoprettet, med **MQTT QoS 1**-leveringsbekræftelse.
* **Idempotens:** nøglen `EPC + readPoint + timestamp` forhindrer duplikerede ERP-poster ved gentransmission efter reconnect — et obligatorisk krav under QoS 1.
* **Lokal adgang:** en cachet skift-whitelist og User Memory-flag gør det muligt at åbne bommen offline; begivenheden registreres og eftersendes senere.
* **Skalering:** tilføjelse af en kontrolpost eller et spor betyder konfiguration af en ny læser-/gateway-instans i middlewaren, uden kerneændringer og uden genopbygning af integrationskontrakter.

| Accept-KPI | Værdi | Verifikationsmetode |
| ---|---|---|
| Læsefuldstændighed | ≥ 99.5% | N passager med referencekøretøj pr. spor, op til 40 km/t |
| Reaktion til bomkommando | < 300 ms | Målt fra første gyldige EPC til GPO-aktivering |
| Fejllæsninger fra nabospor | 0 | Passage i nabosporet, mens det testede spor er aktivt |
| Offline-bufferintegritet | 0 tabte, 0 duplikerede | WAN-brud over N begivenheder, afstemning med ERP efter flush |

## Ofte stillede spørgsmål (FAQ)

### Kan et standard UHF-tag sættes på enhver forrude?

Nej. På glas med atermisk (metalliseret) belægning når dæmpningen 20–30 dB, og en standardetiket kan ikke læses ved portalens arbejdsdistance. Brug enten et dedikeret windshield-tag med spacer i et område uden metallisering, eller en on-metal-transponder på en plastikdel af karrosseriet. Belægningstype og det fungerende monteringspunkt registreres i RF Site Survey-protokollen for hver køretøjsmodel.

### Er PoE+ påkrævet til en portallæser, hvis PoE synes tilstrækkelig?

Det afhænger af model og region. På nogle platforme begrænser 802.3af den ledede effekt (f.eks. til +30 dBm eller lavere), mens fuld effekt (+33 dBm for FCC / ETSI's øvre bånd) kun er tilgængelig på 802.3at med LLDP-forhandling. Ved forsyning af eksterne sensorer via GPIO og USB-perifere anbefales PoE+ uanset den krævede RF-effekt — ellers bliver belastningsbudgettet for snævert.

### Hvordan skelner systemet mellem indkørsel og udkørsel og undgår forveksling af nabospor?

Vektoren bestemmes ikke af selve læsningen, men af en kombination af kilder: A→B-fotocellernes (eller induktionssløjfens) triggersekvens, RSSI- og signal-fase-dynamik samt binding til et specifikt `readPoint`. Tags uden for den kontrollerede zone frasorteres af ROSpec-filtre og RSSI-tærsklen på læseren, mens DRM-konfigurationen Session S2/S3 undertrykker gentagne svar fra statiske tags i nabospor.
