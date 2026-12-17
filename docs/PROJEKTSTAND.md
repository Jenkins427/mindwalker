# mindwalker-Projekt – Gesamtstand für die technische Prüfung

Stand: 17.12.2026 · App-Version **2026-12-17-r5** · Commit: siehe Abschnitt 8 (Prüfgrundlage)

Repository: https://github.com/Jenkins427/mindwalker · App: https://jenkins427.github.io/mindwalker/

## Zusammenarbeit
- **Claude** pflegt Quellcode und zentrale Dokumentation auf GitHub.
- **ChatGPT** prüft unabhängig Annahmen, Modelle, Implementierung und später die Messdaten.
- **Google Antigravity** prüft als zweite unabhängige Instanz und führt Tests aus. Neue Prüfer erstellen **zuerst eine eigene, unbeeinflusste Befundliste** und vergleichen erst danach mit den bisherigen Prüfergebnissen.
- **Der Besitzer** misst am Original und gibt Exporte weiter.
- Jede Prüfung nennt App-Version, **Commit-SHA**, geprüfte Dateien und ausgeführte Tests; ausgeführte und nicht ausgeführte Tests werden getrennt berichtet.

| Dokument | Inhalt |
|---|---|
| [`docs/TECHNIK-UEBERGABE.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/TECHNIK-UEBERGABE.md) | Protokoll, Formeln, Messdaten, Anforderungen an den Nachbau |
| [`docs/MESSUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/MESSUNG.md) | Einkaufsliste, Aufbau, **Reihenfolge der ersten Messrunde**, Messablauf, Kennlinienmodelle |
| [`index.html`](https://github.com/Jenkins427/mindwalker/blob/main/index.html) | gesamte App inkl. Mess-Assistent |
| [`tests/meas_suite.js`](https://github.com/Jenkins427/mindwalker/blob/main/tests/meas_suite.js) | Browser-Testreihe (69 Prüfungen, Seed-gesteuert, Exitcode 1 bei Fehler) |
| [`tests/stat_validation.js`](https://github.com/Jenkins427/mindwalker/blob/main/tests/stat_validation.js) | statistische Validierung der Sprungauswertung (10 000 Läufe je Rauschart) |
| [`tests/realtime_30min.js`](https://github.com/Jenkins427/mindwalker/blob/main/tests/realtime_30min.js) | 30-Minuten-Echtzeit-Dauertest |
| [`docs/UEBERGABE-KI.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/UEBERGABE-KI.md) | Übergabe an weitere KIs inkl. Prompts |
| [`ANLEITUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/ANLEITUNG.md) | Bedienung |

Tests ausführen:
```
npm install playwright
npx playwright install chromium
node tests/meas_suite.js
node tests/stat_validation.js 10000
node tests/realtime_30min.js 30
```
(Versionen und Lockdatei sind noch nicht festgelegt – offener Punkt.)

---

## 1. Ziel
1. **Erledigt:** Windows-Software „mw Analog V2.01“ als Web-App inkl. Live-Übertragung.
2. **In Arbeit:** messtechnisch gleichwertiger Nachbau (Batterie + Bluetooth); Kriterium: Original und Nachbau an derselben Widerstandsquelle anhand der Rohwerte praktisch nicht unterscheidbar. Gleichwertigkeit wird später **getrennt** für Kennlinie, lokale Steigung, Rauschen, Drift, Rate, Sprungantwort, Überschwingen, Auto-SET, Körperbewegung und BD-Zähler aus realen Wiederholungsmessungen quantifiziert. Akkulaufzeit darf abweichen.
3. Ein **vorläufiger** Schaltungsentwurf ist vor der Oszilloskopmessung möglich; die **endgültige** Wahl der Analogschaltung und des ADC erst nach bestätigter Signalform und Auswertung der Messdaten.

## 2. App-Funktionen (unverändert seit r4, außer Mess-Assistent)
Meter über Web Serial; Anzeige wie mw3 Classic; Nadel ohne Verzögerung; Aufnahme; Live teilen (WebRTC, Code, Freigabe, Prüfcode, Ton, Kamera); Ansichten; **Mess-Assistent (Format v3)**.

## 3. Gesicherte Fakten (Details: TECHNIK-UEBERGABE)
- mindwalker 2A, Seriennr. 0064, FW 1.20, FTDI FT232R, 9600 8N1; Zeile `T NNNN SS F BBBB` + CR, geprüft mit `^[PO][0-9A-Fa-f]{11}$`; Zeilen mit Steuerzeichen oder Überlänge sind Fehlzeilen.
- ≈ 64 Zeilen/s (Ankunft); Ruherauschen ±1–3 Stufen.
- Nadel- und TA-Formel **rechnerisch aus dem Original-Programm rekonstruiert**; die TA-Formel passte zu einer nicht zeitgleichen Ablesung (6,10 berechnet / 6,05 am Gerät) – **vollständige zeitgleiche Hardwarebestätigung steht aus**.
- Nadelweg ab SET asymmetrisch (Empfindlichkeit 40: ≈ 185 / 301 Stufen). Ohm-Angaben dazu sind **nur Illustration** unter Annahme der mittleren Steigung 0,688 Ω/Stufe, keine bestätigte lokale Auflösung.

---

## 4. Mess-Assistent r5 (Format v3)

### 4.1 Erfassung und Qualität
- Erfassung im seriellen Empfangspfad; jede Zeile mit `rx_index`, Ankunftszeit `t_ms`, Originalzeile und Feldern; Fehlzeilen getrennt (Steuerzeichen als `\xHH`).
- **Start-Snapshot**: Gerät, Sitzung, App-Version, Messbedingungen, Messparameter, Multimeter, Startzeit – beim Start eingefroren, in der Zwischensicherung enthalten, bei Wiederherstellung unverändert übernommen.
- Messfenster: Werte nach Ablauf der Solldauer werden nicht mehr übernommen.
- **Lücken gültiger Daten** > 1 s: beim Empfang der nächsten gültigen Zeile exakt gemessen und zusätzlich per Timer erkannt (`gapOpen !== null`, Beginn nie negativ).
- Watchdog auf **gültige** Zeilen (`lastValidRxAt`, getrennt von `lastAnyRxAt`): > 15 s ohne gültige Werte → `no-valid-data`.
- **Qualität unabhängig vom Abschlussgrund**: `quality{ validSamples, invalidLines, validFraction, usable, warnings }`; verwendbar nur mit ≥ 2 gültigen Werten, ≤ 2 % Fehlzeilen und (bei vollständiger Messung) ≥ 50 % der erwarteten Werte. n = 0 ist nie verwendbar. Geführte Messungen melden fehlende Schaltsignale.

### 4.2 Speichern
- Alle Schreibvorgänge laufen über **eine Warteschlange**; eine Zwischensicherung kann nicht nach dem Messende zurückgeschrieben werden (nur solange dieselbe Aufnahme läuft).
- **Abschluss atomar**: Messpunkt + Sitzungsdaten + Löschen der passenden Zwischensicherung in **einer** IndexedDB-Transaktion; Erfolg erst nach `oncomplete`. Ausnahmen beim Schreiben (z. B. `QuotaExceededError`) brechen die Transaktion ab.
- Bei Fehler: Rollback, Zwischensicherung bleibt, Messung im Speicher als „nicht gespeichert“ markiert, **Fehler bleibt sichtbar** (`meas.saveOk === false`) bis ein späterer Abschluss alle offenen Messungen erfolgreich nachgespeichert hat; JSON-Export jederzeit möglich.
- Wiederherstellung: Zwischensicherung derselben Sitzung wird erst **zusammen** mit dem gespeicherten Punkt gelöscht; gehört sie zu einer anderen Sitzung, wird sie als eigene JSON-Datei gesichert. `recoveredAt` getrennt vom Ende der Daten.
- **Nur ein Tab** kann messen (Web Locks API); weitere Tabs zeigen nur an.

### 4.3 Import
Vollständige Prüfung **vor** dem Ersetzen: eindeutige IDs, zulässige Arten, Sample-Struktur (8 Felder), Wertebereiche, Zeitreihenfolge, Arrays, Sitzungszugehörigkeit, **Übereinstimmung Originalzeile ↔ Felder**, Nennwiderstand > 0. Statistik, Qualität und Analysen werden **aus den Rohwerten neu berechnet** (Dateiwerte als `importedStats`). Ersetzen erst nach erfolgreicher atomarer Speicherung. Migration v1/v2 → v3; v1: Abschlussstatus „unbekannt“ (`incomplete: null`), Ersatzwert ≥ 9·10⁷ Ω wird als offener Eingang mit Hinweis übernommen.

### 4.4 Gerätewechsel
Beim Verbinden werden Version, Modell und Zeilenpuffer zurückgesetzt. Ohne Versionsantwort gilt das Gerät als **unbekannt** (keine Übernahme alter Daten); Messung nur nach Bestätigung. Anderes Gerät → Angebot neue Sitzung mit JSON-Sicherung.

### 4.5 Sprungauswertung
**Synchron, paarweise (Hauptmethode, `method: "paired-plateaus"`)**: Ereignisse aus dem geführten Ablauf (tatsächlicher Signalzeitpunkt) oder aus manuellen Markern (Abstandsprüfung; Richtung aus den Daten, wo eindeutig). Plateau nach jedem Ereignis: [T + 0,4·I, T + min(0,9·I, Abstand zum nächsten Ereignis − 0,1·I)); verworfen, wenn < 10 Werte oder die Hälften sich um mehr als 5σ·√(2/h) + 0,5 unterscheiden. Zyklus = geschlossenes + folgendes offenes Plateau, D = offen − geschlossen, **kein Wert in zwei Zyklen**. Sprung = Mittel(D); SE = max(s(D)/√N, Newey-West mit L = ⌊4(N/100)^(2/9)⌋+1, Bartlett); t-Verteilung (df = N − 1), p-Wert, 95 %-KI. Bewertung: „statistisch auffällige Änderung“ bei p < 0,01; driftkorrigierte Schätzung (offen gegen Mittel der umgebenden geschlossenen); Widerspruch → „unsicher (Drift)“; < 3 Zyklen oder SE = 0 → „nicht auswertbar“. Ausgabe: `cycleDeltas, validCycles, rejectedCycles, cycleLag1Autocorrelation, stepMagnitude, stepMagnitudeSE (+Naive, +NeweyWest), confidenceInterval95, pValue, df, verdict, warnings, plannedEvents, validEvents, driftCorrected, symmetricDiagnostic`.
**Geführter Ablauf**: Schaltabstände standardmäßig **zufällig 0,8–1,2 × I** (gegen periodische Störungen), geplanter und tatsächlicher Signalzeitpunkt gespeichert.
**Automatisch** (nur größere Sprünge): robuste Rauschschätzung min(Std, 1,4826·MAD) aus der Ruhephase; Schwelle max(3, 6σ); Übergang, 10 %- und 90 %-Punkt je über **zwei aufeinanderfolgende** Werte; langsame Übergänge zusammengefasst; Pegel und Stabilität aus Plateaus **außerhalb** des Übergangs; nur stabile Sprünge in Mittelwerte; Ausgabe erkannt/geeignet/erwartet, Median der Anstiegszeit, Zahl ungültiger Anstiegszeiten.

### 4.6 Export
JSON v3 (Felder wie v2 plus `quality`, `recoveredAt`, `dataSpanS`, `device.unknown`, `jitter`, `scheduleS`, `marks[].signal_ms`, `importedStats`, `migrationNote`, erweiterte `stepSync`/`stepAuto`). Zusammenfassungs-CSV zusätzlich mit Verwendbarkeit, Qualitätswarnungen, Anteil gültig, KI, p-Wert, Ergebnis, Driftkorrektur, Zyklen. Einzelwerte-CSV chronologisch nach Zeit, bei gleicher Zeit nach `rx_index`; Marker mit Signalzeit; Datenlücken.

---

## 5. Konsolidierte Befunde (ChatGPT Nr. 4 + Ergänzung, Antigravity Tests 14–17, eigene Funde) und Umsetzung in r5

| # | Quelle | Befund | Umsetzung |
|---|---|---|---|
| 1 | ChatGPT 4.1–4.3, AG 17 | synchrone Auswertung: überlappende Fenster, SE unterschätzt (Faktor 1,29; 2,6 % Fehlalarme) | paarweise Zyklen ohne Mehrfachnutzung, t-Verteilung, KI, p-Wert, Driftdiagnose, Begriffe geändert; **unabhängig nachgerechnet**: r4 Faktor 1,30 / 2,75 %, neue Methode 1,00 / 0,78 % (4 000 Läufe) |
| 2 | ChatGPT 4.4, AG 15 | Zwischensicherung vor Speichern gelöscht, Meta/Punkt nicht atomar, Fehler überschrieben | Warteschlange, atomare Transaktion, sichtbarer dauerhafter Fehler, Nachspeichern |
| 3 | eigener Fund bei AG 15 | Ausnahme in `put` (Quota) brach Transaktion nicht ab | try/catch mit `abort()` |
| 4 | ChatGPT 4.5 | Metadaten erst am Ende gelesen | Start-Snapshot |
| 5 | ChatGPT 4.6 | Fehlzeilen hielten Watchdog am Leben; n = 0 als vollständig | `lastValidRxAt`, Qualitätsbewertung |
| 6 | ChatGPT 4.7, AG 16 | Lücken zwischen Timer-Ticks, `gapOpen`-Truthiness, negative Beginne, Timer-Jitter | Lückenmessung bei Empfang, `!== null`, Beginn ≥ 0, Messfenster |
| 7 | ChatGPT 4.8 | Steuerzeichen entfernt, Überlänge gekürzt, CSV-Reihenfolge | als Fehlzeile markiert, Sortierung nach rx_index |
| 8 | ChatGPT 4.9 | Gerätewechsel ohne Versionsantwort | Reset beim Verbinden, „unbekannt“ |
| 9 | ChatGPT 4.10 | Import-Prüfung, v1-Export-Absturz | vollständige Validierung, Neuberechnung, atomarer Ersatz |
| 10 | ChatGPT 4.11, AG 14 | Anstiegszeit mit Einzelwerten, instabile Plateaus in Mittelwerten, manuelle Marker | zwei Folgewerte, nur stabile Sprünge, Median, Markerprüfung, Signalzeit |
| 11 | ChatGPT 4.12 | DMM-Konfiguration bei Rückwechsel verloren, Textfelder mit Komma, Validierung | `lastDmm`, getrennte Text-/Zahlfelder, > 0 / ≥ 0 |
| 12 | ChatGPT 4.13, 4.14 | Tests nicht reproduzierbar, Grenzen zu lasch, kein Exitcode, Testfälle 41–65 | Seed, numerische Grenzen, Exitcode, Fälle 41–65 (außer 63) |
| 13 | ChatGPT 4.16 | Übergabe-Präzisierungen | UEBERGABE-KI.md, PROJEKTSTAND.md |
| 14 | **eigener Fund (stat_validation)** | periodische Störung im Takt der Schaltvorgänge → 100 % Schein-Sprünge | zufällige Schaltabstände (Standard), Newey-West-SE, Pflicht-Negativkontrolle; Restrisiko dokumentiert |
| 15 | **eigener Fund (Testreihe)** | Ausreißer in langer Ruhephase blähten Rauschschätzung auf; langsame Rampen ohne stabile Plateaus | robuste Rauschschätzung, Plateaus außerhalb des Übergangs |
| 16 | **eigener Fund (Testreihe)** | Testdaten mit inkonsistenter Originalzeile (`P48000280009` ≠ SS 0x28) | Testdaten korrigiert – die neue Importprüfung hatte sie zu Recht abgelehnt |

---

## 6. Testergebnisse r5 (ausgeführt am 17.12.2026)

**Browser-Testreihe** `node tests/meas_suite.js`: **69 von 69 bestanden, 0 Seitenfehler, Exitcode 0** (Seed 20261217).
Fehlversuche auf dem Weg zu r5 (alle behoben, siehe Abschnitt 5 Nr. 14–16): Lauf 1 und 2 abgebrochen (Testdaten mit inkonsistenter Originalzeile, von der neuen Importprüfung zu Recht abgelehnt); Lauf 3: 65/69 – Testerwartung 07 falsch (6 Fehlzeilen in 2 s = 4,4 % → korrekt „nicht verwendbar“), Rampen 300/500 ms ohne stabile Plateaus, Ausreißer blähten die Rauschschätzung auf.
Ausgewählte Ergebnisse: Rampen 100/200/300/500 ms → je 40 Sprünge, Δ 37,0/36,9/37,0/37,1, Median-Anstieg 5/10/16/26 Werte (Theorie 5,12/10,24/15,36/25,6); Sprünge 1/2/3 Stufen synchron „statistisch auffällig“ mit 1,03/1,95/2,98; 1 000 Nullsignal-Läufe (quantisiert, fester Seed) 0,7 % Fehlalarme; 500 Läufe AR(0,9) 1,0 %; Datenmengen-Benchmark 115 200 Werte: Statistik 58 ms, Speichern 79 ms, Export 189 ms, Import-Prüfung 125 ms, CSV 7,8 MB, JSON 5,8 MB.

**Statistische Validierung** `node tests/stat_validation.js 10000` (Seed 42, Methode `paired-plateaus`, wahrer Sprung 0):

| Rauschmodell | Schalttakt | Fehlalarme | Rate | 95 %-KI (Wilson) | SD/SE |
|---|---|---|---|---|---|
| normalverteilt | variiert ±20 % | 82 / 10 000 | 0,82 % | 0,66–1,02 % | 0,99 |
| quantisiert (wie Testreihe) | variiert | 68 / 10 000 | 0,68 % | 0,54–0,86 % | 0,96 |
| korreliert AR(0,9) | variiert | 66 / 10 000 | 0,66 % | 0,52–0,84 % | 0,97 |
| Drift 4 Stufen/min | variiert | 210 / 10 000 | 2,10 % | 1,84–2,40 % | 0,98 |
| periodisch 0,5 Hz, 1,5 Stufen | variiert | 510 / 10 000 | 5,10 % | 4,69–5,55 % | 1,21 |
| Ausreißer 1 % (+60) | variiert | 35 / 10 000 | 0,35 % | 0,25–0,49 % | 0,99 |
| periodisch 0,5 Hz, 1,5 Stufen | **fest** | 10 000 / 10 000 | 100 % | 99,96–100 % | 0,97 |
| quantisiert | fest | 84 / 10 000 | 0,84 % | 0,68–1,04 % | 0,98 |
| **Positivkontrolle** Sprung 1 Stufe | variiert | 2 000 / 2 000 erkannt | 100 % | 99,81–100 % | – |

Bewertung: Für unabhängiges, quantisiertes, korreliertes Rauschen und Ausreißer liegt die Rate bei 0,35–0,82 % (Soll ≈ 1 % bei p < 0,01) und der Standardfehler trifft die tatsächliche Streuung (SD/SE 0,96–0,99). Bei Drift werden 97 % der Fälle als „unsicher (Drift)“ gekennzeichnet, 2,1 % bleiben Fehlalarme. Eine periodische Störung nahe dem Schaltabstand bleibt eine **bekannte Grenze** (5,1 % statt 100 % dank variierter Abstände; SE dort um Faktor 1,21 zu klein) → **Negativkontrolle Pflicht**.

**Echtzeit-Dauertest** `node tests/realtime_30min.js 30`: **bestanden** – 1 806 s Laufzeit, 115 199 von 115 200 erwarteten Werten (Grenze des Messfensters), 64,0006 Zeilen/s, 0 Lücken, 0 Fehlzeilen, verwendbar, gespeichert, CSV 7,8 MB, JSON 5,7 MB. Hinweis: Dieser Lauf startete auf einem Zwischenstand von r5, bevor folgende Änderungen dazukamen: Transaktionsabbruch bei Ausnahmen, variierte Schaltabstände, robuste Rauschschätzung, schnellere Fenstersuche. Der Erfassungs- und Speicherpfad im Normalfall ist identisch.

**Nicht ausgeführt:** Fall 63 (Browser im Hintergrund, headless nicht nachstellbar); kein Test mit dem echten Meter oder echten Widerständen.

## 7. Offene Punkte
- Fall 63 (Browser im Hintergrund) nicht automatisierbar; die App warnt bei verstecktem Fenster.
- Periodische Störung nahe dem Schaltabstand: Restrisiko (siehe Abschnitt 8); Negativkontrolle Pflicht.
- Block-Bootstrap als weitere SE-Variante offline prüfen; bei nur 20 Zyklen große Unsicherheit.
- Playwright-Version und Lockdatei festlegen.
- Kein Test mit dem echten Meter.

## 8. Prüfgrundlage
- App-Version: **2026-12-17-r5**
- Code- und Dokumentations-Commit: wird in der Datei `docs/PRUEFSTAND.txt` und im Git-Log festgehalten (der Commit, der diese Datei hinzufügt, nennt den geprüften Stand).
