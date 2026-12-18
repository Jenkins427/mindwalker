# mindwalker-Projekt – Gesamtstand für die technische Prüfung

Stand: 18.12.2026 · App-Version **2026-12-18-r11** (r11: Transkript nachträglich aus gespeicherter Aufnahme; r10: automatisches Transkript lokal im Browser – Whisper über transformers.js 4.3.2, Modell von Hugging Face, Tonarm je Aussage; Aufnahme auch als Zuschauer; mit Testsprache geprüft; r9: Supervisor kann Mikrofon/Kamera zurücksenden, Sender kann das Video ausblenden und hört weiter – mit zwei Browsern getestet; r8: moderne Anzeige nach Beratung `beratungen/2026-12-18_design-anzeige`, Hintergrundfarben, Supervisor-Ansicht, verschiebbares Messfenster, Demo-Knopf nur mit `?demo`, „Klassisch“ und Nadelglättung entfernt; r7: wählbare Designs + Fenster „Anzeige“; Testreihe `node tests/meas_suite.js` am 18.12.2026 auf dem Mac: **87/87 bestanden** (r7–r10), keine Seitenfehler) · Commit: siehe Abschnitt 8 (Prüfgrundlage)

Repository: https://github.com/Jenkins427/mindwalker · App: https://jenkins427.github.io/mindwalker/

## 0. Aktuelle Vorgehensweise (18.12.2026)
- **Neu 18.12.2026 (Besitzer, ersetzt „Gerät bleibt geschlossen“): Reihenfolge:** zuerst Messrunde B und C am **geschlossenen** Gerät (zugleich Vorher-Referenz), dann zerstörungsfrei öffnen und fotografieren nach `docs/PLATINENANALYSE.md` (Trimmer nicht berühren, Fotos privat), danach Nachher-Vergleich am selben Widerstand. Das Öffnen ist für die Gleichwertigkeit nicht zwingend, klärt aber Wandler, Referenz, Gleichstrom/Puls und Filter.
- Quellenrecherche historische/moderne E-Meter: `beratungen/2026-12-18_architektur-quellen/` (Quellen, Prüfung Hilton-Formel, Vorhersagen für Phase C). Beratung abgeschlossen (einstimmig mit Auflagen): **Variante C als Arbeitshypothese**, ≤ 17,5 µV/Stufe, keine Hardwareentscheidung vor Auswertung von Messrunde A–F, Öffnen für die Gleichwertigkeit nicht zwingend → `ergebnis.md`.
- **Nächster Schritt (Besitzer):** sobald Widerstände und Multimeter da sind: Messrunde A–C am geschlossenen Gerät, dann Platinenanalyse, dann Nachher-Vergleich und Rest der Messrunde.

### Erste Platinenbefunde (18.12.2026, Fotos privat in `fotos/2026-12-18/`)
Der Besitzer hat das Gerät vor den Messungen geöffnet. Damit fehlt die Vorher-Referenz; die Messungen nach dem Schließen gelten als Ausgangswerte.
- Hauptplatine „mw2A Rev 4.0“ (Inquisitive Instruments Ltd), Steckplatine „mw2A PIC Rev 3.0“ auf J1 (2×13).
- Mikrocontroller **PIC18LF26K22-I/SP** (DIP-28, Unterseite der Steckplatine), interner ADC nur 10 Bit.
- **Wandler: Maxim MAX1415EUE** (TSSOP-16): 16-Bit-Delta-Sigma, 2 differentielle Kanäle, PGA, AD7705-kompatibel (Grunddaten aus Suchtreffern, Datenblatt noch prüfen). → Der 16-Bit-Rohwert ist sehr wahrscheinlich direkt das Wandlerergebnis.
- **2 × TI TLV2252AI** (SO-8): rauscharme Rail-to-Rail-Doppel-OPs, vermutlich Eingangs-/Pufferstufe vor dem Wandler.
- **ADI ADuM1201ARZ** (SO-8) zwischen FT232RL und Messteil: digitaler Isolator → **USB ist galvanisch getrennt** vom Messteil.
- **FTDI FT232RL** (bestätigt), IRLL024N (N-MOSFET, SOT-223), SMD-Spule „100“ (vermutl. 10 µH) und Elko „47 6V“ (vermutl. 47 µF/6 V) – Stromversorgung.
- **SOT-23 „EFAA“ = Maxim MAX6520** (1,2-V-Präzisionsreferenz, 50 ppm/K) – Quelle: qsl.net/dl7avf SMD-Codeliste, gegengeprüft. Vermutlich Referenz für Wandler und/oder Messspannung.
- **MSOP-8 „D13E“ = TI DAC7513** (12-Bit-DAC, SPI) – Top-Mark laut TI-Datenblatt, gegengeprüft. Funktion offen: Ansteuerung des Zeigerinstruments oder Offset-Abgleich vor dem Wandler.
- MSOP-8 „1785 EUA +“: Maxim-µMAX-8; Typ unklar, *Vermutung* Aufwärtswandler (z. B. MAX1795-Familie) wegen Spule, Tantal-Elko und MOSFET daneben.
- Nicht identifiziert: 3 × SOT-23 „JC303?“, SOT-23 „LC28K“ (Code-Familie deutet auf ≈ 2,8-V-Regler, unbelegt), U2 (SO-8) auf der Steckplatine. Takt/Quarz des Wandlers nicht gefunden (wichtig für die 64-Hz-Rate).
- Widerstände 1 % (E96-Code), u. a. 19,6 k, 1,58 k, 4,99 k, 10,0 k, 47,0 k, 100 k. *Nur Indiz:* 19,6 k + 1,58 k ≈ 21,2 k läge nahe an Hiltons 21,25 kΩ – prüfen über das in Phase C gemessene Ri, nicht aus dem Foto ableiten.
- 2 × Microchip **AY0438** (PLCC-44): LCD-Segmenttreiber (TA/BD-Anzeige), nicht im Messpfad.
- **74HC08** (SO-14): Logikgatter. SSOP-28 neben USB: vermutlich FT232R.
- Zeigerinstrument: Sifam-Drehspulmesswerk (DC, µA), Anschluss über J4.
- **Folgerung (vorläufig):** Das Original ist im Kern Variante B/C: OP-Pufferstufe + 16-Bit-Delta-Sigma-Wandler + Mikrocontroller. Die bisherige Annahme „≈ 17–18 Bit rauschfrei nötig“ ist neu zu bewerten: Das Original erreicht ±1–3 Stufen mit einem 16-Bit-Wandler. Keine Hardwareentscheidung vor Auswertung von Messrunde A–F.

### Erste Messwerte nach dem Zusammenbau (18.12.2026, Diagnosezeile, Empfindlichkeit 1.0)
- Übertragung: 7 217 Zeilen, 0 Fehler; Empfindlichkeitsknopf, TA- und BD-Anzeige plausibel.
- **Stecker gezogen:** Rohwert **16 372** (TA 2,0). Hilton-Vorhersage für 5 kΩ: 16 198. *Vermutung:* Die Buchse (Schaltkontakt SW1) schaltet ohne Stecker einen internen ≈ 5-kΩ-Prüfwiderstand ein (wie in US4300574A beschrieben). Prüfen, sobald der 4,99-kΩ-Widerstand da ist: Rohwert mit Widerstand vs. ohne Stecker.
- **Offener Eingang** (Doppeldosen eingesteckt, nicht berührt): Rohwert **65 495** (TA 6,52) – nicht am Anschlag 65 535, aber 232 über der Hilton-Vorhersage 65 263.
- Beide Punkte liegen etwas über Hilton. Mit festem Ri = 21 250 Ω ergäbe sich Rohwert ≈ 4 814 + 60 681·R/(R+Ri) (nur 2 Punkte, 3 Unbekannte – keine Bestimmung, nur Richtung). Kurzschluss-Vorhersage damit ≈ 4 800. Endgültig erst mit Messrunde C.

### Plan Platinenanalyse (17.12.2026, wieder aktiv nach den Messungen am geschlossenen Gerät)
- Der Besitzer öffnet das Original **zerstörungsfrei** und fotografiert beide Platinenseiten sowie alle ICs (lesbare Aufdrucke, Lineal als Maßstab).
- **Anleitung und Checkliste: `docs/PLATINENANALYSE.md`** (Beratung 18.12.2026). Öffnen erst nach Lieferung der Widerstände (Vorher-/Nachher-Referenz).
- Ziel: tatsächliche Bauteile, analoges Messprinzip, Spannungsreferenz, Filterung und mögliche ADC-Auflösung bestimmen; danach gemeinsam bewerten, welche Annahmen bestätigt oder widerlegt sind und welche externen Messungen noch nötig sind.
- **Weitere theoretische Prüfschleifen pausiert. Keine Hardwareentscheidungen bis zur Platinenanalyse.** Ziel bleibt die eigenständige Entwicklung des Nachbaus.
- Zusammenarbeit der KIs wird automatisiert: Claude koordiniert lokal auf dem Mac, ChatGPT über `codex exec`, Antigravity über `agy -p` (`ki-team/README.md`, `ki-team/ABLAUF.md`). Entscheidungen und verworfene Ansätze: `docs/ENTSCHEIDUNGEN.md`.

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
| [`tests/meas_suite.js`](https://github.com/Jenkins427/mindwalker/blob/main/tests/meas_suite.js) | Browser-Testreihe (87 Prüfungen, Seed-gesteuert, Exitcode 1 bei Fehler) |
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
> **Präzisierung (18.12.2026, Beratung `beratungen/2026-12-18_ziel-ce-hersteller/`):** Der Besitzer will **nicht Hersteller werden**. Vorrang hat die **Supervision** mit vorhandenen Geräten über die Web-App (Optik verbessern). Ein Eigenbau ist optional und nur für den Besitzer selbst (keine CE nötig). Geräte für Klienten/Kollegen nur über einen externen Hersteller, der CE, EAR und Haftung übernimmt. Der Absatz zum „Kundengerät“ unten gilt nur unter diesem Vorbehalt.

> **Eigentliches Ziel des Besitzers (18.12.2026):** Online-Sitzungen. Kunden bekommen ein **günstiges Kundengerät** (Dosen + kleine Elektronik, z. B. USB-Stick-Größe) per Post, verbinden es mit der Web-App, und der Besitzer sieht die Nadel live (vorhandene Funktion „Live teilen“). Selbst bauen ist nicht Pflicht, bauen lassen ist möglich. Anspruch: hohe Qualität – TA stimmt, Empfindlichkeit und Nadelreaktion wie beim mindwalker, ruhige Nadel, sicher für den Kunden. Die Punkte unten dienen diesem Ziel. Messrunde A–G bleibt vollständig; gespart wird nur an theoretischen Prüfschleifen ohne neue Messdaten.

1. **Erledigt:** Windows-Software „mw Analog V2.01“ als Web-App inkl. Live-Übertragung.
2. **In Arbeit:** messtechnisch gleichwertiger Nachbau (Batterie + Bluetooth); Kriterium: Original und Nachbau an derselben Widerstandsquelle anhand der Rohwerte praktisch nicht unterscheidbar. Gleichwertigkeit wird später **getrennt** für Kennlinie, lokale Steigung, Rauschen, Drift, Rate, Sprungantwort, Überschwingen, Auto-SET, Körperbewegung und BD-Zähler aus realen Wiederholungsmessungen quantifiziert. Akkulaufzeit darf abweichen.
3. Ein **vorläufiger** Schaltungsentwurf ist vor der Oszilloskopmessung möglich; die **endgültige** Wahl der Analogschaltung und des ADC erst nach bestätigter Signalform und Auswertung der Messdaten.

## 2. App-Funktionen (unverändert seit r4, außer Mess-Assistent)
Meter über Web Serial; Anzeige wie mw3 Classic; Nadel ohne Verzögerung; Aufnahme; Live teilen (WebRTC, Code, Freigabe, Prüfcode, Ton, Kamera); Ansichten; **Mess-Assistent (Format v3)**.

## 3. Gesicherte Fakten (Details: TECHNIK-UEBERGABE)
- mindwalker 2A, Seriennr. 0064, FW 1.20, FTDI FT232R, 9600 8N1; Zeile `T NNNN SS F BBBB` + CR, geprüft mit `^[PO][0-9A-Fa-f]{11}$`; Zeilen mit Steuerzeichen oder Überlänge sind Fehlzeilen.
- Zeilenrate: **Beobachtung 18.12.2026 (nach dem Öffnen, Diagnoseprotokoll): ≈ 50 Zeilen/s** – im Mittel ≈ 10,3 Byte je 16-ms-USB-Paket (= 645 Byte/s ÷ 13 Byte/Zeile ≈ 49,6/s), 60 Zeilen in 1,18 s. 50/s passt zum alten mw3A-Handbuch und zu einer Standard-Datenrate des MAX1415. Die Angabe 64/s stammt vermutlich aus einer Fehldeutung der USB-Pakete (1 Zeile je 16 ms); der 30-min-Test mit 64,0006/s lief mit dem Simulator. → In Phase B (10 min) endgültig bestimmen. Ruherauschen ±1–3 Stufen.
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

## 5a. ChatGPT-Gegenprüfung Nr. 5 (zu r5) und Umsetzung in r6
Urteil ChatGPT: Messrunde A–G an künstlichen Lasten freigegeben, Hardwarebestellung freigegeben, nicht auf r6 warten.

| # | Befund | Umsetzung r6 |
|---|---|---|
| P1.1 | Periodische Störung bei der Zyklusfrequenz 1/(2I): ChatGPT-Simulation 44 % Fehlalarme (I = 3 s), 43,8 % (I = 4 s) | Von Claude reproduziert (46,1 % / 46,8 %, 1 000 Läufe, App-Funktion `measStepSync`). Ursache: ±20 % Variation randomisiert die Phase je Zyklus zu wenig. **Neu: Zufallspause 0–2·I vor jedem Zyklus** (Standard, abschaltbar); Simulation: f0 1,8 % / 1,4 %, 3·f0 0,9 % / 1,1 %, 1,5·f0 0,9 %, 0,5 Hz 0,5 % / 0,6 %, ohne Störung 0,8 % / 0,4 %. Warnung, wenn ohne Pause gemessen wurde. Vollständiger Frequenzdurchlauf in `stat_validation.js`: **pausiert** (siehe Abschnitt 0). |
| P1.2 | Driftkorrektur: benachbarte Differenzen teilen ein Plateau (ρ = 1/6), SE naiv; einfacher Mittelwert bei ungleichen Abständen nicht exakt | Zeitgewichtete Interpolation mit den tatsächlichen mittleren Zeitpunkten der Plateau-Werte; SE = max(naiv, strukturelle Kovarianz mit den tatsächlichen Gewichten, Newey-West); als Diagnose gekennzeichnet. Tests 61a–d (reine Drift exakt 0, Drift + Sprung exakt, konstante Plateaus, Überlappung erkannt; Faktor ≈ 1,15 wie von ChatGPT berechnet). |
| P1.3 | Web Lock nur bei Messstart geprüft | Zentrale Prüfung in **jeder** Schreibtransaktion; Löschen, Import, neue Sitzung und Messknöpfe im zweiten Tab gesperrt; beim Öffnen wird die Sitzung immer neu aus der Datenbank geladen; Sperre wird erst nach abgeschlossenen Schreibvorgängen freigegeben. Tests 55–55d. |
| P1.4 | Zwischensicherung unter festem Schlüssel `current` | Schlüssel `sessionId:capId`; Abschluss löscht nur die Sicherungen der gespeicherten Punkte (auch nachgeholte); Verwerfen löscht nur die eigene; Wiederherstellung je Sicherung; fremde Sicherung wird erst nach ausdrücklicher Bestätigung gelöscht (sonst `exportedAt` vermerkt). Tests 58a–e. |
| P1.5 | Import: leere Originalzeilen, Qualität nicht neu berechnet, ID-Kollision, fehlende Prüfungen | v3 verlangt Originalzeile und rx_index; Qualität immer neu (`importedQuality` getrennt); nächste ID = Maximum + 1; Prüfung von Zeiten ≥ 0 und im Messfenster, rx aufsteigend und eindeutig, Fehlzeilen, Marker, Lücken, created/started, Pflicht-Arrays, Widerstands-/Geräteparameter, Abschluss ↔ unvollständig. Tests 60a–c (11 Negativfälle). |
| P2.1 | Teilmessungen als verwendbar | Neue Flags `rawUsable`, `complete`, `timingUsable`, `stepUsable`, `calibrationUsable`; `usable` = Flag der jeweiligen Messart; in der Zusammenfassungs-CSV. Test 59. |
| P2.2 | stat_validation: feste Datenlänge, fehlende Kennzahlen, kein Exitcode | **pausiert** (theoretische Prüfschleife); offen in Abschnitt 7. |
| P3.1 | UEBERGABE-KI: v2, alte offene Fragen | auf v3 und aktuelle Fragen aktualisiert. |
| Messrunde | Phase F als F1–F9 mit Negativkontrollen bei 3 s und 4 s, 100 Ω zusätzlich bei Empfindlichkeit 40 | MESSUNG.md 3.0 |

## 6. Testergebnisse r6 (ausgeführt am 17.12.2026)
**Browser-Testreihe** `node tests/meas_suite.js`: **87 von 87 bestanden, 0 Seitenfehler, Exitcode 0** (69 bisherige + 18 neue: 55a–d, 58a–e, 59, 60a–c, 61a–d, 62).
Fehlversuche auf dem Weg: Lauf 1 Abbruch (Test nutzte die alte Funktion `measGetPartial`); Lauf 2 Abbruch (Test 55 klickte den jetzt korrekt gesperrten Messknopf im zweiten Tab – Test angepasst: Knopf gesperrt **und** erzwungener Klick ohne Wirkung); Lauf 3: 86/87 – nach Sperrenübergabe blieb die Fehlermeldung des zuvor abgewiesenen Löschversuchs stehen → abgewiesene Schreibversuche werden beim Erhalt der Sperre gelöscht (sie haben nichts verändert).
**Simulation P1.1** (App-Funktion `measStepSync` in Node, 1 000 Läufe je Wert, Seed 42, Rauschen SD 1, Störamplitude 1,5, Zufallsphase): siehe Tabelle in Abschnitt 5a. Der vollständige Validierungslauf `stat_validation.js` wurde für r6 **nicht** erneut ausgeführt (pausiert).
**Nicht ausgeführt für r6:** 30-Minuten-Echtzeittest, Fall 63, Test mit echtem Meter.

## 6b. Testergebnisse r5 (ausgeführt am 17.12.2026)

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
- **Platinenanalyse** (Abschnitt 0) – bestimmt die nächsten Schritte.
- Pausiert: Frequenzdurchlauf 0,05–2 Hz, Amplituden, Intervalle 3/4/5 s, KI-Überdeckung, Bias und getrennte Kennzahlen in `stat_validation.js` (ChatGPT Nr. 5 P1.1/P2.2); Monte-Carlo-Prüfung des driftkorrigierten SE; Festlegung, ob stat_validation Akzeptanztest (Exitcode) oder Diagnosebericht ist (derzeit Diagnosebericht).
- 30-Minuten-Echtzeittest auf r6 wiederholen (Erfassungspfad unverändert; zuletzt auf r5-Zwischenstand).
- Fall 63 (Browser im Hintergrund) nicht automatisierbar; die App warnt bei verstecktem Fenster.
- Periodische Störung nahe dem Schaltabstand: Restrisiko (siehe Abschnitt 8); Negativkontrolle Pflicht.
- Block-Bootstrap als weitere SE-Variante offline prüfen; bei nur 20 Zyklen große Unsicherheit.
- Playwright-Version und Lockdatei festlegen.
- Kein Test mit dem echten Meter.

## 8. Prüfgrundlage
- App-Version: **2026-12-17-r6**
- Code- und Dokumentations-Commit: wird in der Datei `docs/PRUEFSTAND.txt` und im Git-Log festgehalten (der Commit, der diese Datei hinzufügt, nennt den geprüften Stand).
