# mindwalker-Projekt – Gesamtstand für die technische Prüfung

Stand: 17.12.2026. Rollen: **Claude** entwickelt Web-App, Firmware-/Protokollwissen und Mess-Software; **ChatGPT** ist unabhängiger technischer Prüfer. Der Besitzer führt die Messungen am Original durch.

Repository: https://github.com/Jenkins427/mindwalker · App: https://jenkins427.github.io/mindwalker/

| Dokument | Inhalt |
|---|---|
| [`docs/TECHNIK-UEBERGABE.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/TECHNIK-UEBERGABE.md) | Protokoll, Formeln, Messdaten, Anforderungen an den Nachbau (Abschnitt 6 nach ChatGPT-Prüfung korrigiert) |
| [`docs/MESSUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/docs/MESSUNG.md) | Einkaufsliste, Aufbau, Messablauf |
| [`index.html`](https://github.com/Jenkins427/mindwalker/blob/main/index.html) | gesamte App inkl. Mess-Assistent (eine Datei, ohne Build) |
| [`ANLEITUNG.md`](https://github.com/Jenkins427/mindwalker/blob/main/ANLEITUNG.md) | Bedienung für Anwender |

---

## 1. Ziel

1. **Erledigt:** Windows-Software „mw Analog V2.01“ des mindwalker 2A als Web-App für Mac/iPhone nachgebaut, inkl. Live-Übertragung an Supervisor.
2. **In Arbeit:** **messtechnisch gleichwertiger Nachbau** des Meters (Batterie + Bluetooth), damit Kunden zu Hause messen können. Kriterium: Original und Nachbau sind an derselben Widerstandsquelle anhand der Rohwerte praktisch nicht unterscheidbar. Akkulaufzeit darf abweichen. Analogschaltung und ADC werden **erst nach Auswertung der Messdaten** festgelegt.
3. **Verworfen:** Messung über die Kopfhörerbuchse (Wechselstrom, soundkartenabhängig, blockiert das Gesprächsmikrofon, keine Trennung) und Kopie der mw3A-Schaltung (rechtliche Risiken). Ein eigener Entwurf, der nur das **Verhalten** des Originals nachbildet, ist der gewählte Weg.

---

## 2. Was die Web-App heute kann

- **Meter-Anbindung:** Web Serial (Chrome/Edge), FTDI 9600 8N1, Startsequenz und Zeilenformat wie im Original.
- **Anzeige wie mw3 Classic:** Zifferblätter Traditional (AutoSet), Traditional Continuous, Circular 1/2; Skala „einfach“ (wie auf dem mw2A-Zifferblatt: „>“, 2 Striche, SET-Quadrat, 4 Striche, „<“, Abstand = Abstand Mitte→SET) oder „traditionell“ (Kästchen); TA berechnet nach Original-Formel; BD-Zähler vom Gerät; Empfindlichkeit vom Gerät; LEDs; Graph; Uhr.
- **Nadel standardmäßig ohne Verzögerung**; Interpolation nur als Test-Option.
- **Aufnahme/Wiedergabe** (`.mwjson`: Nadeldaten + Ton).
- **Live teilen** (WebRTC über PeerJS-Vermittlung): 8-stelliger Zufallscode, Freigabe je Zuschauer, **Prüfcode** aus DTLS-Fingerabdrücken beider Seiten, Sperre, Ton und Kamera zuschaltbar, Zuschauer übernehmen Anzeige-Einstellungen. Bibliotheken liegen im Repo (`lib/`), CDN nur als Fallback mit SRI; Content-Security-Policy.
- **Ansichten wie Zoom/Meet**, Vollbild.
- **Mess-Assistent** (Abschnitt 4).

---

## 3. Gesicherte Fakten zum Original (Kurzfassung, Details in TECHNIK-UEBERGABE)

- Gerät: mindwalker 2A, Seriennr. 0064, Firmware 1.20, FTDI FT232R (VID 0x0403 / PID 0x6001).
- Datenzeile: `T NNNN SS F BBBB` + CR. T = P/O (O = Meter hat SET ausgeführt), NNNN = 16-Bit-Rohwert, SS = Empfindlichkeitsindex × 2, F = Flags (Bit 0 SET, Bit 1 Körperbewegung, Bit 3 BD-Zähler aktiv), BBBB = BD × 10.
- **Rate ≈ 64 Zeilen/s gemessen** (Ankunftsabstand ≈ 15,6 ms; FTDI bündelt in ≈ 16-ms-Paketen). Exakter Wert (64 vs. 62,5) wird mit dem Messraten-Test bestimmt. Maximal möglich bei 9600 Baud: 73,85 Zeilen/s.
- Ruherauschen ±1–3 Rohwertstufen, 0 Fehlzeilen von 1 390.
- Nadel: `pos = trunc((zentrum − raw)·trunc(GAIN[s]/2)/757) − 2503`, Skala ±10 500, SET −2503 → **asymmetrisch**: bei Empfindlichkeit 40 ca. **185 Stufen nach links, 301 nach rechts** bis zum Rand.
- TA: `x = CLng(raw/2); t = trunc(x·61550/32768)+1170; b = trunc(t/256); TA = (trunc(b/2)+8)/20` → linear im Rohwert, 0,5–6,5, 1 TA ≈ 10 903 Stufen, sichtbare Anzeige 0,05 ≈ 545 Stufen.
- Im **Meter** erledigt: Messung, Empfindlichkeitsknopf, Körperbewegungs-Erkennung, Auto-SET (mit Verzögerung rechts), BD-Zähler. In der **Software**: Nadel, TA, Anzeige.

---

## 4. Mess-Assistent (in `index.html`, Knopf „Mess-Assistent“)

Nur mit echtem Meter (`st.mode === "live"`). Erfassung direkt im seriellen Empfangspfad: **jede Zeile wird unverändert gespeichert**, keine Glättung, keine Umrechnung; nicht lesbare Zeilen separat.

### 4.1 Modi
| Modus | Eingaben | Ergebnis |
|---|---|---|
| **Kennlinie** | Nennwiderstand, gemessener Widerstand, Multimeter angeschlossen ja/nein, Messspannung (V), Eingangswiderstand Multimeter (Ω), TA-Anzeige am Gerät, Einschwingzeit (Std. 10 s), Messdauer (Std. 30 s), Bemerkung | Statistik je Messpunkt; Knopf „↻ ohne/mit DMM“ wiederholt denselben Widerstand mit umgekehrtem Multimeterstatus |
| **Sprünge / Auflösung** | Grund- und Sprungwiderstand (nominal + gemessen), Empfindlichkeit am Gerät, Dauer (Std. 120 s); Marker per Knopf/Taste M | automatische Sprungerkennung, Δ Rohwert je Sprung, Ω pro Stufe, Anstiegszeit |
| **Messraten-Test** | Dauer (Std. 10 min), angeklemmter Widerstand | Zeilen/s über die Gesamtdauer, Lücken > 100 ms, Fehlzeilen |

### 4.2 Statistik (nur auf den Original-Rohwerten)
`n, mean, median, std (Stichprobe, n−1), min, max, p2p = max−min, driftPerMin` (Kleinste-Quadrate-Steigung Rohwert über Zeit), `durationS, rateHz = (n−1)/Dauer`, vorkommende SS-Felder und Flag-Werte, letztes BD-Feld, Anzahl O-Zeilen, `taFromMean` (Original-TA-Formel auf gerundetem Mittelwert).

### 4.3 Sprungerkennung (nur Auswertung; Daten bleiben unverändert)
Fenster W = 24 Werte, Lücke G = 6. Rauschen σ aus den ersten 24 Werten, Schwelle = max(3, 6σ). Gleitend: Median vor [i−W−G, i−G] vs. nach [i+G, i+G+W]; bei |Δ| ≥ Schwelle wird der exakte Übergang als erster Wert jenseits der Mitte beider Pegel bestimmt, Pegel dort neu berechnet, Anstieg = Werte von 10 % bis 90 % innerhalb ±G, danach weiter ab Übergang + W + G + 1. Ausgabe: Mittel Δ abwärts/aufwärts, Std Δ, Stufen/Ω, Ω/Stufe, mittlere Anstiegswerte.
Getestet mit simuliertem Meter (64 Hz, 2 Zeilen pro Paket, Rauschen ±1, 37-Stufen-Sprünge mit 4-Stufen-Rampe): 8/8 Sprünge, Δ = 37,0, Anstieg ≈ 3 Werte.

### 4.4 Exportformate
**JSON** (`format: "mindwalker-measurement", version: 1`): `created, device{version, model}, app{url, userAgent}, points[]`. Jeder Punkt: `id, kind (curve|step|rate), started (ISO), Metadaten (nominal, measured, dmm, voltage, dmmInputOhm, taDevice, note, sensAtStart, rawAtStart bzw. baseNominal, baseReal, stepNominal, stepReal, sensDevice bzw. resistor), settleS, durationSetS, stats{…}, errors[[t_ms, line]], marks[t_ms], sampleFields, samples[[t_ms, line, type, raw, ss_field, flags, bd_field]]`, bei Sprüngen `stepAnalysis{…, steps[]}`, bei Rate `rateAnalysis{…}`.
`t_ms` = Ankunft im Browser seit Messbeginn (nach Einschwingzeit), auf µs gerundet.

**CSV Zusammenfassung** (Semikolon, deutsches Komma, UTF-8 mit BOM): `id; art; start; nenn_ohm; gemessen_ohm; dmm_angeschlossen; dmm_eingangswiderstand_ohm; spannung_v; ta_geraet; ta_berechnet_aus_mittel; einschwingzeit_s; messdauer_s; anzahl; mittel_raw; median_raw; std_raw; min_raw; max_raw; spitze_spitze_raw; drift_raw_pro_min; rate_hz; ss_felder; flag_werte; bd_feld_letzter; o_zeilen; fehlzeilen; sprung_grund_ohm; sprung_ohm; spruenge_ab; spruenge_auf; delta_ab_mittel; delta_auf_mittel; std_delta; stufen_pro_ohm; ohm_pro_stufe; anstieg_10_90_werte; bemerkung`

**CSV Einzelwerte**: `messung_id; art; t_ms_seit_start; zeile_original; typ; raw; ss_feld; empf_index; flags; bd_feld; marker` (Fehlzeilen mit typ = FEHLER).

---

## 5. Einkaufsliste (Kurzfassung, Details in MESSUNG.md)

- **Präzisionswiderstände** Metallschicht 0,1 %, ≤ 25 ppm/K (Mouser: Vishay Dale CMF55/RN55D, Yageo MFP; RS: Arcol MRA0207 ±15 ppm/K). Stufe 1: 1,00 k · 4,99 k · 10,0 k · 12,4 k (+100 Ω = 12,5 k) · 49,9 k. Stufe 2: 100 · 499 · 1,50 k · 2,00 k · 2,49 k · 3,01 k · 4,02 k · 4,87 k · 5,11 k · 6,04 k · 7,50 k · 12,1 k · 12,7 k · 15,0 k · 20,0 k · 24,9 k · 30,1 k · 40,2 k · 75,0 k · 100 k · 150 k · 221 k · 475 k · 1,00 M (E96/E192-Werte; der tatsächlich gemessene Wert wird erfasst).
- **Kleine Widerstände** 1 · 2,2 · 4,7 · 10 · 22 · 47 · 100 · 220 · 470 Ω (1 %, Sortiment).
- **Multimeter** ≥ 10 MΩ, ≤ 0,1 mV: UNI-T UT61E+ (220-mV-Bereich 0,01 mV, ±(0,05 % + 5)).
- 6,35-mm-Mono-Klinkenstecker mit Schraubanschluss, Steckbrett, Krokodilklemmen, WAGO 221, Reedkontakt (Schließer) + Neodym-Magnet.
- Kosten: 45–65 € ohne Multimeter; komplett ca. 140–195 €.

---

## 6. Bisherige Abstimmung Claude ↔ ChatGPT

| Punkt | Stand |
|---|---|
| Asymmetrischer Nadelweg ab SET | ChatGPT hat Claudes Fehler gefunden → korrigiert |
| 0,69 Ω/Stufe | nur Mittelwert TA 2–3; Kennlinie offen |
| 24-Bit-ΔΣ-ADC (z. B. ADS1220), ratiometrisch | Konsens; Endauswahl nach Messung |
| 16-Bit-ADC | mit naheliegender Spannungsteilerschaltung zu grob (Formulierung präzisiert) |
| Widerstandsgenauigkeit | Konsens 0,1 %; Original und Nachbau an **denselben** Widerständen → Absoluttoleranz hebt sich für die Gleichwertigkeit auf, Stabilität zählt |
| Labortechnik (Keysight, Oszilloskop) | nicht für den Start nötig; Oszilloskop nur für „DC oder Pulse?“ (Makerspace/USB-Oszi) |
| Akkulaufzeit wie Original | keine Anforderung |
| Bluetooth + Batterie, Strombegrenzung an beiden Elektroden, Einzelfehlerbetrachtung (IEC 60601-1 als Orientierung) | Konsens |
| Platinenfotos | optional, nur zerstörungsfrei; Schaltung nicht kopieren |

---

## 7. Nächste Schritte

1. Besitzer bestellt Teile (Stufe 1 + kleine Widerstände + Verbindungsmaterial; Multimeter falls nötig).
2. **Erste Messrunde:** Kennlinie offen, 1 k, 4,99 k, 10 k, 12,5 k, 49,9 k – je mit und ohne Multimeter inkl. Spannung; Messraten-Test 10 min; Sprünge 12,4 k + 100 Ω.
3. Export (JSON + beide CSV) an ChatGPT und Claude.
4. Auswertung: Messprinzip (Leerlaufspannung, Innenwiderstand, DC/Puls), Kennlinienmodell, lokale Auflösung, Rauschen → Auswahl der Analogschaltung.
5. Danach Stufe 2, Körperbewegung, Auto-SET, BD-Zähler.

Offene Fragen an den Prüfer:
- Sind Exportformat und Statistik für die Auswertung vollständig, oder fehlen Felder?
- Ist die Sprungerkennung (4.3) geeignet, oder sollen Rohdaten ausschließlich offline ausgewertet werden?
- Welche zusätzlichen Messpunkte sind für die Unterscheidung der Kennlinienmodelle am aussagekräftigsten?
