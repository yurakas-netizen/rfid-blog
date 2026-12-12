---
title: Design og integration af RAIN RFID-låse- og adgangskontrolsystemer på højsikrede anlæg
slug: rain-rfid-high-security-access-control-locking-integration
description: "Ingeniørvejledning til opbygning af PACS på højsikrede anlæg: adskillelse af UHF Gen2v2- og HF PIV-niveauer (FIPS 201-3), afgrænsning af læsezonen på metaldøre, kryptografiske transpondere efter ISO/IEC 29167-10, OSDP Secure Channel i stedet for Wiegand og autonom buffering af adgangsbegivenheder."
date: 2026-12-03T15:10:00.000Z
image: Image01_10.webp
tags:
  - RAIN RFID
  - PACS
  - ISO/IEC 18000-63
  - FIPS 201-3
  - Sikrede RFID-tags
  - Adgangskontrol-middleware
  - OSDP Secure Channel
translationKey: rain-rfid-high-security-access-control-locking-integration
---
## Arkitektoniske krav til fysisk sikkerhed og databeskyttelse

Tenderkrav på niveau med **SAM_GOV · 92cdf363ed9f4d6e9f552d8a4d1ce55d (USA)** oversættes til en SRS via en trusselsmodel, ikke via en funktionsliste. For højsikrede anlæg omfatter trusselsmodellen: kloning af credentials, relay af radiokanalen, passiv aflytning af identifikatorer uden for den kontrollerede zone, udskiftning af læseren, manipulation med kabinet og kabelføring samt tab af forbindelse brugt som måde at omgå revisionslogningen på.

Den centrale arkitektoniske beslutning er **adskillelse af identifikationsniveauer**. RAIN UHF (ISO/IEC 18000-63 / Gen2 V2) er ikke et credential på PIV-niveau: FIPS 201-3 og NIST SP 800-116 Rev.1 kræver kryptografisk autentificering (PKI-AUTH eller PKI-CAK) over ISO/IEC 14443-grænsefladen (13.56 MHz). At bruge CHUID eller en statisk EPC som eneste grundlag for oplåsning på sådanne anlæg er uacceptabelt.

| Niveau | Teknologi | Hvad det beviser | Rolle i arkitekturen |
| --- | --- | --- | --- |
| Legitimation (identitet) | HF PIV, ISO/IEC 14443, PKI-AUTH / CAK (+ OCC/BIO for højere niveauer) | Kryptografisk identitetsbevis | Eneste grundlag for oplåsning af en sikret dør |
| UHF-krypto-credential | Gen2v2 Authenticate + ISO/IEC 29167-10 (AES-128) | Taggets tilhørsforhold til en betroet pulje | Adgang for køretøjer, containere, værktøj; ekstra faktor |
| Identifikation af zone/aktiv | Gen2 EPC + TID | At et objekt er til stede i zonen | Aktivregnskab, segl, inventering, korrelation med adgangsbegivenheder |

Heraf følger tre obligatoriske krav til datapathen:

* **Afgrænsning af læsezonen.** UHF læser på meters afstand; enhver læsning uden for perimeteren er en lækage af identifikatorer og en kilde til falske begivenheder. Effektbegrænsning, antenneretning og gating på RSSI/fase er sikkerhedsforanstaltninger, ikke blot støjundertrykkelse.
* **Beskyttet vej fra læser til controller.** Wiegand sender koden i klartekst, ensrettet og uden overvågning — det kan ikke anvendes på en sikret grænse. OSDP v2.2 Secure Channel (AES-128, tovejs, tamper-bevidst) eller et ækvivalent er påkrævet.
* **Beskyttet transport og kryptografi.** TLS 1.2/1.3, 802.1X på switchporten, SNMPv3 til overvågning og FIPS 140-3-validerede kryptomoduler til nøgleopbevaring og autentificeringsoperationer.

## Overvindelse af RF-støj og metalafskærmning ved montering af låsemoduler

En metaldør er det værste monteringsmiljø for UHF: den reflekterer feltet, ændrer tagantennens impedans og skaber retningsbestemte genrefleksioner inde i slusen. Monteringspraksis:

* **Forstemning og tilpasning.** IC'ens indgangsimpedans er kompleks (resistiv del titusinder af ohm-størrelsen nogle få ti ohm, reaktiv del hundreder af ohm, kapacitiv); tagantennen tilpasses konjugeret. Klæbes den på metal eller tæt ved dørkarmen, ødelægges tilpasningen. Løsning: on-metal-transpondere, en dielektrisk spacer, en ferritbagplade — med obligatorisk verifikation på det faktiske dørmateriale.
* **Zoneafgrænsning via effekt.** Den ledede effekt kan justeres fra 0 dBm i trin på 0.25 dB. Linkbudgettet beregnes som for en portal, men målværdien er den mindst tilstrækkelige:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

Eksempel på adgangspunkt: 3 m feeder ($L_{\text{cable}} \approx 0.72$ dB ved 866 MHz), konnektorer $\approx 0.2$ dB, panel $\approx 5.5$ dBi effektiv lineær forstærkning. Ved indstillingen $P_{\text{TX}} = +10$ dBm fås $\text{EIRP} \approx 14.58$ dBm ($\approx 28.7$ mW) i stedet for databladets $\approx 34.6$ dBm ($\approx 2.9$ W) — to størrelsesordener mindre udstrålet effekt, mens arbejdszonen ved døren bevares.

* **Geometri og filtrering.** Retningsbestemte eller near-field UHF-antenner, skærme/absorbenter på den side, der vender ud over perimeteren, gating på RSSI og fase, binding til et `readPoint`. Antenneporten overvåges via return loss (min. 10 dB); ved brud eller fugt i pathen skal PA blokeres.

| Opgave | Konfiguration | Begrundelse |
| --- | --- | --- |
| Oplåsning via krypto-credential ved døren | Session S0, minimal effekt, smal zone | Hurtig gentagen præsentation uden et "hængende" inventarflag |
| Aktivinventering i zonen | Session S2/S3, Target A/B, DRM | Undertrykkelse af gentagne svar fra statiske tags, sameksistens mellem flere døre |
| Sluse med flere døre | DRM (M=4/M=8), kanalseparation | Eliminering af læser-til-læser-interferens ved nære grænser |

**Læsevindue i slusen.** Tiden i zonen bestemmes af geometri og ganghastighed:

$$t_{\text{read}} = \frac{L_{\text{zone}}}{v}$$

Med en zone på 0.6 m og passagehastighed på 1.2 m/s er vinduet $\approx 0.5$ s — nok til flertrins-autentificering, men det kræver, at låsebeslutningen træffes lokalt uden at vente på serversvar.

## Integration af kryptografiske chips og autentificering på luftgrænsefladeniveau

**Hvad Gen2 V2 giver.** Kommandoen `Authenticate` implementerer challenge-response med en kryptosuite (mest udbredt AES-128 efter ISO/IEC 29167-10). Kommandoen `Untraceable` skjuler hukommelsesbanker og TID og reducerer svarrækkevidden — det er den standardiserede mekanisme til credential-privatliv. Nøgler diversificeres pr. tag og opbevares i læserens eller controllerens SAM/HSM; tilbagekaldelse og rotation udføres via PACS.

**Hvad der ikke er beskyttelse.** Tre almindelige designfejl:

* **Statisk EPC som adgangskort.** Kopieres i én læsesession; beviser intet ud over et strengsammenfald.
* **32-bit Access/Kill-adgangskoder.** Søgeområdet er lille; adgangskoden sendes cover-coded, ikke krypteret.
* **Cover-coding som "kryptering".** Gen2-mekanismen masker data med det pseudotilfældige RN16, som selv sendes i taggets klartekstsvar — en passiv aflytter genskaber masken. Fortrolighed kræver en kryptosuite og/eller `Untraceable`, ikke cover-coding.

**Prisen for kryptografi er linkbudget.** Krypto-IC'er har en dårligere aktiveringstærskel og spidsforbrug under AES-operationer. Rækkevidde for credential-eksitation:

$$R = \frac{\lambda}{4\pi}\sqrt{\frac{P_{\text{EIRP}}\cdot G_{\text{tag}}}{P_{\text{chip}}}}$$

Ved $\text{EIRP} \approx 28.7$ mW, $G_{\text{tag}} = 0$ dBi og $\lambda \approx 0.346$ m: en mainstream-IC med tærsklen $-23$ dBm giver $R \approx 2.1$ m, en krypto-IC med $-18$ dBm giver $R \approx 1.2$ m. En forskel på 5 dB i følsomhed forkorter rækkevidden med $10^{5/20} \approx 1.78\times$. Det er ikke en defekt, men en designbegrænsning: zonen ved døren skal projekteres til krypto-credentiallet, ikke til databladrækkevidden for et standardtag.

**Relay og distance.** Den store UHF-læseradius er en angrebsflade. Nærhedsvurdering via RSSI/fase hjælper med at frasortere fantomlæsninger, men **er ikke en kryptografisk distancegaranti** og stopper ikke relay. For højsikrede grænser er følgende obligatorisk: HF PIV med kontakt/nær præsentation som grundlag for oplåsning, eller distance-bounding-mekanismer, eller organisatorisk kontrol (sluse, operatør, videoverifikation).

## Fejltolerant arkitektur med lokal buffering af adgangsbegivenheder

Et WAN-svigt må hverken stoppe autoriseret passage eller medføre tab af revisionsloggen — det er to uafhængige krav.

* **Autonom beslutning.** Den aktuelle skift-whitelist, adgangsflag og anti-passback-tilstand holdes på controlleren. Beslutningen giv/afvis træffes lokalt; serveren modtager begivenheden som et faktum.
* **Interlock og regler.** Slusen (dør-interlock), to-person-reglen, duress-kode og lockdown-tilstand implementeres på controlleren, ikke i middleware — ellers fjerner forbindelsestab sikkerhedstilstanden.
* **Buffering og levering.** Begivenheder persisteres til eMMC og uploades kronologisk over MQTT QoS 1 over TLS 1.3. Bufferkapacitet:

$$N_{\text{events}} = \frac{S_{\text{storage}}}{s_{\text{event}}}$$

Ved 8 GB og 1.2 kB pr. begivenhed (en EPCIS-lignende post med adgangsattributter) er $N \approx 6.6$ mio.; ved 100k begivenheder pr. døgn svarer det til $\approx 67$ døgns logautonomi. Idempotensnøglen `credentialID + readPoint + timestamp` forhindrer dubletter ved gentransmission.

* **Strøm og låseadfærd.** PoE+ (802.3at) til adgangspunktet, en separat strømkreds til låse med batteri. Fail-secure anvendes til sikrede rum, men med mekanisk override og overholdelse af krav til fri udgang (fri passage indefra) — konflikten "sikkerhed vs. brandsikkerhed" løses på designniveau, ikke ved at deaktivere sensorer.

| Led i pathen | Latensbudget | Kommentar |
| --- | --- | --- |
| Autentificering i luftgrænsefladen (Gen2v2 Authenticate) | 40–90 ms | Flertrins-udveksling; afhænger af tilstand og antal tags i zonen |
| Lokal controllerbeslutning | ≤ 5 ms | Whitelist/anti-passback i hukommelsen |
| OSDP Secure Channel til controller | 10–20 ms | AES-128, linjeovervågning |
| Låseaktivering | 80–150 ms | Elektromekanik/motor, typeafhængig |
| **I alt** | **135–265 ms** | Inden for målet på < 300 ms |

| Accept-KPI | Værdi | Verifikationsmetode |
| --- | --- | --- |
| Falsk adgang på ikke-kryptografisk grundlag | 0 | Passageforsøg med klonet EPC / uden PKI-autentificering |
| Spillover uden for kontrolleret zone | 0 | Tags uden for perimeteren med aktivt adgangspunkt; måling af effekt og RSSI-gate |
| Reaktion til låsekommando | < 300 ms | Fra første gyldige autentificeringssvar til udgangsaktivering |
| Logintegritet ved WAN-tab | 0 tabte, 0 dublerede | Brud over N begivenheder, afstemning med PACS efter flush |
| Fuldstændighed af aktivinventering i zonen | ≥ 99.5% | Referencesæt af tags, N cyklusser i S2/S3 + DRM-tilstand |

## Ofte stillede spørgsmål (FAQ)

### Kan en sikret dør låses op alene med et UHF Gen2v2-tag?

Ikke på højsikrede anlæg. FIPS 201-3 og NIST SP 800-116 Rev.1 kræver autentificering på PIV-niveau (PKI-AUTH / PKI-CAK) over ISO/IEC 14443. UHF med kryptosuiten ISO/IEC 29167-10 beviser credentiallets tilhørsforhold til en betroet pulje og egner sig til køretøjer, containere og værktøj eller som ekstra faktor — men erstatter ikke PIV: den store læseradius gør grænsen sårbar over for relay.

### Hvorfor læses kryptografiske tags på kortere afstand end almindelige?

Aktiveringstærsklen for krypto-IC'er er typisk −16…−19 dBm mod −22…−24 dBm for mainstream-IC'er, plus spidsforbrug under AES-operationer. Ved samme udstrålede effekt forkorter en forskel på 5 dB rækkevidden med ca. 1.78× (beregningen ovenfor: ≈1.2 m mod ≈2.1 m). Adgangspunktets zone projekteres til krypto-credentiallet, ikke til databladrækkevidden for et standardtag.

### Hvad sker der ved tab af serverforbindelse og ved strømsvigt?

Ved forbindelsestab fortsætter controlleren med at arbejde ud fra den lokale whitelist og bevarer anti-passback- og interlock-tilstand; begivenheder skrives til eMMC og uploades over MQTT QoS 1 med idempotensnøgle — ingen tab, ingen dubletter. Ved tab af primær strøm skifter adgangspunktet til redundant indgang/batteri; låsen forbliver fail-secure, men den mekaniske override og kravene til fri udgang bevares. At deaktivere dørsensorer eller tamper-kontakten "for bekvemmelighed" er uacceptabelt: det fjerner overvågningen af grænsen.
