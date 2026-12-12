---
title: RFID-adgangs- og automatiseret flådestyringsarkitektur (Fleet & Key Management) i forsvars- og myndighedsstrukturer
slug: rfid-fleet-key-management-defense-access-architecture
description: "Ingeniørvejledning til automatisering af myndighedsvognparker på 2.500–10.000+ køretøjer: adskillelse af HF/NFC (MIFARE DESFire EV3) til køretøjsadgang og UHF RAIN (ISO/IEC 18000-63) til nøgleregnskab og kontrolposter, smarte nøgleskabe, linkbudget med hensyntagen til ±0.5 dB nøjagtighed, offline-buffering og begrænsninger ved kommercielle læsere i forsvarsprojekter."
date: 2026-12-12T09:00:00.000Z
image: Image01_11.webp
tags:
  - RFID-flådestyring
  - Smarte nøgleskabe Smart Cabinet
  - RAIN RFID-kontrolpost
  - Køretøjsadgangskontrol
  - ISO/IEC 18000-63
  - MIFARE DESFire EV3
  - Automatisering af bilpulje
translationKey: rfid-fleet-key-management-defense-access-architecture
---
## Problemstilling for myndighedsvognparker: skalering fra 2.500 til 10.000+ køretøjer og farvel til papirjournaler

Ved en vognpark på 2.500–10.000+ enheder holder papirjournalen for nøgleudlevering og den manuelle kontrolpost op med at fungere som regnskabssystem: den giver hverken revisionssporbarhed, kontrol over den faktiske brugstid for køretøjet eller beskyttelse mod kloning af credentials. Tenderkrav på niveau med **DENMARK · 00703512-2026 (DNK)** oversættes til en SRS via målbare størrelser, ikke via en funktionsliste.

| Problem i papirprocessen | Ingeniørmæssig erstatningsmetrik |
| --- | --- |
| Ingen binding af "hvem tog nøglen / hvornår returneret" | Udleverings-/returneringsbegivenhed med credentialID, slot, NTP-tidsstempel |
| Intet faktisk kilometertal eller motortimer | CAN/OBD + telematik, korreleret med udleveringsbegivenheden |
| Kø ved kontrolposten i spidsbelastning | Passage uden stop, læsevindue ≥ 0.3 s ved 40 km/t |
| Kloning af adgangskort/nøgle | Kryptografisk autentificering i stedet for UID/EPC |
| Tab af journalen ved forbindelsesbrud | Store-and-forward, 0 tabte og 0 dublerede efter flush |

To begrænsninger skal fastskrives i SRS, før hardware vælges:

* **Klima og beskyttelse.** Kravet "−40…+85 °C, IP67/IP68" gælder onboard-udstyr og udendørs punkter. Kommercielle faste læsere har IP50 (R700), IP52 (Speedway R420/R220), IP53 (URF520 Solea) og et driftsområde på −20…+55 °C ved 31.5 dBm eller −20…+50 °C ved 33 dBm. Kravet opfyldes af et tæt NEMA/IP65+-skab med varme/termisk stabilisering eller af automotive-grade enheder — ikke ved at "vælge en model fra kataloget".
* **Tilladelse til anvendelse.** Datasheets for kommercielle læsere (Impinj R700, Speedway) udelukker eksplicit hazardous uses, herunder military applications, og kræver indemnification fra kunden. I et forsvarsprojekt betyder det enten en skriftlig aftale/autorisation til anvendelse fra producenten eller hardware med den rette kvalifikation. At ignorere dette punkt er en juridisk projektrisiko, ikke en teknisk detalje.

## Valg af identifikationsteknologi: HF/NFC til køretøjsadgang, UHF RAIN til regnskab og kontrolposter

Rolleadskillelse er den grundlæggende arkitektoniske beslutning. UHF giver distance og masselæsning; HF giver kryptografisk bevis på kort afstand.

| Parameter | HF/NFC (ISO/IEC 14443, DESFire EV3) | UHF RAIN (ISO/IEC 18000-63) |
| --- | --- | --- |
| Distance | Centimeter (nær præsentation) | Meter (portal), 6–15 m ved en kontrolpost |
| Kryptografi | AES-128, gensidig autentificering, SUN/transaction MAC | Gen2v2 Authenticate + kryptosuite (AES-128) på dedikerede IC'er |
| Masselæsning | Ét credential pr. session | Hundredvis af tags/s (op til 1100 på R700, ≥900 på URF520, 1000 på HH83/HH85) |
| Rolle | Køretøjsadgang, nøgleudlevering, personlig identifikation | Nøgleregnskab i skabet, kontrolpostkontrol, aktivinventering |
| Sårbarhed ved forkert anvendelse | UID-only-kort kan klones | Statisk EPC kan klones; stor radius = relay-risiko |

Praktiske konsekvenser:

* **Afvis UID/EPC som grundlag for adgang.** Et åbent UID (HF) og et statisk EPC (UHF) kopieres i én session. Grundlaget for adgang er gensidig autentificering (DESFire EV3) eller Gen2v2 Authenticate med diversificerede nøgler; TID bruges som yderligere anti-klon-faktor.
* **Nøgler og fobs.** En metalnøgle forstemmer dipolen: brug on-metal-formfaktorer eller en HF-fob, hvor metal påvirker mindre. Mobil udlevering/audit sker med dual-frequency-terminaler (HH83/HH85: NFC/HF + UHF, IP65, 1.6 m fald, hot-swap 6700/10050 mAh).
* **Onboard-adgang.** Militærpersonellets NFC-smartcard plus en onboard-terminal (CAN/OBD + BLE/NFC) registrerer adgangsbegivenheden og kilometertallet; UHF-tagget på køretøjet bruges til kontrolposter og regnskab, ikke til oplåsning.

## Fysiske begrænsninger i RF-miljøet: metal, atermisk glas, gensidig interferens

**Metal og forstemning.** Karrosseriet, et metalnøgleskab og pansrede skabe virker som en skærm og ændrer tag-antennens impedans. Løsninger: on-metal-transpondere, en dielektrisk spacer, en ferritbagplade, per-slot-antenner i skabet. Verifikation udføres på det faktiske materiale, ikke ud fra taggets datablad.

**Atermisk glas.** Metalliseret IR-belægning og varme introducerer dæmpning i størrelsesordenen 20–30 dB (typisk værdi, verificeres pr. model under RF Site Survey). Windshield-tagget placeres i et område uden metallisering eller erstattes af et on-metal-tag på en plastikdel.

**Kontrolpostens linkbudget og indstillingens nøjagtighed.** ETSI EN 302 208-grænsen (nedre bånd): 2 W ERP ≈ 35.15 dBm EIRP.

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

Eksempel: 6 m LMR-400-feeder ($L_{\text{cable}} \approx 0.85$ dB ved 866 MHz), konnektorer $\approx 0.2$ dB, 8.5 dBiC-panel ($\approx 5.5$ dBi effektiv lineær forstærkning). Det formelle loft er $P_{\text{TX}} \le 35.15 - 5.5 + 0.85 + 0.2 = 30.70$ dBm. Men databladets effektnøjagtighed på ±0.5 dB betyder, at indstillingen ikke kan placeres "i loftet": $30.70 - 0.5 = 30.20$ dBm, og med et trin på 0.25 dB er den nærmeste sikre indstilling **+30.0 dBm** (EIRP ≈ 34.45 dBm ≈ 2.8 W).

**Legacy PoE-fælden.** På 802.3af begrænser modellerne den ledede effekt: R720 — 20 dBm, R700v1 — 30 dBm, R700v2 kræver PoE+ for al drift. Forskellen 33 → 20 dBm er 13 dB, dvs. rækkevidden for tag-eksitation falder med $10^{13/20} \approx 4.5\times$. En retrofit på en gammel switch uden PoE+ (eller en midspan injector) kan fysisk ikke levere den projekterede kontrolpostzone.

**Gensidig interferens og sessioner.** Ved en flerbanet kontrolpost og på store parkeringsarealer anvendes DRM (M4/M8) med kanalseparation; Session S2/S3 + Target A/B undertrykker gentagne svar fra statiske tags, Session S0 bruges til adgang. Den maksimale rate på 1100 tags/s opnås kun i mode 0 i en FCC-lignende region — i DRM er raten lavere, men følsomheden bedre (−93 dBm typisk i DRM M8).

**Læsevindue.** Geometri betyder mere end effekt:

$$t_{\text{read}} = \frac{L_{\text{zone}}}{v}$$

| Passagehastighed | 3 m zone | 6 m zone |
| ---|---|---|
| 20 km/t (5.56 m/s) | 0.54 s | 1.08 s |
| 40 km/t (11.11 m/s) | 0.27 s | 0.54 s |
| 60 km/t (16.67 m/s) | 0.18 s | 0.36 s |

Til dækning af store parkeringsarealer giver én læser med antenna hub op til 32 zoner (8 antenner pr. port × 4). Raten er aggregeret: ved 100 ms dvæletid pr. zone tager en fuld gennemløbning af 32 zoner ≈ 3.2 s — det er den reelle detektionslatens, ikke 1100 tags/s.

## Smart nøgleskabsarkitektur (Smart Cabinet) og fejltolerant offline-buffering

Et metalskab er et Faraday-bur, så "sæt en UHF-læser indeni" virker ikke forudsigeligt. Anvendelige løsninger:

* **Per-slot HF/NFC.** Hvert slot har sin egen HF-antenne; credentiallet præsenteres tæt på, og cross-slot-læsninger er udelukket konstruktivt. Foretrækkes til kryptografisk adgang (DESFire EV3).
* **Near-field UHF pr. slot.** Effekt 0…+10 dBm, smal zone, RSSI- og fase-gating; overvågning af returtab (min. 10 dB) og blokering af PA ved brud eller fugt i pathen er obligatorisk. URF520 Solea giver desuden antenna presence detection og en 1000-tag-cache med duplikatfiltrering.
* **Manipulationskontrol.** Tamper på kabinet og kabelføring, dør-/slot-positionssensor og en "udlevering uden autorisation"-begivenhed — lokalt, uden at vente på serveren.

Fejltolerance bygges på lokal logik og en persistent buffer:

* Pulje-whitelisten, rettighedsmatricen (åbne/lukkede puljer), anti-passback og interlock ligger på controlleren. Et WAN-brud fjerner hverken sikkerhedstilstanden eller stopper udlevering til autoriserede brugere.
* Begivenhedsbuffer:

$$N_{\text{events}} = \frac{S_{\text{storage}}}{s_{\text{event}}}$$

Med 8 GB eMMC og ~3.2 kB pr. EPCIS-begivenhed er $N \approx 2.5$ mio. For en vognpark på 10.000 køretøjer med 4 begivenheder pr. enhed pr. døgn (udlevering, returnering, indkørsel, udkørsel) giver det 40k begivenheder/døgn og $\approx 62$ døgns journalautonomi. Upload sker via MQTT QoS 1 over TLS; idempotensnøglen `credentialID + readPoint + timestamp` forhindrer dubletter efter reconnect.

| Led i nøgleudleveringspathen | Latensbudget |
| --- | --- |
| HF-autentificering (DESFire EV3, mutual auth) | 50–100 ms |
| Lokal controllerbeslutning | ≤ 5 ms |
| Sikker kanal til controller (OSDP SC / TLS) | 10–20 ms |
| Aktivering af slot-/dørlås | 80–150 ms |
| **I alt** | **145–275 ms** (< 300 ms) |

## Bookingintegration og skalering af kernen (SaaS / On-Premise)

Forretningslogikken (RFID-U / SaaS) konsumerer begivenheder, ikke den rå RF-strøm:

1. **Bookingmodul.** Forespørgsel → puljeslot → rettighedstjek (åben/lukket pulje, adgang pr. enhed) → nøgleudlevering. Udleveringsbeslutningen træffes af controlleren ud fra dens lokale rettighedscache; serveren registrerer faktum.
2. **Driftsregnskab.** Kilometertal og motortimer fra CAN/OBD, planlagt vedligehold, hændelser; korrelation af "nøgleudlevering → passage ved kontrolpost → track → returnering".
3. **Integrationslag.** REST API og GS1 EPCIS 2.0 (`ObjectEvent` til udlevering/returnering, `AggregationEvent` til bindingen nøgle↔køretøj↔fører, `TransactionEvent` til kobling med en forespørgsel) ind i myndighedens ERP, personalesystemer og TMS.
4. **Skalering.** Tilføjelse af en kontrolpost eller et nøgleskab betyder konfiguration af en ny controller-/gateway-instans i middlewaren uden ændring af kernen eller integrationskontrakterne; aggregeret rate og dvæletid genberegnes for antallet af zoner.
5. **Hosting og InfoSec.** ISO 27001 og NATO STANAG-krav bestemmer placeringsmodellen: for klassificerede kredsløb — On-Premise med tenant-isolation, revisionslog, nøglerotation og tilbagekaldelse via PACS; SaaS er kun tilladt for ikke-klassificerede data og når myndighedens hostingkrav er opfyldt.

| Accept-KPI | Værdi | Verifikationsmetode |
| --- | --- | --- |
| Læsefuldstændighed ved kontrolpost | ≥ 99.5% | N passager med referencekøretøj pr. bane, op til 40 km/t |
| Cross-slot-læsninger i nøgleskab | 0 | Aktiv udlevering med optagne naboslots |
| Reaktion på nøgleudlevering | < 300 ms | Fra første gyldige autentificeringssvar til låseaktivering |
| Offline-bufferintegritet | 0 tabte, 0 dublerede | WAN-brud over N begivenheder, afstemning med ERP efter flush |
| Falsk adgang via UID/EPC | 0 | Passageforsøg med klonet UID/EPC uden kryptoautentificering |

## Ofte stillede spørgsmål (FAQ)

### Kan kommercielle faste læsere anvendes "som de er" i et forsvarsprojekt?

Nej, ikke uden to kontroller. Den første er juridisk: datasheets for kommercielle læsere (Impinj R700, Speedway) udelukker eksplicit hazardous uses, herunder military applications, og kræver indemnification; der kræves en skriftlig aftale om anvendelse fra producenten eller kvalificeret hardware. Den anden er klimamæssig: IP50/IP52/IP53 og −20…+55 °C (−20…+50 °C ved 33 dBm) opfylder ikke kravet om −40…+85 °C og IP67/IP68; dette løses med et tæt NEMA/IP65+-skab med varme/termisk stabilisering eller med automotive-grade enheder.

### Hvad skal man vælge til nøgler og køretøjsadgang — UHF eller HF/NFC?

Til adgang — HF/NFC med kryptografi (ISO/IEC 14443, MIFARE DESFire EV3, AES-128, gensidig autentificering): nær præsentation udelukker relay og giver identitetsbevis. Til masseregnskab af nøgler i et skab og kontrolpostkontrol — UHF RAIN (ISO/IEC 18000-63). Inde i et metalskab kræver UHF per-slot near-field-antenner, 0…+10 dBm effekt og RSSI/fase-gating; per-slot HF løser cross-slot-problemet konstruktivt.

### Hvad sker der ved forbindelsesbrud og ved forsyning fra en gammel PoE-switch?

Ved forbindelsesbrud udleverer controlleren nøgler ud fra den lokale whitelist, bevarer anti-passback/interlock-tilstand og skriver begivenheder til eMMC (≈2.5 mio. begivenheder, ≈62 døgn ved 40k/døgn) og uploader dem derefter via MQTT QoS 1 med idempotensnøgle — ingen tab, ingen dubletter. Ved forsyning fra 802.3af begrænses den ledede effekt (R720 — 20 dBm, R700v1 — 30 dBm, R700v2 virker ikke uden PoE+): i forhold til 33 dBm forkorter tabet på 13 dB rækkevidden ~4.5×, så den projekterede kontrolpostzone kræver PoE+ (802.3at med LLDP) eller en midspan injector.
