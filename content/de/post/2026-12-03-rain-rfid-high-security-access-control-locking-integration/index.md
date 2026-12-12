---
title: Planung und Integration von RAIN-RFID-Verriegelungs- und Zugangskontrollsystemen in Hochsicherheitsobjekten
slug: rain-rfid-high-security-access-control-locking-integration
description: "Technischer Leitfaden zum Aufbau eines PACS in Hochsicherheitsobjekten: Trennung der Ebenen UHF Gen2v2 und HF PIV (FIPS 201-3), Begrenzung der Lesezone an Metalltüren, kryptografische Transponder nach ISO/IEC 29167-10, OSDP Secure Channel statt Wiegand und autonome Pufferung von Zutrittsereignissen."
date: 2026-12-03T15:10:00.000Z
image: Image01_10.webp
tags:
  - RAIN RFID
  - PACS
  - ISO/IEC 18000-63
  - FIPS 201-3
  - Sichere RFID-Tags
  - Zutrittskontroll-Middleware
  - OSDP Secure Channel
translationKey: rain-rfid-high-security-access-control-locking-integration
---
## Architektonische Anforderungen an physische Sicherheit und Datenschutz

Ausschreibungsanforderungen auf dem Niveau von **SAM_GOV · 92cdf363ed9f4d6e9f552d8a4d1ce55d (USA)** werden über ein Bedrohungsmodell in ein SRS übersetzt, nicht über eine Funktionsliste. Für Hochsicherheitsobjekte umfasst das Bedrohungsmodell: Klonen von Credentials, Relay des Funkkanals, passives Abhören von Identifikatoren außerhalb der kontrollierten Zone, Austausch des Lesers, Manipulation an Gehäuse und Kabelweg sowie Verbindungsverlust als Mittel zur Umgehung der Audit-Protokollierung.

Die zentrale Architekturentscheidung ist die **Trennung der Identifikationsebenen**. RAIN UHF (ISO/IEC 18000-63 / Gen2 V2) ist kein Credential auf PIV-Niveau: FIPS 201-3 und NIST SP 800-116 Rev.1 verlangen kryptografische Authentifizierung (PKI-AUTH oder PKI-CAK) über die Schnittstelle ISO/IEC 14443 (13.56 MHz). CHUID oder ein statisches EPC als alleinige Grundlage für die Entriegelung ist in solchen Objekten unzulässig.

| Ebene | Technologie | Was sie nachweist | Rolle in der Architektur |
| --- | --- | --- | --- |
| Ausweis (Identität) | HF PIV, ISO/IEC 14443, PKI-AUTH / CAK (+ OCC/BIO für höhere Stufen) | Kryptografischer Identitätsnachweis | Einzige Grundlage für die Entriegelung einer gesicherten Tür |
| UHF-Krypto-Credential | Gen2v2 Authenticate + ISO/IEC 29167-10 (AES-128) | Zugehörigkeit des Tags zu einem vertrauenswürdigen Pool | Zulassung von Fahrzeugen, Containern, Werkzeug; zusätzlicher Faktor |
| Zonen-/Asset-Identifikation | Gen2 EPC + TID | Anwesenheit eines Objekts in der Zone | Asset-Buchführung, Siegel, Inventur, Verknüpfung mit Zutrittsereignissen |

Daraus folgen drei zwingende Anforderungen an den Datenpfad:

* **Begrenzung der Lesezone.** UHF liest auf Meter; jede Lesung außerhalb des Perimeters ist ein Leak von Identifikatoren und eine Quelle falscher Ereignisse. Leistungsbegrenzung, Antennenrichtwirkung und Gating über RSSI/Phase sind Sicherheitsmaßnahmen, nicht nur Entstörung.
* **Geschützter Pfad Leser → Controller.** Wiegand überträgt den Code im Klartext, unidirektional und ohne Überwachung — an einer gesicherten Grenze ist es nicht einsetzbar. Erforderlich ist OSDP v2.2 Secure Channel (AES-128, bidirektional, tamper-bewusst) oder ein Äquivalent.
* **Geschützter Transport und Kryptografie.** TLS 1.2/1.3, 802.1X am Switch-Port, SNMPv3 für Monitoring sowie FIPS-140-3-validierte Kryptomodule für Schlüsselspeicherung und Authentifizierungsoperationen.

## Überwindung von HF-Störungen und Metallabschirmung bei der Montage von Schlossmodulen

Eine Metalltür ist die schlechteste Montageumgebung für UHF: Sie reflektiert das Feld, verändert die Impedanz der Tag-Antenne und erzeugt gerichtete Wiederreflexionen innerhalb der Personenschleuse. Montagepraxis:

* **Verstimmung und Anpassung.** Die Eingangsimpedanz des IC ist komplex (Resistivanteil einige zehn Ohm, Reaktivanteil hunderte Ohm, kapazitiv); die Tag-Antenne wird konjugiert angepasst. Beim Aufkleben auf Metall oder nahe dem Türrahmen wird diese Anpassung zerstört. Lösung: On-Metal-Transponder, ein dielektrischer Spacer, eine Ferrit-Trägerplatte — mit zwingender Verifikation am tatsächlichen Türmaterial.
* **Zonenbegrenzung über die Leistung.** Die leitungsgebundene Leistung ist ab 0 dBm in 0.25-dB-Schritten einstellbar. Das Linkbudget wird wie für ein Portal berechnet, der Zielwert ist jedoch der minimale ausreichende:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

Beispiel-Zugangspunkt: 3 m Speiseleitung ($L_{\text{cable}} \approx 0.72$ dB bei 866 MHz), Steckverbinder $\approx 0.2$ dB, Panel $\approx 5.5$ dBi effektiver linearer Gewinn. Bei der Einstellung $P_{\text{TX}} = +10$ dBm ergibt sich $\text{EIRP} \approx 14.58$ dBm ($\approx 28.7$ mW) statt der Datenblattwerte $\approx 34.6$ dBm ($\approx 2.9$ W) — zwei Größenordnungen weniger abgestrahlte Leistung bei erhaltener Arbeitszone an der Tür.

* **Geometrie und Filterung.** Richt- oder Near-Field-UHF-Antennen, Schirme/Absorber auf der dem Perimeter zugewandten Seite, Gating über RSSI und Phase, Bindung an einen `readPoint`. Der Antennenport wird über die Rückflussdämpfung überwacht (min. 10 dB); bei Bruch oder Feuchte im Pfad muss die PA stummgeschaltet werden.

| Aufgabe | Konfiguration | Begründung |
| --- | --- | --- |
| Entriegelung per Krypto-Credential an der Tür | Session S0, minimale Leistung, schmale Zone | Schnelle erneute Präsentation ohne „klebendes“ Inventur-Flag |
| Asset-Inventur innerhalb der Zone | Session S2/S3, Target A/B, DRM | Unterdrückung wiederholter Antworten statischer Tags, Koexistenz mehrerer Türen |
| Mehrtürige Personenschleuse | DRM (M=4/M=8), Kanaltrennung | Ausschluss von Leser-zu-Leser-Interferenz an nahen Grenzen |

**Lesefenster in der Schleuse.** Die Zeit in der Zone wird durch Geometrie und Gehgeschwindigkeit bestimmt:

$$t_{\text{read}} = \frac{L_{\text{zone}}}{v}$$

Bei einer Zone von 0.6 m und einer Passiergeschwindigkeit von 1.2 m/s beträgt das Fenster $\approx 0.5$ s — ausreichend für mehrrundige Authentifizierung, es erfordert jedoch, dass die Verriegelungsentscheidung lokal fällt, ohne auf eine Serverantwort zu warten.

## Integration kryptografischer Chips und Authentifizierung auf Luftschnittstellenebene

**Was Gen2 V2 liefert.** Der Befehl `Authenticate` implementiert Challenge-Response mit einer Krypto-Suite (am verbreitetsten AES-128 nach ISO/IEC 29167-10). Der Befehl `Untraceable` verbirgt Speicherbänke und TID und reduziert die Antwortreichweite — das ist der standardisierte Mechanismus für Credential-Privatsphäre. Schlüssel werden je Tag diversifiziert und im SAM/HSM des Lesers oder Controllers gespeichert; Sperrung und Rotation erfolgen über das PACS.

**Was kein Schutz ist.** Drei häufige Planungsfehler:

* **Statisches EPC als Pass.** In einer einzigen Lesesitzung kopiert; beweist nichts außer einer String-Übereinstimmung.
* **32-Bit-Access/Kill-Passwörter.** Der Suchraum ist klein; das Passwort wird cover-coded übertragen, nicht verschlüsselt.
* **Cover-Coding als „Verschlüsselung“.** Der Gen2-Mechanismus maskiert Daten mit dem pseudozufälligen RN16, das selbst in der Klartextantwort des Tags übertragen wird — ein passiver Abhörer rekonstruiert die Maske. Vertraulichkeit erfordert eine Krypto-Suite und/oder `Untraceable`, nicht Cover-Coding.

**Der Preis der Kryptografie ist Linkbudget.** Krypto-ICs haben eine schlechtere Aktivierungsschwelle und Spitzenverbrauch während AES-Operationen. Reichweite der Credential-Anregung:

$$R = \frac{\lambda}{4\pi}\sqrt{\frac{P_{\text{EIRP}}\cdot G_{\text{tag}}}{P_{\text{chip}}}}$$

Bei $\text{EIRP} \approx 28.7$ mW, $G_{\text{tag}} = 0$ dBi und $\lambda \approx 0.346$ m: Ein Mainstream-IC mit der Schwelle $-23$ dBm liefert $R \approx 2.1$ m, ein Krypto-IC mit $-18$ dBm liefert $R \approx 1.2$ m. Eine Differenz von 5 dB Empfindlichkeit verkürzt die Reichweite um $10^{5/20} \approx 1.78\times$. Das ist kein Defekt, sondern eine Planungsrestriktion: Die Zone an der Tür ist für das Krypto-Credential auszulegen, nicht für die Datenblattreichweite eines Standard-Tags.

**Relay und Distanz.** Der große UHF-Leseradius ist eine Angriffsfläche. Näheabschätzung über RSSI/Phase hilft, Phantomlesungen auszufiltern, ist aber **keine kryptografische Distanzgarantie** und stoppt kein Relay. Für Hochsicherheitsgrenzen sind zwingend: HF PIV mit Kontakt-/Nahpräsentation als Grundlage der Entriegelung, oder Distance-Bounding-Mechanismen, oder organisatorische Kontrolle (Schleuse, Bediener, Videoverifikation).

## Ausfallsichere Architektur mit lokaler Pufferung von Zutrittsereignissen

Ein WAN-Ausfall darf weder autorisierte Passagen stoppen noch zum Verlust des Audit-Logs führen — das sind zwei unabhängige Anforderungen.

* **Autonome Entscheidung.** Die aktuelle Schicht-Whitelist, Zulassungs-Flags und der Anti-Passback-Zustand liegen auf dem Controller. Die Entscheidung Gewähren/Verweigern fällt lokal; der Server erhält das Ereignis als Faktum.
* **Interlock und Regeln.** Die Schleuse (Tür-Interlock), die Zwei-Personen-Regel, der Duress-Code und der Lockdown-Modus werden auf dem Controller implementiert, nicht in der Middleware — sonst hebt ein Verbindungsverlust den Sicherheitsmodus auf.
* **Pufferung und Zustellung.** Ereignisse werden auf eMMC persistiert und chronologisch über MQTT QoS 1 over TLS 1.3 hochgeladen. Pufferkapazität:

$$N_{\text{events}} = \frac{S_{\text{storage}}}{s_{\text{event}}}$$

Bei 8 GB und 1.2 kB je Ereignis (EPCIS-artiger Datensatz mit Zulassungsattributen) ist $N \approx 6.6$ Mio.; bei 100k Ereignissen pro Tag entspricht das $\approx 67$ Tagen Log-Autonomie. Der Idempotenzschlüssel `credentialID + readPoint + timestamp` verhindert Duplikate bei erneuter Übertragung.

* **Stromversorgung und Schlossverhalten.** PoE+ (802.3at) für den Zugangspunkt, ein separater Stromkreis für Schlösser mit Akku. Für gesicherte Räume wird Fail-Secure eingesetzt, jedoch mit mechanischem Override und Einhaltung der Fluchtweganforderungen (freier Ausgang von innen) — der Konflikt „Geheimhaltung vs. Brandschutz“ wird auf Planungsebene gelöst, nicht durch Abschalten von Sensoren.

| Abschnitt des Pfads | Latenzbudget | Kommentar |
| --- | --- | --- |
| Authentifizierung in der Luftschnittstelle (Gen2v2 Authenticate) | 40–90 ms | Mehrrundiger Austausch; abhängig von Modus und Tag-Anzahl in der Zone |
| Lokale Controller-Entscheidung | ≤ 5 ms | Whitelist/Anti-Passback im Speicher |
| OSDP Secure Channel zum Controller | 10–20 ms | AES-128, Linienüberwachung |
| Schlossauslösung | 80–150 ms | Elektromechanik/Motor, typabhängig |
| **Gesamt** | **135–265 ms** | Innerhalb des Zielwerts < 300 ms |

| Abnahme-KPI | Wert | Prüfmethode |
| --- | --- | --- |
| Falsche Zulassung auf nicht-kryptografischer Grundlage | 0 | Passageversuch mit geklontem EPC / ohne PKI-Authentifizierung |
| Spillover außerhalb der kontrollierten Zone | 0 | Tags außerhalb des Perimeters bei aktivem Zugangspunkt; Messung von Leistung und RSSI-Gate |
| Reaktion bis Schlossbefehl | < 300 ms | Von der ersten gültigen Authentifizierungsantwort bis zur Ausgangsauslösung |
| Log-Integrität bei WAN-Verlust | 0 verloren, 0 doppelt | Abbruch über N Ereignisse, Abgleich mit PACS nach Flush |
| Vollständigkeit der Asset-Inventur in der Zone | ≥ 99.5% | Referenz-Tag-Set, N Zyklen im Modus S2/S3 + DRM |

## Häufig gestellte Fragen (FAQ)

### Kann eine gesicherte Tür allein mit einem UHF-Gen2v2-Tag entriegelt werden?

In Hochsicherheitsobjekten nicht. FIPS 201-3 und NIST SP 800-116 Rev.1 verlangen Authentifizierung auf PIV-Niveau (PKI-AUTH / PKI-CAK) über ISO/IEC 14443. UHF mit der Krypto-Suite ISO/IEC 29167-10 beweist die Zugehörigkeit des Credentials zu einem vertrauenswürdigen Pool und eignet sich für Fahrzeuge, Container und Werkzeug oder als zusätzlicher Faktor — ersetzt aber PIV nicht: Der große Leseradius macht die Grenze anfällig für Relay.

### Warum werden kryptografische Tags auf kürzere Distanz gelesen als gewöhnliche?

Die Aktivierungsschwelle von Krypto-ICs liegt typischerweise bei −16…−19 dBm gegenüber −22…−24 dBm bei Mainstream-ICs, hinzu kommt der Spitzenverbrauch während AES-Operationen. Bei gleicher abgestrahlter Leistung verkürzt eine Differenz von 5 dB die Reichweite um etwa 1.78× (Berechnung oben: ≈1.2 m gegenüber ≈2.1 m). Die Zone des Zugangspunkts wird für das Krypto-Credential ausgelegt, nicht für die Datenblattreichweite eines Standard-Tags.

### Was passiert bei Verlust der Serververbindung und bei Stromausfall?

Bei Verbindungsverlust arbeitet der Controller anhand der lokalen Whitelist weiter und hält Anti-Passback- und Interlock-Zustand; Ereignisse werden auf eMMC geschrieben und über MQTT QoS 1 mit Idempotenzschlüssel hochgeladen — keine Verluste, keine Duplikate. Bei Verlust der Primärversorgung schaltet der Zugangspunkt auf den redundanten Eingang/Akku um; das Schloss bleibt Fail-Secure, mechanischer Override und die Anforderungen an freie Fluchtwege bleiben erhalten. Türsensoren oder den Tamper-Kontakt „der Bequemlichkeit halber“ abzuschalten ist unzulässig: Es hebt die Überwachung der Grenze auf.
