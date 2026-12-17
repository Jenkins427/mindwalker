# Übergabe an eine weitere KI (z. B. Google Antigravity)

Stand: 17.12.2026 · App-Version **2026-12-17-r5** (Commit-SHA je Prüfung: PROJEKTSTAND.md Abschnitt 8) · Repository: https://github.com/Jenkins427/mindwalker · App: https://jenkins427.github.io/mindwalker/

Dieses Dokument bringt eine neu hinzukommende KI auf denselben Stand wie **Claude** (Entwickler) und **ChatGPT** (technischer Prüfer). Es enthält die Vorgeschichte, die Ergebnisse aller Prüfrunden, die gemeinsame Sicht, die offenen Punkte, die Arbeitsregeln und fertige Prompts.

---

## 1. Worum es geht – in fünf Sätzen

1. Der Besitzer arbeitet mit einem **mindwalker 2A** (analoges E-Meter von Inquisitive Instruments, USB über FTDI), dessen Software „mw Analog V2.01“ nur unter Windows lief.
2. Claude hat das Windows-Programm (Visual Basic 6, ohne Quellcode) zerlegt, Protokoll und Formeln rekonstruiert und daraus eine **Web-App** gebaut, die auf dem Mac in Chrome läuft (Web Serial) und auf dem iPhone als Zuschauer.
3. Die App kann zusätzlich **live teilen** (WebRTC, Code + Freigabe + Prüfcode, Ton und Kamera optional), damit ein Supervisor oder das eigene iPhone mitschaut.
4. Nächstes Ziel ist ein **eigenes, messtechnisch gleichwertiges Messgerät** (Batterie + Bluetooth) für Kunden zu Hause, das sich am Original so verhält, dass beide an derselben Widerstandsquelle anhand der Rohwerte praktisch nicht unterscheidbar sind.
5. Dafür wird das Original mit Ersatzwiderständen vermessen; die App enthält dafür einen **Mess-Assistenten**. Die Teile sind noch nicht bestellt, echte Messdaten liegen noch nicht vor.

---

## 2. Rollen und Arbeitsregeln

| Rolle | Wer | Aufgabe |
|---|---|---|
| Entwickler | **Claude** | pflegt Quellcode und zentrale Dokumentation auf GitHub |
| Prüfer 1 | **ChatGPT** | prüft unabhängig Annahmen, Modelle, Implementierung, später die Messdaten |
| Prüfer 2 / Gegenprüfung | **neue KI (z. B. Antigravity)** | zweite unabhängige Prüfung, Tests ausführen, Widersprüche zwischen Claude und ChatGPT aufdecken |
| Besitzer | Mensch | entscheidet, misst am Original, gibt Exporte weiter |

Regeln für alle KIs:
1. **Das Repository ist die einzige gemeinsame Wahrheit.** Aussagen über Code nur nach Lesen des Codes, nicht aus Zusammenfassungen.
2. **Keine Änderungen am Repository ohne Auftrag des Besitzers.** Prüfer liefern Befunde mit Datei/Zeile, Begründung und Vorschlag; Claude setzt um, sofern der Besitzer nichts anderes bestimmt.
3. Jede Angabe kennzeichnen: **[Code]** aus dem Original-Programm, **[Gemessen]** am Gerät, **[Handbuch]**, **[Abgeleitet]**, **[Offen]**.
4. **Rohdaten bleiben unverändert.** Keine Glättung, keine Umrechnung in den gespeicherten Messwerten.
5. **Sicherheit:** Messungen nur an Ersatzwiderständen, keine Person an den Dosen; USB führt Masse, keine galvanische Trennung voraussetzen; beim Nachbau Batteriebetrieb, Strombegrenzung an beiden Elektroden, Einzelfehlerbetrachtung, Messsperre beim Laden.
6. **Keine Kopie fremder Schaltungen oder Firmware**; nachgebildet wird nur das von außen messbare Verhalten.
7. Keine Analog-/ADC-Hardware festlegen oder bestellen, bevor die Messdaten ausgewertet sind.

---

## 3. Dateien im Repository

| Datei | Inhalt |
|---|---|
| `index.html` | **gesamte App** (eine Datei, ohne Build): Meter-Anbindung, Anzeige, Aufnahme, Live-Teilen, Mess-Assistent |
| `lib/peerjs.min.js`, `lib/qrcode.min.js` | Fremdbibliotheken, lokal statt CDN (CDN nur Fallback mit SRI-Hash) |
| `docs/TECHNIK-UEBERGABE.md` | Protokoll, Formeln, gemessene Eigenschaften, Anforderungen an den Nachbau, offene Messungen |
| `docs/MESSUNG.md` | Einkaufsliste, Aufbau, Messablauf, Kennlinienmodelle |
| `docs/PROJEKTSTAND.md` | Gesamtstand, Mess-Assistent im Detail, Exportformate, Testreihe, Änderungsprotokoll |
| `tests/meas_suite.js` | Testreihe des Mess-Assistenten (Playwright + Chromium, 40 Prüfungen) |
| `ANLEITUNG.md` | Bedienung für Anwender |
| `docs/UEBERGABE-KI.md` | dieses Dokument |

Tests ausführen (Node.js ≥ 18):
```
npm install playwright
npx playwright install chromium
node tests/meas_suite.js            # 69 Prüfungen, Exitcode 1 bei Fehler, Port 8769
node tests/stat_validation.js 10000 # statistische Validierung, Port 8771
node tests/realtime_30min.js 30     # 30-min-Echtzeittest, Port 8770
```
Versionen und Lockdatei sind noch nicht festgelegt.

---

## 4. Technischer Kern (Kurzfassung; maßgeblich ist TECHNIK-UEBERGABE.md)

- Gerät: mindwalker 2A, Seriennr. 0064, Firmware 1.20, FTDI FT232R (VID 0x0403, PID 0x6001), **9600 Baud 8N1**. [Gemessen]
- Befehle (CR-terminiert): `Q`, `V` → `V,MW<Modell><Seriennr.>,<x.x>,<FW>`, `U` startet Datenstrom (2A/mw4), 3A zusätzlich `R`, Variante „31“ `SL`/`SR`. [Code]
- Datenzeile: `T NNNN SS F BBBB` + CR, geprüft mit `^[PO][0-9A-Fa-f]{11}$`. T = P/O (O = Meter hat SET ausgeführt), NNNN = 16-Bit-Rohwert, SS = Empfindlichkeitsindex × 2, F = Flags (Bit 0 SET, Bit 1 Körperbewegung, Bit 3 BD-Zähler aktiv), BBBB = BD × 10. [Code] [Gemessen]
- Rate ≈ 64 Zeilen/s (Ankunftsabstand 15,6 ms, FTDI-Pakete ≈ 16 ms), exakter Wert offen. Ruherauschen ±1–3 Stufen. [Gemessen]
- Nadel: `pos = trunc((zentrum − raw)·trunc(GAIN[s]/2)/757) − 2503`, Skala ±10 500, SET bei −2503 → Weg ab SET asymmetrisch (bei Empfindlichkeit 40 ≈ 185 Stufen links, ≈ 301 rechts). 64 GAIN-Werte und Beschriftungen in TECHNIK-UEBERGABE. [Code]
- Tonarm: `x = CLng(raw/2); t = trunc(x·61550/32768)+1170; b = trunc(t/256); TA = (trunc(b/2)+8)/20` → linear, 0,5–6,5, 1 TA ≈ 10 903 Stufen, Anzeige 0,05 ≈ 545 Stufen. [Code, rechnerisch rekonstruiert] Beispiel raw 0xEF3A → 6,10, Gerät zeigte 6,05 (nicht zeitgleich abgelesen). [Gemessen] **Vollständige zeitgleiche Hardwarebestätigung steht noch aus.** [Offen]
- Im Meter: Messung, Empfindlichkeitsknopf, Körperbewegung, Auto-SET (Verzögerung rechts), BD-Zähler. In der Software: Nadel, TA, Anzeige. [Code] [Handbuch]
- Unbekannt: Kennlinie Rohwert ↔ Widerstand, Messspannung/-strom, DC oder Pulse, Innenwiderstand, Sprungantwort/Filter, Algorithmen für Körperbewegung, Auto-SET und BD. [Offen]

---

## 5. Verlauf der Zusammenarbeit (chronologisch)

1. **Rekonstruktion (Claude):** Protokoll, Startbefehle, Nadel- und TA-Formel aus dem VB6-Programm; Web-App gebaut; am echten Gerät bestätigt (1 390 fehlerfreie Zeilen, TA-Formel passt, BD-Feld passt, Empfindlichkeitsfeld ändert sich mit dem Knopf).
2. **Anzeige und Live-Funktionen:** Original-Look, Skala „einfach“ wie auf dem mw2A-Zifferblatt, Nadel ohne Verzögerung als Standard, Live-Teilen mit Sicherheitsmaßnahmen, Kamera, Ansichten wie Zoom/Meet, Hosting auf GitHub Pages.
3. **Kunden zu Hause:** Kopfhörer-Idee (Wechselstrom über Soundkarte) **verworfen**; mw3A kaufen/kopieren **verworfen** (Kosten, Recht); **eigenes Bluetooth-Gerät** mit Batterie gewählt.
4. **ChatGPT-Prüfung Nr. 1** (Kosten/Plausibilität): Theta-Meter-Preise (450–750 $) bei geringen Bauteilkosten erklärt durch Kleinserie, Software, Support; Messgenauigkeit ist der eigentliche Aufwand; Original zuerst vermessen.
5. **ChatGPT-Prüfung Nr. 2** (TECHNIK-UEBERGABE): fand **Rechenfehler von Claude** (Nadelweg ab SET asymmetrisch, nicht ±240 Stufen); 0,69 Ω/Stufe nur Mittelwert; 16-Bit-Aussage zu pauschal; schlug Schaltung ADS1220 + REF5020 + OPA2333 + nRF52840 als Laborstart vor, Messplan mit 8 Messungen. Claude widersprach bei Keysight-Labortechnik, 0,01-%-Widerständen (gleiche Widerstände für Original und Nachbau) und Akkulaufzeit-Ziel.
6. **Mess-Assistent r3** gebaut, Einkaufsliste erstellt.
7. **ChatGPT-Prüfung Nr. 3** (Code-Review, 16 Punkte, u. a. Parser akzeptierte „EF3Z“, Messende hing an gültigen Zeilen, UT61E+-Eingangswiderstand bereichsabhängig) → **r4** setzt alle 16 Punkte um; Testreihe 40/40.
8. **ChatGPT-Prüfung Nr. 4** (u. a. statistischer Hauptbefund: überlappende Fenster, SE um Faktor 1,29 unterschätzt; nicht-atomares Speichern; Watchdog; Import) und **Ergänzung mit Bewertung der Antigravity-Tests 14–17** → **r5**. Claude hat den statistischen Befund unabhängig nachgerechnet (Faktor 1,30 bestätigt) und zusätzlich selbst gefunden: periodische Störung im Schalttakt (100 % Schein-Sprünge, behoben durch variierte Abstände), fehlender Transaktionsabbruch bei Ausnahmen in `put`, Ausreißerempfindlichkeit der Rauschschätzung. Konsolidierte Liste: PROJEKTSTAND.md Abschnitt 5.

---

## 6. Ergebnisse der Prüfungen im Detail

### Prüfung Nr. 2 – bestätigte Korrekturen
- Nadelweg: links 7 997, rechts 13 003 Einheiten ab SET; bei Empfindlichkeit 40 (43,285 Einheiten/Stufe) ≈ 185 / 301 Stufen; bei Empfindlichkeit 1 (1,082) ≈ 7 393 / 12 020.
- Mit TA 2 = 5 kΩ, TA 3 = 12,5 kΩ (Theta-Meter-Tester, unbestätigt für dieses Gerät): Mittel 0,688 Ω/Stufe zwischen TA 2 und 3. Die Angaben „≈ 127 Ω links / 207 Ω rechts bis zum Rand“ bei Empfindlichkeit 40 sind **nur Illustrationen** unter dieser mittleren Steigung, **keine bestätigte lokale Auflösung bei 12,5 kΩ**.
- ADS1220-Rauschen laut Datenblatt (PGA aus, interne 2,048-V-Referenz): 90 Hz ≈ 8,5 µV RMS / 42,5 µV p-p. Die Umrechnung „≈ 0,24 Stufen RMS“ gilt **nur** für das Beispiel: Arbeitspunkt 10 kΩ, Spannungsteiler mit 10 kΩ Serienwiderstand an 2,048 V.

### Prüfung Nr. 3 – Befunde und Umsetzung (alle umgesetzt in r4)
| Nr. | Befund | Umsetzung |
|---|---|---|
| 1 | UT61E+: DC mV ≈ 1 GΩ, DC V ≈ 10 MΩ; Wiederholung übernahm Felder unvollständig | dmmModel/dmmRange/dmmInputOhm mit Vorschlag, alle Felder bei Wiederholung |
| 2 | erweiterte Einkaufsliste | MESSUNG.md 1 |
| 3 | Reed-Kontaktwiderstand ΔR = Rs − Rs·Rk/(Rs+Rk) | contactResistanceOhm, effectiveStepOhm, Warnung bei unbekanntem Rk |
| 4 | fehlende Metadaten | Format v2 (sessionId, appVersion, Gerät je Messung, loadType, resistorId, Messbedingungen, completionReason, rx_index …), v1 importierbar |
| 5 | offener Eingang als 99999999 Ω | loadType open/short |
| 6 | Parser zu tolerant | Regex `^[PO][0-9A-Fa-f]{11}$`, SS-Auffälligkeiten |
| 7 | Hängen bei Abbruch | empfangsunabhängiger Timer, Watchdog, connection-lost, Zwischenspeichern, Wiederherstellung |
| 8 | IndexedDB-Fehler verschluckt | Transaktionen abgewartet, Status sichtbar, Einzel-Datensätze, Sperren, Import-Prüfung |
| 9 | CSV-Marker/Fehlzeilen | Ereigniszeilen chronologisch |
| 10 | Sprungerkennung | Nachprüfung, Stabilität, adaptives Fenster, Zusammenfassen, Ausreißerschutz, synchrone Auswertung |
| 11 | Sprungdauer | 150 s, geführter Ablauf |
| 12 | Kennlinienmodelle A–D | MESSUNG.md 4 |
| 13 | Empfindlichkeitsreihe | MESSUNG.md 3.2 |
| 14 | Rate/Oszilloskop | Hinweise |
| 15 | „Mac nur per USB-Daten verbunden“ falsch | korrigiert |
| 16 | Testfälle | tests/meas_suite.js, 40/40 |

Zwei Schwächen fand erst die Testreihe (nicht die Prüfung): langsame Übergänge (300/500 ms) wurden doppelt gezählt, einzelne Ausreißer konnten den Übergangspunkt verschieben – beides in r4 behoben.

---

## 7. Gemeinsame Sicht Claude ↔ ChatGPT

**Konsens**
- Zuerst das Original vermessen, dann Analogschaltung und ADC wählen.
- 24-Bit-Delta-Sigma-ADC, ratiometrische Messung, rauscharme Referenz; ADS1220 ist realistischer Kandidat, Endauswahl nach Messung.
- Batterie + Bluetooth (nRF52840 bevorzugt, ESP32-S3 für Entwicklung), keine leitende Verbindung zum Computer während der Messung.
- Der Nachbau sendet **dieselben Datenzeilen** wie das Original → bestehende App läuft unverändert, nur Bluetooth-Transport ergänzen.
- Gleichwertigkeit „innerhalb der Wiederholgenauigkeit des Originals“, gemessen an denselben physischen Widerständen (Widerstands-ID).
- Akkulaufzeit muss nicht dem Original entsprechen.
- Oszilloskop später (Makerspace/Leihgerät) für DC vs. Pulse.

**Abweichende Gewichtung (ohne offenen Streit)**
- Labortechnik: ChatGPT nannte Keysight 34465A; Claude hält das für den Start unnötig (ChatGPT stimmt zu, „für den Anfang nicht kaufen“).
- Widerstände: ChatGPT bevorzugte 0,01 %; Claude: 0,1 % reichen, weil Original und Nachbau an denselben Widerständen verglichen werden – Konsens jetzt 0,1 %, ≤ 25 ppm/K, tatsächlicher Wert gemessen.

**Offene Fragen an die Prüfer (Stand r6)**
1. Statistische Kalibrierung der Sprungauswertung bei **periodischen Störungen**: Bei Periode = ein Zyklus (2 × Abstand) gab r5 rund 45 % Fehlalarme; r6 setzt vor jeden Zyklus eine Zufallspause (Simulation: < 2 %). Systematischer Frequenzdurchlauf steht noch aus.
2. **Drift**: Die driftkorrigierte Diagnose interpoliert jetzt zeitgewichtet und berücksichtigt die Korrelation benachbarter Differenzen (gemeinsames Plateau, ρ ≈ 1/6). Monte-Carlo-Bestätigung des SE steht noch aus.
3. **Wenige Zyklen** (N ≈ 20): Reicht max(naiv, Newey-West) oder ist ein Block-Bootstrap nötig?
4. Was zeigt die Platinenanalyse (Messprinzip, Referenz, Filter, ADC) und welche Annahmen ändern sich dadurch?

---

## 8. Nächste Schritte
0. **Aktuell (17.12.2026):** Besitzer öffnet das Original zerstörungsfrei und fotografiert beide Platinenseiten und alle ICs. Theoretische Prüfschleifen pausieren; keine Hardwareentscheidungen bis zur Platinenanalyse. Danach gemeinsam bewerten, welche Annahmen bestätigt oder widerlegt sind und welche externen Messungen noch nötig sind. Ziel bleibt die eigenständige Entwicklung des Nachbaus (keine Kopie fremder Schaltungen oder Firmware).
1. Besitzer bestellt die Teile (MESSUNG.md 1).
2. Erste Messrunde mit dem Mess-Assistenten (MESSUNG.md 3): offen; erweiterte Stufe 1 auf-/absteigend mit/ohne DMM; 30-min-Rauschmessung bei 12,5 k; Empfindlichkeitsreihe; Messraten-Test; geführte Sprünge 12,4 k + 100 Ω, danach kleinere Sprünge.
3. Exporte (JSON + 2 CSV) an alle Prüfer.
4. Auswertung: Leerlaufspannung, Innenwiderstand, Kennlinienmodell, lokale Auflösung, Rauschen, Sprungantwort → **vorläufiger** Schaltungsentwurf; **endgültige** Wahl der Analogschaltung erst nach Oszilloskopmessung (bestätigte Signalform); danach Körperbewegung, Auto-SET, BD-Zähler, Bluetooth-Transport in der App.

---

## 9. Fertige Prompts

**Ablauf für neue Prüfer:** Zuerst mit 9.1–9.4 eine **eigene, unbeeinflusste Befundliste** erstellen; die Befunde von ChatGPT und Claude (Abschnitte 6 und 7, PROJEKTSTAND.md Abschnitt 5) erst danach vergleichen. Jede Prüfung nennt App-Version, Commit-SHA, geprüfte Dateien, ausgeführte und nicht ausgeführte Tests getrennt.

### 9.1 Einstieg (immer zuerst)
```
Du bist als zusätzliche, unabhängige technische Prüfinstanz in ein bestehendes Projekt eingebunden.
Entwickler ist Claude, erster Prüfer ist ChatGPT. Lies vollständig und in dieser Reihenfolge:
1. https://github.com/Jenkins427/mindwalker/blob/main/docs/UEBERGABE-KI.md
2. docs/PROJEKTSTAND.md, docs/TECHNIK-UEBERGABE.md, docs/MESSUNG.md
3. index.html (gesamte App) und tests/meas_suite.js
Halte dich an die Arbeitsregeln in Abschnitt 2 von UEBERGABE-KI.md. Ändere nichts am Repository ohne
ausdrücklichen Auftrag. Fasse danach in höchstens 15 Punkten zusammen, was du verstanden hast, und
nenne alles, was dir widersprüchlich, unklar oder falsch erscheint – mit Datei und Zeile.
```

### 9.2 Unabhängige Gegenprüfung des Codes
```
Prüfe index.html, insbesondere: parseLine(), onText(), measCapture(), den 200-ms-Timer, measFinish(),
measStats(), measStepAuto(), measStepSync(), measSummaryCsv(), measRawCsv(), die IndexedDB-Funktionen
und migrateSession(). Prüfe gegen die Anforderungen in PROJEKTSTAND.md Abschnitt 4 und das
Änderungsprotokoll (Gegenprüfung Nr. 3). Suche nach: Datenverlust, falscher Statistik, Zeitfehlern,
Randfällen (0/1 Werte, Abbruch, Gerätewechsel), Abweichungen zwischen Doku und Code.
Liefere eine Tabelle: Nr. | Datei:Zeile | Befund | Schwere (hoch/mittel/niedrig) | Beleg | Vorschlag.
Bestätige ausdrücklich, was du geprüft und für korrekt befunden hast.
```

### 9.3 Tests ausführen und erweitern
```
Führe im Repository node tests/meas_suite.js aus (Node ≥ 18, Playwright mit Chromium) und berichte das
Ergebnis wörtlich. Bewerte, ob die 40 Prüfungen die Anforderungen abdecken. Schlage fehlende Testfälle
als konkreten Code vor, ohne ihn ins Repository zu schreiben.
```

### 9.4 Mathematische und messtechnische Gegenprüfung
```
Prüfe unabhängig von Claude und ChatGPT: die rekonstruierten Formeln (Nadel, Tonarm) in
TECHNIK-UEBERGABE.md, die abgeleiteten Auflösungen und Nadelwege, die Kennlinienmodelle A–D in
MESSUNG.md Abschnitt 4, die synchrone Sprungauswertung (Fenster, Standardfehler, Autokorrelation) und
den Messplan. Rechne nach und kennzeichne jede eigene Aussage als [Abgeleitet] oder [Offen].
Beantworte die offenen Fragen in UEBERGABE-KI.md Abschnitt 7.
```

### 9.5 Auswertung echter Messdaten (sobald vorhanden)
```
Anbei die Exporte des Mess-Assistenten (JSON Format v3 sowie Zusammenfassungs- und Einzelwerte-CSV).
Werte nur die Original-Rohwerte aus (Felder laut PROJEKTSTAND.md 4.4). Bestimme: Leerlaufspannung und
Innenwiderstand aus den Lastmessungen (mit/ohne DMM, Eingangswiderstand berücksichtigen), die Kennlinie
Rohwert↔Widerstand (Modelle A–D und monotone Tabelle; Parameter aus den Daten; einige Punkte zur
Validierung zurückhalten; Fehler in Rohwertstufen), Rauschen und Drift, exakte Datenrate, lokale
Auflösung aus den Sprungmessungen (automatisch und synchron) und Hinweise auf interne Filterung.
Leite daraus Anforderungen an Messspannung, Strom, ADC, Referenz und Filter des Nachbaus ab.
Unvollständige Messungen (incomplete = true) gesondert behandeln.
```

### 9.6 Regeln, falls die KI selbst Code ändern soll (nur auf Auftrag des Besitzers)
```
Du darfst index.html ändern. Bedingungen: gespeicherte Rohdaten nie verändern; Exportformat nur
abwärtskompatibel erweitern (Versionsnummer erhöhen, ältere Dateien importierbar halten); APP_VERSION
erhöhen; Testreihe tests/meas_suite.js erweitern und vollständig grün halten; PROJEKTSTAND.md
(Änderungsprotokoll) und betroffene Dokumente aktualisieren; Commit-Nachricht mit Begründung.
Sicherheitsregeln aus UEBERGABE-KI.md Abschnitt 2 gelten unverändert.
```
