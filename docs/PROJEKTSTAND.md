# mindwalker-Projekt – Gesamtstand für die technische Prüfung

Stand: 17.12.2026, App-Version **2026-12-17-r4** (nach Gegenprüfung Nr. 3).

Repository: https://github.com/Jenkins427/mindwalker · App: https://jenkins427.github.io/mindwalker/

## Zusammenarbeit
- **Claude** pflegt den Quellcode und die zentrale Projektdokumentation auf GitHub.
- **ChatGPT** prüft unabhängig technische Annahmen, mathematische Modelle, die Implementierung und später die echten Messdaten.
- **Der Besitzer** führt die Messungen am Original durch und gibt Exporte an beide.
- Gemeinsame Grundlage ist dieses Repository. Gefundene Fehler werden hier korrigiert und im Änderungsprotokoll (Abschnitt 6) vermerkt.

| Dokument | Inhalt |
|---|---|
| [`docs/TECHNIK-UEBERGABE.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/TECHNIK-UEBERGABE.md) | Protokoll, Formeln, Messdaten, Anforderungen an den Nachbau |
| [`docs/MESSUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/MESSUNG.md) | Einkaufsliste, Aufbau, Messablauf, Kennlinienmodelle |
| [`index.html`](https://github.com/Jenkins427/mindwalker/blob/main/index.html) | gesamte App inkl. Mess-Assistent (eine Datei, ohne Build) |
| [`tests/meas_suite.js`](https://github.com/Jenkins427/mindwalker/blob/main/tests/meas_suite.js) | Testreihe des Mess-Assistenten (Playwright, 40 Prüfungen) |
| [`ANLEITUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/ANLEITUNG.md) | Bedienung für Anwender |
| [`docs/UEBERGABE-KI.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/UEBERGABE-KI.md) | Übergabe an weitere KIs (z. B. Google Antigravity) inkl. Prompts |

---

## 1. Ziel

1. **Erledigt:** Windows-Software „mw Analog V2.01“ des mindwalker 2A als Web-App (Mac, iPhone als Zuschauer), inkl. Live-Übertragung an Supervisor.
2. **In Arbeit:** messtechnisch **gleichwertiger Nachbau** (Batterie + Bluetooth). Kriterium: Original und Nachbau sind an derselben Widerstandsquelle anhand der Rohwerte praktisch nicht unterscheidbar. Akkulaufzeit darf abweichen. Analogschaltung und ADC erst nach Auswertung der Messdaten.
3. **Verworfen:** Messung über die Kopfhörerbuchse; Kopie der mw3A-Schaltung. Gewählt: eigener Entwurf, der nur das **Verhalten** des Originals nachbildet.

## 2. Was die Web-App heute kann
Meter-Anbindung über Web Serial; Anzeige wie mw3 Classic (Zifferblätter, Skala „einfach“ wie auf dem mw2A-Zifferblatt oder „traditionell“, TA nach Original-Formel, BD und Empfindlichkeit vom Gerät); Nadel standardmäßig ohne Verzögerung; Aufnahme/Wiedergabe; Live teilen per WebRTC (Code, Freigabe, Prüfcode aus DTLS-Fingerabdrücken, Sperre, Ton und Kamera); Ansichten wie Zoom/Meet; **Mess-Assistent**.

## 3. Gesicherte Fakten zum Original (Details: TECHNIK-UEBERGABE)
- mindwalker 2A, Seriennr. 0064, Firmware 1.20, FTDI FT232R (0x0403/0x6001), 9600 8N1.
- Datenzeile `T NNNN SS F BBBB` + CR; **jetzt strikt geprüft** mit `^[PO][0-9A-Fa-f]{11}$`.
- ≈ 64 Zeilen/s (Ankunft), exakte Rate per Messraten-Test offen; Ruherauschen ±1–3 Stufen.
- Nadel `pos = trunc((zentrum − raw)·trunc(GAIN[s]/2)/757) − 2503`; asymmetrisch: bei Empfindlichkeit 40 ca. 185 Stufen nach links, 301 nach rechts.
- TA linear im Rohwert, 0,5–6,5, 1 TA ≈ 10 903 Stufen.
- Im Meter: Messung, Empfindlichkeitsknopf, Körperbewegung, Auto-SET, BD-Zähler. In der Software: Nadel, TA, Anzeige.

---

## 4. Mess-Assistent (Format v2)

Nur mit echtem Meter. Erfassung im seriellen Empfangspfad; **jede Zeile unverändert**, keine Glättung.

### 4.1 Funktionen
- **Messbedingungen** (je Messung gespeichert): Batteriespannung, Temperatur, Aufwärmzeit, Auto-SET am Meter, Körperbewegungs-Stufe, Multimeter-Modell.
- **Kennlinie:** Last `resistor` / `open` / `short` (offen ohne Nennwert, kurz = 0 Ω mit Warnung), Widerstands-ID, Nenn- und gemessener Wert, Multimeter ja/nein, **Messbereich** (DC mV / DC V / anderer) mit Vorschlag Eingangswiderstand (UT61E+: 1 GΩ / 10 MΩ, überschreibbar), Spannung, TA am Gerät, Empfindlichkeit am Gerät, Einschwingzeit, Messdauer. „↻ ohne/mit DMM“ übernimmt Last, ID, Nenn-/Messwert, Bereich, Eingangswiderstand, Zeiten und Bemerkung, schaltet das Multimeter um und leert Spannung/TA.
- **Sprünge:** geführter Ablauf (Ruhe – N Zyklen – Ruhe, Standard 15 s + 40 × 3 s + 15 s = 150 s) mit Countdown, Farbsignal, Signalton und **geplanten Markern**; freier Ablauf (Standard 150 s) mit manuellen Markern (Taste M). Kontaktwiderstand optional; effektiver Sprung ΔR = Rs − Rs·Rk/(Rs+Rk).
- **Messraten-Test** (Standard 10 min).
- **Robustheit:** Dauer, Watchdog (Ausfall > 1 s als Lücke, > 15 s → Abschluss `no-data`) und Verbindungsstatus werden **empfangsunabhängig** alle 200 ms geprüft; Verbindungsabbruch → `connection-lost`; manueller Abbruch fragt, ob die Teildaten gespeichert werden; laufende Aufnahmen alle 30 s zwischengespeichert und nach Absturz/Neuladen als `recovered` übernehmbar; Wiederverbindung = neue Messung.
- **Speicherung:** IndexedDB, Metadaten und jede Messung als eigener Datensatz, Abschluss der Transaktion abgewartet, sichtbarer Speicherstatus, bei Fehler Hinweis auf JSON-Export. Import/Neue Sitzung/Löschen während laufender Aufnahme gesperrt; Warnung vor Überschreiben; Import prüft Format und Version, Version 1 wird umgewandelt.
- **Gerätewechsel:** anderes Gerät (Versionszeile) → Angebot neue Sitzung mit automatischer JSON-Sicherung der alten; Gerätedaten zusätzlich je Messung.

### 4.2 Statistik (nur Rohwerte)
`n, mean, median, std (n−1; null bei n < 2), min, max, p2p, driftPerMin (Kleinste Quadrate; null ohne Zeitspanne), durationS, rateHz ((n−1)/Dauer; null bei n < 2), sensFields, ssAnomalies (ungerade oder > 0x7E), flagValues, bd10Last, oLines, taFromMean`.

### 4.3 Sprungauswertung
**Automatisch** (Vorabauswertung größerer Sprünge): W = 24 (375 ms), G = 6 (94 ms); Rauschen σ aus der Ruhephase (geführt: bis zum ersten Signal; sonst erste 2 s); Schwelle max(3, 6σ). Median-Fenster vor/nach; Übergang = erste **zwei aufeinanderfolgende** Werte jenseits der Pegelmitte (gegen Ausreißer); Pegel dort neu berechnet und **erneut gegen die Schwelle geprüft**; Division durch null ausgeschlossen; Plateaus auf Stabilität geprüft; Anstiegsfenster adaptiv ±W, fehlende Anstiegszeit = null; gleichgerichtete Teilsprünge im Abstand ≤ 2(W+G) werden **zusammengefasst** (langsame Übergänge). Ausgabe mit erwarteten/erkannten Sprüngen und Warnungen.
**Synchron** (an bekannten Schaltzeitpunkten, auch unterhalb der Schwelle): je Schaltvorgang Mittel [T − 0,4·I, T] vs. [T + 0,4·I, T + 0,9·I] (I = Intervall); Sprunghöhe = (Δ̄_öffnen − Δ̄_schließen)/2, SE aus der Streuung der Einzeldifferenzen, t-Wert, „nachweisbar“ ab |t| ≥ 3; Lag-1-Autokorrelation des Ruherauschens dokumentiert.

### 4.4 Exportformate
**JSON** (`format: "mindwalker-measurement", version: 2`): `sessionId, created, appVersion, device{versionRaw, model, serial}, app{url, userAgent}, points[]`.
Punkt: `id, sessionId, appVersion, kind (curve|step|rate), started, ended, completionReason, incomplete, device{…}, batteryVoltage, temperatureC, warmupMinutes, autoSetEnabled, movementLevel, dmmModel, bdEnabled` und je Art `loadType, resistorId, nominal, measured, dmm, dmmRange, dmmInputOhm, voltage, taDevice, sensDevice, note` bzw. `guided, baseId, baseNominal, baseReal, stepId, stepNominal, stepReal, contactResistanceOhm, effectiveStepOhm, expectedSteps, cycles, intervalS, plateauS` bzw. `resistorId, resistor`; dazu `settleS, durationSetS, rxIndexStart, stats{…}, gaps[{from_ms,to_ms}], errors[[rx_index,t_ms,line]], marks[{t_ms,kind:planned|manual,action}], sampleFields, samples[[rx_index,t_ms,line,type,raw,ss_field,flags,bd_field]]`, `stepAuto{…}`, `stepSync{…}`, `rateAnalysis{…}`.
**CSV Zusammenfassung** (Semikolon, deutsches Komma, UTF-8 mit BOM): Sitzung, App-Version, Abschluss, Gerät, Last, IDs, DMM-Modell/-Bereich/-Eingangswiderstand, Messbedingungen, alle Statistikwerte, `ankunftsluecken_ueber_100ms`, `ausfaelle_ueber_1s`, `ss_auffaellig`, automatische und synchrone Sprungwerte, Warnungen.
**CSV Einzelwerte:** chronologisch zusammengeführt `MESSWERT`, `FEHLZEILE`, `MARKER_GEPLANT`, `MARKER_MANUELL`, `AUSFALL_BIS_…` mit `rx_index, t_ms, zeile_original, typ, raw, ss_feld, empf_index, flags, bd_feld, marker_aktion`.

### 4.5 Testreihe (tests/meas_suite.js) – 40 von 40 bestanden
Simuliertes Meter (64 Hz, 2 Zeilen je USB-Paket, Rauschen) bzw. synthetische Reihen:
Parser (ungültige Hex-, Typ- und Längenfehler) · Statistik mit 0/1 Wert · offener Eingang/Kurzschluss · DMM-Bereichsvorschlag · Wiederholung mit allen Feldern · Fehlzeilen im Datenstrom · Gerätedaten/rx_index je Messung · reines Rauschen (0 Sprünge, synchron nicht nachweisbar) · Sprünge 1/2/3 Stufen (synchron nachweisbar, Betrag ±0,3) · Rampen 100/200/300/500 ms (je 40 Sprünge, Δ ≈ 37, Anstieg 5/10/15/26 Werte) · Kontaktprellen · Ausreißer · geführter Ablauf live mit simuliertem Bediener · Ausfall (no-data) · Verbindungsabbruch · Abbruch speichern/verwerfen · 0 Messwerte · chronologische CSV mit Markern · neue Exportfelder · JSON v2 · Wiederherstellung aus IndexedDB · Absturz-Wiederherstellung · Re-Import v2, Umwandlung v1, Ablehnung fremder Dateien · Gerätewechsel · 30-min-Aufnahme mit 115 200 Werten (Statistik 44 ms, Speichern 49 ms, Export 166 ms; CSV 7,7 MB, JSON 5,8 MB) inkl. Neuladen.
**Noch nicht getestet:** mit dem echten Meter und echten Widerständen.

---

## 5. Einkaufsliste (Kurzfassung, Details in MESSUNG.md)
Erweiterte Stufe 1 (0,1 %, ≤ 25 ppm/K): 499 · 1,00 k ×2 · 2,49 k · 4,99 k ×2 · 7,50 k · 10,0 k ×2 · 12,4 k ×2 · 20,0 k · 24,9 k · 49,9 k · 100 k · 1,00 M; dazu 10 Ω ×2 und 100 Ω ×2 mit 0,1 %. Kleine Sprungwiderstände 1–470 Ω (1 %). UT61E+ (DC mV ≈ 1 GΩ, DC V ≈ 10 MΩ). 2 Klinkenstecker mit Schraubanschluss, 3 Reedkontakte, 2 Magnete, Kippschalter, Steckbrett, Klemmen, AA-Batterien, optional Thermometer. Stufe 2 bei geringen Mehrkosten mitbestellen. Keine ADC-/Analog-Hardware, kein Oszilloskop kaufen. Kosten komplett ca. 160–230 €.

---

## 6. Änderungsprotokoll

### Gegenprüfung Nr. 3 (ChatGPT) – Umsetzung in r4
| Nr. | Befund | Umsetzung |
|---|---|---|
| 1 | UT61E+-Eingangswiderstand bereichsabhängig; Wiederholung übernahm Felder unvollständig | Felder dmmModel/dmmRange/dmmInputOhm, Vorschlag 1 GΩ/10 MΩ (überschreibbar), Wiederholung übernimmt alle Felder |
| 2 | Einkaufsliste erweitern | MESSUNG.md 1.1–1.5 |
| 3 | Kontaktwiderstand | contactResistanceOhm, effectiveStepOhm, Warnung bei unbekanntem Rk |
| 4 | Exportfelder | appVersion, sessionId, Gerät (versionRaw/model/serial) je Sitzung und Messung, loadType, resistorId, Messbedingungen, bdEnabled, completionReason, rx_index; Format v2, v1 importierbar |
| 5 | offener Eingang | loadType open/short, 99999999 entfernt, 0 Ω erlaubt |
| 6 | Parser akzeptierte „EF3Z“ | strikte Regex, SS-Auffälligkeiten gezählt, Fehlzeilen mit Originalzeile |
| 7 | Messende hing an gültigen Zeilen | Timer, Watchdog, connection-lost, Teilmessungen, Zwischenspeicherung, Abbruch mit Speicherfrage |
| 8 | IndexedDB | Transaktion überwacht, Statusanzeige, Einzel-Datensätze, Sperren während Aufnahme, Import-Prüfung und -Warnung |
| 9 | Marker/Fehlzeilen im CSV | Ereigniszeilen, chronologisch; longGapsOver100ms in Zusammenfassung |
| 10 | Sprungerkennung | Nachprüfung, Stabilität, adaptives Fenster, Zusammenfassen, Ausreißerschutz, Warnungen, erwartet/erkannt, synchrone Auswertung |
| 11 | Sprungdauer | 150 s, geführter Ablauf mit geplanten Markern |
| 12 | Kennlinienmodelle | MESSUNG.md Abschnitt 4 |
| 13 | Empfindlichkeitsreihe | MESSUNG.md 3.2, Feld „Empfindlichkeit am Gerät“ |
| 14 | Rate/Oszilloskop | Hinweise in App und MESSUNG.md 3.4/3.6 |
| 15 | USB-Masse | Aussage korrigiert (App-Hinweis + MESSUNG.md) |
| 16 | Testfälle | tests/meas_suite.js, 40/40 |

### Frühere Prüfungen
Nr. 2: asymmetrischer Nadelweg ab SET korrigiert; 0,69 Ω/Stufe als Mittelwert gekennzeichnet; 16-Bit-Aussage präzisiert; gleiche Widerstände für Original und Nachbau.

---

## 7. Nächste Schritte
1. Teile bestellen (MESSUNG.md 1).
2. Erste Messrunde: offen; erweiterte Stufe 1 auf- und absteigend, je mit/ohne DMM; 30-min-Rauschmessung bei 12,5 k; Empfindlichkeitsreihe; Messraten-Test; Sprünge 12,4 k + 100 Ω geführt.
3. Export (JSON + beide CSV) an ChatGPT und Claude.
4. Auswertung: Messprinzip (Leerlaufspannung, Innenwiderstand), Kennlinienmodell, lokale Auflösung, Rauschen → Auswahl der Analogschaltung; danach Oszilloskop (Makerspace), Körperbewegung, Auto-SET, BD-Zähler.

Offene Fragen an den Prüfer:
- Ist die synchrone Sprungauswertung (Fenster 0,4·I vor / 0,4–0,9·I nach dem Signal, SE aus Einzeldifferenzen) methodisch ausreichend, oder soll die Autokorrelation in den Standardfehler eingehen?
- Sind die Testfälle in `tests/meas_suite.js` aus Prüfersicht vollständig?
- Ist die Reihenfolge der ersten Messrunde sinnvoll?
