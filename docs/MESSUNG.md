# Vermessung des mindwalker 2A – Einkaufsliste und Anleitung

Stand: 17.12.2026, App-Version 2026-12-17-r5 (nach Gegenprüfung Nr. 4 von ChatGPT und den Testvorschlägen von Google Antigravity).

Ziel: das Original-Meter mit Ersatzwiderständen elektrisch charakterisieren, als Vorlage für einen messtechnisch gleichwertigen Nachbau. Die Akkulaufzeit darf abweichen. **Analogschaltung und ADC werden erst nach Auswertung der Messdaten festgelegt – vorher keine Analog-Hardware bestellen.**

> **Sicherheit**
> - Alle Messungen **ausschließlich an künstlichen Widerstandslasten**, **keine Person** an den Dosen.
> - Eine normale USB-Verbindung führt **auch Masse**. Der Mac ist über USB **nicht** galvanisch vom Meter getrennt; eine Trennung darf ohne Nachweis nicht vorausgesetzt werden. Meter mit Batterien betreiben, Mac möglichst im Akkubetrieb.
> - **Kurzschluss** erst messen, nachdem die Quelle charakterisiert ist (Leerlaufspannung, Innenwiderstand aus mehreren Lastmessungen).
> - Für den späteren Nachbau bleiben Batteriebetrieb, Bluetooth, unabhängige Strombegrenzung an beiden Elektroden, Einzelfehlerbetrachtung und eine hardwareseitige Sperre des Messbetriebs während des Ladens Pflicht.

---

## 1. Einkaufsliste

Preise: grobe Richtwerte inkl. MwSt., Stand Dezember 2026, bitte beim Händler prüfen.

### 1.1 Präzisionswiderstände – Metallschicht, bedrahtet (0207), 0,1 %, möglichst ≤ 25 ppm/K

Präzisionswiderstände gibt es in den Normreihen E96/E192, daher z. B. 4,99 kΩ statt 5 kΩ. Der Mess-Assistent speichert den **tatsächlich gemessenen** Wert und eine **Widerstands-ID**, damit derselbe physische Widerstand später am Nachbau wiederverwendet werden kann.

**Erweiterte Stufe 1 (bestellen):**

| Wert | Stück | Zweck |
|---|---|---|
| 499 Ω | 1 | unterer Bereich |
| 1,00 kΩ | 2 | unterer Bereich |
| 2,49 kΩ | 1 | Kennlinienmodell |
| 4,99 kΩ | 2 | TA-2-Umgebung (+ 10 Ω = 5,00 kΩ) |
| 7,50 kΩ | 1 | Kennlinienmodell |
| 10,0 kΩ | 2 | Mitte |
| 12,4 kΩ | 2 | TA-3-Umgebung (+ 100 Ω = 12,5 kΩ), Grundwiderstand für Sprünge |
| 20,0 kΩ | 1 | Kennlinienmodell |
| 24,9 kΩ | 1 | Kennlinienmodell |
| 49,9 kΩ | 1 | oberer Bereich |
| 100 kΩ | 1 | oberer Bereich |
| 1,00 MΩ | 1 | Grenzbereich |
| **10 Ω, 0,1 %** | 2 | 4,99 k + 10 Ω = 5 000 Ω; Präzisionssprung |
| **100 Ω, 0,1 %** | 2 | 12,4 k + 100 Ω = 12 500 Ω; Präzisionssprung |

**Stufe 2 (bei geringen Versandmehrkosten gleich mitbestellen):** 100 Ω · 1,50 k · 2,00 k · 3,01 k · 4,02 k · 4,87 k · 5,11 k · 6,04 k · 12,1 k · 12,7 k · 15,0 k · 30,1 k · 40,2 k · 75,0 k · 150 k · 221 k · 475 k.

Bezugsquellen:
- **Mouser (mouser.de)**: Einzelstücke, z. B. Vishay Dale CMF55 / RN55D oder Yageo MFP; Filter „Toleranz 0,1 %“, „TK 25 ppm/°C“, „Through Hole“. Ca. 0,60–1,50 € pro Stück, versandkostenfrei ab ca. 50 €.
- **RS Components (de.rs-online.com)**: z. B. Arcol MRA0207, 0,1 %, ±15 ppm/K, 5er-Packs ca. 4 €.
- **Reichelt / Conrad**: Suche „Metallschichtwiderstand 0,1 %“.

### 1.2 Kleine Sprungwiderstände

1 · 2,2 · 4,7 · 10 · 22 · 47 · 100 · 220 · 470 Ω, Metallschicht 1 % (Sortiment E12/E24, ca. 8–15 €). Der tatsächliche Wert wird gemessen. Die kleinsten Sprünge dienen zunächst nur der Untersuchung der **Nachweisbarkeit**.

### 1.3 Multimeter

Anforderung: ≥ 10 MΩ Eingangswiderstand, ≤ 0,1 mV Auflösung, Widerstandsmessung.

**Stand 18.12.2026: Start mit dem vorhandenen AstroAI AM33B** (2 000 Digits, 2-V-Bereich 1 mV, Eingangswiderstand **10 MΩ** DC/AC laut Herstelleranleitung S. 20). Reicht für U₀/Ri auf wenige Prozent und für Widerstands-IDs; UT61E+/UT161E (≈ 100 €) erst, falls die Auswertung mehr Genauigkeit verlangt.

**Empfehlung für später: UNI-T UT61E+** (22 000 Digits, 220-mV-Bereich mit 0,01 mV, ±(0,05 % + 5)), ca. 70–100 €.
**Wichtig:** Laut UT61+-Handbuch ist der Eingangswiderstand **bereichsabhängig**: **DC mV ca. 1 GΩ**, übrige DC-Spannungsbereiche **ca. 10 MΩ**. Bei 12,5 kΩ Last verfälschen 10 MΩ die Messung um ca. 15,6 Ω, 1 GΩ nur um ca. 0,16 Ω. Deshalb:
- Messbereich **manuell fest** einstellen (nicht Auto-Range),
- Bereich und Eingangswiderstand im Mess-Assistenten eintragen (Vorschlag: DC mV → 1 000 000 000 Ω, DC V → 10 000 000 Ω; überschreibbar, keine automatische Annahme eines exakten Werts),
- jeden Widerstand **mit und ohne** angeschlossenes Multimeter messen.

### 1.4 Verbindungsmaterial und Zubehör

| Teil | Stück | ca. Preis |
|---|---|---|
| 6,35-mm-**Mono**-Klinkenstecker mit Schraubanschluss | 2 | 10–16 € |
| Steckbrett + Steckbrücken | 1 | 6–10 € |
| Messleitungen mit Krokodilklemmen | 4 | 5–8 € |
| Verbindungsklemmen (z. B. WAGO 221) | 1 Pack | 5–7 € |
| **Reedkontakte**, Schließer, geringer Kontaktwiderstand | 3 | 3–10 € |
| kleine Neodym-Magnete | 2 | 2–4 € |
| mechanischer Kippschalter mit Signalkontakten (Vergleich zum Reed) | 1 | 2–4 € |
| frische AA-Batterien (für das Meter) | 4 | 3–5 € |
| Raumthermometer (optional) | 1 | 5–10 € |

**Nicht kaufen:** Oszilloskop (für den Anfang Makerspace oder Leihgerät), ADC-Platinen oder sonstige Analog-Hardware.

### 1.5 Gesamtkosten (Richtwerte)

| Paket | ca. Kosten |
|---|---|
| Erweiterte Stufe 1 + kleine Widerstände + Zubehör (Multimeter vorhanden) | 70–100 € |
| zusätzlich Stufe 2 | + 20–30 € |
| zusätzlich Multimeter UT61E+ | + 70–100 € |
| **Alles** | **ca. 160–230 €** |

---

## 2. Aufbau

```
Meter-Dosenbuchse (6,35 mm)  ── Klinkenstecker mit Schraubanschluss
   Spitze ──┬─────────────────────────────────┐
            │                                 │
   [Testwiderstand auf dem Steckbrett]        │      Multimeter (DC mV, Bereich fest)
            │                                 │      parallel zum Testwiderstand
   Schaft ──┴─────────────────────────────────┘

Sprungmessung:  Spitze ── Grundwiderstand ──┬── Sprungwiderstand ──┬── Schaft
                                            └──── Reedkontakt ─────┘   (Magnet schließt)
```

- **Gemessener Widerstand**: jeden Widerstand vorher **ausgebaut** mit dem Multimeter messen und mit einer **ID** beschriften (z. B. Klebeetikett „R12k4-A“).
- Kurze Leitungen, während der Aufnahme nichts berühren.

---

## 3. Ablauf mit dem Mess-Assistenten

### 3.0 Reihenfolge der ersten Messrunde (Gegenprüfung Nr. 4)
| Schritt | Inhalt |
|---|---|
| A | 10 min aufwärmen. Kurze Testmessung bei 10 kΩ, JSON + CSV exportieren, Browser neu laden und prüfen, dass die Messung wieder da ist. |
| B | **Messraten-Test** vorziehen: 10 min bei 12,5 kΩ (12,4 k + 100 Ω), ohne Multimeter. |
| C | Erste Charakterisierung der Quelle, **absteigend**: offen · 100 k · 49,9 k · 24,9 k · 12,5 k · 10 k · 5 k (4,99 k + 10 Ω) · 2,49 k · 1 k · 499 Ω – je **mit und ohne** Multimeter. |
| D | Vollständige Kennlinie auf- und absteigend; alle 5–6 Messpunkte **denselben physischen 12,5-kΩ-Referenzwiderstand** (gleiche ID) wiederholen. |
| E | Empfindlichkeitsreihe 1/2/5/10/20/40/1 (Rohwerte ohne DMM, Spannung ergänzend mit DMM). |
| F | **Sprünge mit Negativkontrollen** (Gegenprüfung Nr. 5), geführter Ablauf mit Variation **und Zufallspause** (Standard): F1 Negativkontrolle bei 3 s · F2 100 Ω bei 3 s · F3 Negativkontrolle bei 4 s · F4 100 Ω bei 4 s · F5 10 Ω bei 3 s · F6 10 Ω bei 4 s · F7 1 Ω bei 3 s · F8 1 Ω bei 4 s · F9 1 Ω bei 5 s. Die 100-Ω-Reihe zusätzlich bei Empfindlichkeit 40 wiederholen. **Negativkontrolle:** Widerstandslast unverändert, alle Signale laufen lassen, Reedkontakt **nicht** betätigen; erwartet „keine statistisch auffällige Änderung“. Kleine Sprünge erst bewerten, wenn Sprunghöhe und Vorzeichen bei beiden Intervallen reproduzierbar sind. |
| G | 30 min Drift bei 12,5 kΩ, später an einem anderen Tag wiederholen. |

Alle Versuche nur mit künstlichen Widerstandslasten. Oszilloskopmessung vor der endgültigen Festlegung der Analogschaltung.

Für die erste Runde: nur **ein** Browser-Tab, Browser im **Vordergrund**, während der Messreihe keine fremden Sitzungen importieren, **nach jeder Phase** JSON und beide CSV exportieren. Fall 63 (Browser im Hintergrund) separat testen. Priorität der Auswertung: zuerst B, C und D (Zeilenrate, Grundrauschen, Leerlauf- und Lastspannungen, Quellenmodell, Widerstandskennlinie), danach Sprungantwort und Rauschanalyse.

> **Stand 18.12.2026:** Phasen A–C zuerst am **geschlossenen** Gerät (sie dienen zugleich als Vorher-Referenz), dann Platinenanalyse nach `docs/PLATINENANALYSE.md`, danach Nachher-Vergleich am selben Widerstand und die übrigen Phasen. Keine Hardwareentscheidungen bis zur Auswertung von A–F.
>
> **Vorhersagen für Phase C:** Rohwert- und TA-Vorhersagen der Hilton-Kurve (Teiler mit Ri = 21 250 Ω) neben den Modellen A–C stehen in [`beratungen/2026-12-18_architektur-quellen/hilton-pruefung.md`](../beratungen/2026-12-18_architektur-quellen/hilton-pruefung.md). Besonders unterscheidend: offener Eingang (Hilton ≈ 65 260 statt Anschlag 65 535), Kurzschluss zuletzt (Hilton ≈ 4 650 statt 0) und das aus **Leerlauf- und Lastspannung mit DMM** bestimmte Ri – das ist von der Software-Formel unabhängig. Klemmenspannung und Rohwert **gleichzeitig** erfassen; den DMM-Eingangswiderstand einrechnen (10 MΩ verschiebt den Leerlauf-Rohwert nach Hilton um ≈ 129 Stufen – daher „mit und ohne DMM“). Zusätzlich im **DMM-AC-Bereich** prüfen, ob Wechselanteile da sind (Hinweis auf Pulsbetrieb; sicher erst mit Oszilloskop).

Web-App in Chrome → „Mit Meter verbinden“ → **„Mess-Assistent“**. Meter mit frischen Batterien einschalten, **10 Minuten** warmlaufen lassen, oben unter **„Messbedingungen“** Batteriespannung, Temperatur, Aufwärmzeit, Auto-SET-Zustand, Körperbewegungs-Stufe und Multimeter-Modell eintragen.

### 3.1 Kennlinie (Messung 1 + 2)
1. **Offen**: Last „offen“ wählen (kein Nennwert), Multimeter „ja“, Bereich DC V (Leerlaufspannung kann > 220 mV sein), Spannung eintragen → aufnehmen. Danach „↻ ohne DMM“ → aufnehmen.
2. Für jeden Widerstand der erweiterten Stufe 1 (aufsteigend, danach absteigend wiederholen):
   Last „Widerstand“, ID, Nenn- und gemessenen Wert, TA-Anzeige am Gerät; Multimeter „ja“, **Messbereich fest** (möglichst DC mV), Eingangswiderstand prüfen, Spannung eintragen → aufnehmen; dann „↻ ohne DMM“ (übernimmt ID, Bereich, Eingangswiderstand und Zeiten; Spannung/TA neu ablesen) → aufnehmen.
3. **Kurzschluss** (Last „Kurzschluss“) erst ganz am Schluss und nur, wenn die Auswertung der vorherigen Punkte das freigibt.

Voreinstellung: 10 s Einschwingzeit, 30 s Messdauer (≈ 1 900 Werte). **Rauschen und Drift**: 12,4 k + 100 Ω mit 1 800 s (30 min) Messdauer.

### 3.2 Empfindlichkeitsreihe (Messung 13)
12,4 k + 100 Ω angeschlossen, Messdauer 60 s, je ein Messpunkt bei Empfindlichkeit **1, 2, 5, 10, 20, 40 und wieder 1** (Feld „Empfindlichkeit am Gerät“ ausfüllen). Vergleich von Mittelwert, Std, Spitze-Spitze, Spannung und Rate zeigt, ob der Knopf nur die Nadelverstärkung oder auch Messung/Filter beeinflusst.

### 3.3 Sprünge / lokale Auflösung (Messung 4)
1. Grund 12,4 kΩ, Sprung 100 Ω (0,1 %), Reedkontakt parallel zum Sprungwiderstand. IDs, gemessene Werte und – falls gemessen – den **Kontaktwiderstand** des Reedkontakts eintragen. Unbekannter Kontaktwiderstand wird **nicht** als 0 Ω behandelt (Warnung im Ergebnis).
   Effektiver Sprung: ΔR = Rs − Rs·Rk/(Rs + Rk) (z. B. Rk = 0,1 Ω: 100 Ω → 99,900 Ω; 1 Ω → 0,909 Ω).
2. **Geführter Ablauf** (Standard): 15 s Ruhe, 20 Zyklen schließen/öffnen, 15 s Ruhe, ca. **150 s**. Die Schaltabstände werden standardmäßig **zufällig zwischen 0,8 und 1,2 × 3 s variiert**, damit eine periodische Störung nicht im Takt der Schaltvorgänge einrastet. Die App zeigt groß „JETZT SCHLIESSEN“ / „JETZT ÖFFNEN“ mit Countdown und Signalton. Gespeichert werden der **geplante** Zeitpunkt und der **tatsächliche Signalzeitpunkt**; der physische Schaltzeitpunkt bleibt unbekannt.
3. Ergebnis zweifach:
   - **synchron, paarweise (Hauptauswertung)**: je Zyklus Mittelwert des geschlossenen Plateaus [T+0,4·I, …) und des folgenden offenen Plateaus, D = offen − geschlossen; **kein Messwert wird in zwei Zyklen benutzt**. Sprunghöhe = Mittel(D), Standardfehler = max(s(D)/√N, Newey-West), t-Verteilung, 95 %-Konfidenzintervall, p-Wert. Bewertung: **„statistisch auffällige Änderung“** bei p < 0,01, sonst „keine statistisch auffällige Änderung“; zusätzlich driftkorrigierte Schätzung (offenes Plateau gegen Mittel der umgebenden geschlossenen) – widersprechen sich beide, lautet das Ergebnis **„unsicher (Drift)“**. Instabile Plateaus (Bediener zu spät, Prellen) werden verworfen und gemeldet; unter 3 gültigen Zyklen „nicht auswertbar“. Das Ergebnis zeigt eine **wiederholt nachweisbare mittlere Änderung**, nicht die Auflösung eines Einzelwerts.
   - **automatisch** (nur größere Sprünge; Schwelle = max(3, 6σ) Stufen): Δ je Richtung, Ω/Stufe, Median der Anstiegszeit (10/90 % über je zwei aufeinanderfolgende Werte), erwartete/erkannte/geeignete Sprünge, Warnungen.
   Ein automatisch nicht erkannter Sprung bedeutet **nicht**, dass das Original ihn nicht auflöst.
   **Bekannte Grenze:** Eine periodische Störung mit einer Periode in der Größenordnung des Schaltabstands kann auch mit variierten Abständen gelegentlich als Änderung erscheinen (Simulation: 4,8 % Fehlalarme bei 0,5 Hz und 1,5 Stufen Amplitude, gegenüber 100 % bei festem Takt). Deshalb gehört die **Negativkontrolle (Schritt F)** zu jeder Sprungreihe.
4. Wiederholen mit 470, 220, 47, 22, 10, 4,7, 2,2 und 1 Ω, außerdem einmal mit dem Kippschalter statt Reed.
5. Freier Ablauf (ohne Führung): Messdauer Standard 150 s; bei jedem Schalten Taste **M** drücken. Unregelmäßige Markerabstände (vergessener oder doppelter Marker) werden gemeldet; bei deutlichen Sprüngen wird die Richtung schließen/öffnen aus den Daten bestimmt, sonst abwechselnd angenommen.

### 3.4 Messraten-Test
Festen Widerstand anklemmen, 10 Minuten, Gerät nicht berühren → mittlere Zeilen/s (50 oder 64? Beobachtung 18.12.2026: ≈ 50). Browser-Zeitstempel erfassen nur die Ankunft; interne ADC-Rate und Latenz sind daraus nicht ableitbar.

### 3.5 Empfindlichkeitsknopf (Messung 8)
„Diagnose“ öffnen und den Knopf langsam drehen, oder eine freie Sprungaufnahme ohne Magnet starten und dabei drehen – die Einzelwerte-CSV enthält das SS-Feld jeder Zeile. Ungerade SS-Werte oder Werte über 0x7E werden als Protokollauffälligkeit gezählt (`ss_auffaellig`).

### 3.6 Spätere Oszilloskopmessung
Vor der endgültigen Festlegung der Analogschaltung: Signalform, Polarität, Pulsfrequenz/-breite, Spitzenamplitude und Restwelligkeit an der Dosenbuchse (offen und bei 12,5 kΩ). Eine stabile DC-Anzeige des Multimeters beweist keine kontinuierliche Gleichspannung. Oszilloskop für den Anfang nicht kaufen.

### 3.7 Export
Reiter „Daten & Export“: **Alles als JSON** (Format v2, vollständig), **Zusammenfassung als CSV**, **Alle Einzelwerte als CSV**. Jede Messung wird nach Abschluss einzeln im Browser gespeichert, laufende Aufnahmen alle 30 s zwischengespeichert; der Speicherstatus steht oben rechts. Trotzdem nach jeder Messrunde exportieren.

---

## 4. Kennlinienmodelle für die spätere Auswertung

Unter der **unbestätigten** Annahme TA 2 = 5 000 Ω und TA 3 = 12 500 Ω (Gegenprüfung Nr. 3):

| Modell | Formel |
|---|---|
| A linear | TA = 2 + (R − 5000)/7500 |
| B logarithmisch | TA = 2 + ln(R/5000)/ln(2,5) |
| C Leitwert | TA = 2 + (1/5000 − 1/R)/(1/5000 − 1/12500) |
| D Spannungsteiler | f(R) = R/(R + Ri); TA = 2 + (f(R) − f(5000))/(f(12500) − f(5000)) |

Besonders unterscheidende Messpunkte: 2,49 k · 7,50 k · 20,0 k · 24,9 k · 49,9 k · 100 k · 1 M. Anpassung an den **Plateau-Mittelwerten der Rohwerte** (die TA-Anzeige ist zu grob), Parameter wie Ri aus den Daten bestimmen, einige Punkte zur unabhängigen Validierung zurückhalten, Modellfehler in Rohwertstufen angeben.

---

## 5. Was die App speichert

- Jede Zeile des Meters **unverändert** mit fortlaufender Empfangsnummer (`rx_index`) und Ankunftszeit (`t_ms`), dazu die Felder ohne Umrechnung: Typ, Rohwert, SS-Feld, Flags, BD-Feld.
- Strikte Prüfung jeder Zeile (`^[PO][0-9A-Fa-f]{11}$`); nicht passende Zeilen werden unverändert als **Fehlzeilen** gespeichert.
- Zeilen mit Steuerzeichen oder Überlänge werden als Fehlzeilen gespeichert (Steuerzeichen als `\xHH` sichtbar, Überlänge gekürzt mit „…“).
- Lücken gültiger Daten > 1 s; Abschlussgrund je Messung (`completed`, `stopped-manually`, `aborted-saved`, `connection-lost`, `no-valid-data`, `recovered`) und **unabhängig davon eine Qualitätsbewertung** (gültige Werte, Fehlzeilen, Anteil gültig, „verwendbar“ ja/nein mit Begründung). Eine Messung ohne gültige Werte ist nie „verwendbar“.
- Alle Messbedingungen, Geräte- und Sitzungsdaten werden **beim Start** festgehalten (auch bei späterer Wiederherstellung unverändert); `recoveredAt` getrennt vom Ende der Daten.
- Speichern: Messung, Sitzungsdaten und Löschen der Zwischensicherung in **einer** Transaktion; bei Fehler bleibt die Zwischensicherung erhalten, der Fehler bleibt sichtbar, JSON-Export möglich.
- Der Mess-Assistent kann nur in **einem** Browser-Tab messen (gemeinsamer Speicher).
- Keine Glättung, keine Nadelberechnung, kein Auto-SET der App in den Messdaten.
