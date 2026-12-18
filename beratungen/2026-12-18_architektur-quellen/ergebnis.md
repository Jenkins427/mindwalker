### Gemeinsame Entscheidung – mindwalker: Architektur nach Quellenrecherche (18.12.2026)

| Fragestellung | Claude | ChatGPT | Antigravity |
|---|---|---|---|
| Variante C als Arbeitshypothese geeignet | ja | ja, mit Auflagen | ja, mit Auflagen |
| Weitere Tests notwendig | ja, Messrunde A–F | ja, inkl. Fehlerbudget, Pulsbetrieb | ja, inkl. Oszilloskop/AC, Netzbrummen |
| Umsetzung (Hardware) jetzt empfohlen | nein, erst Messdaten | nein | nein |

Antwortstatus: Runde 1 und 2 alle `ok`. Runde 2: ChatGPT **ZUSTIMMUNG MIT AUFLAGEN**, Antigravity **ZUSTIMMUNG MIT AUFLAGEN**, Claude stimmt dem Vorschlag mit diesen Auflagen zu → **einstimmig mit Auflagen**.

**Gemeinsame Empfehlung**
- Zentrale Frage: Das physikalische Messprinzip ist einfach (Gleichstrom, ≈ 1 V, ≤ 50 µA, Körper in Reihe mit ≈ 20 kΩ). Anspruchsvoll ist allein, wie beim Original einen **absoluten 16-Bit-Rohwert** über TA 0,5–6,5 mit ±1–3 Stufen bei 64 Hz zu liefern. Die historischen Brücken mussten das nicht.
- **Variante C** (Teiler/passive Halbbrücke → ΔΣ-ADC mit externer Referenz, ratiometrisch → nRF52840, gleiche Datenzeilen) ist **Arbeitshypothese** für den Laborstart. B nur, wenn C das Rauschen nicht schafft. A ist als Produktweg verworfen (kein Datenstrom).
- Das Gerät bleibt geschlossen. Für Gleichwertigkeit, die über Rohwerte an denselben Widerständen definiert ist, ist das Öffnen voraussichtlich nicht nötig. Es wird nur bei Widersprüchen aus Phase C–F neu geprüft.

**Begründung (überprüft)**
- ≤ 50 µA auch im Kurzschluss bei Ri = 21,25 kΩ → U_exc ≤ 1,06 V → **≤ 17,5 µV je Rohwertstufe** (Obergrenze; bisher 35 µV in TECHNIK-UEBERGABE §6).
- 10 ppm/K am Serienwiderstand × 10 K ≈ 1,5 Stufen Drift bei R = Ri (nachgerechnet; Antigravity schrieb versehentlich 100 ppm/K).
- 1 nA Leckstrom ≈ 1,3 Stufen im Leerlauf, ≈ 0,5 Stufen bei 12,5 kΩ (mit Ri ∥ R).
- Brücke und Teiler haben an den Elektroden dieselbe Ersatzquelle und sind am geschlossenen Gerät nicht unterscheidbar.
- Eine 50-Hz-Störung erscheint bei 64 Hz Abtastung bei 14 Hz, eine 60-Hz-Störung bei 4 Hz. Die 50/60-Hz-Unterdrückung typischer ΔΣ-ADCs gilt meist nur bei 20 SPS.

**Auflagen**
1. Datenformat (16 Bit), effektive Auflösung und absolute Genauigkeit getrennt spezifizieren; „±1–3 Stufen“ statistisch definieren (Spitze-Spitze oder RMS, Dauer, Temperatur), bezogen auf den genutzten ADC-Bereich bei 64 Hz.
2. Gemeinsames **Fehlerbudget** (Rauschen, Drift, Leckstrom inkl. Schutzdioden, Nichtlinearität) vor der Chipwahl.
3. **Netzbrummen:** höher abtasten und digital filtern/dezimieren. Unterdrückung und Filterlatenz bei der tatsächlichen Ausgaberate vor der Chipwahl prüfen.
4. Phase C: Klemmenspannung (DMM) und Rohwert **gleichzeitig** erfassen. Den DMM-Eingangswiderstand einrechnen (10 MΩ im Leerlauf ≈ 129 Stufen nach Hilton). Messung „mit und ohne DMM“ bleibt. Linearität allein beweist keine Ratiometrie.
5. Pulsbetrieb ist mit dem DMM allein nicht ausschließbar: DMM-AC-Bereich als Hinweis, später Oszilloskop (im Batteriebetrieb).
6. Kurzschluss ≈ 4 650 statt 0 wäre ein Offset, den ein einfacher Teiler nicht zeigt. Als Messfrage aufnehmen, nicht vorwegnehmen.
7. Die bisherige Regel „keine Hardwareentscheidung vor der Platinenanalyse“ wird wegen der Besitzerentscheidung (Gerät bleibt geschlossen) ersetzt durch „**keine Hardwareentscheidung vor Auswertung von Messrunde A–F**“. Variante C bleibt bis dahin Arbeitshypothese.
8. Zuständigkeit festlegen: Auto-SET, Körperbewegung und BD-Zähler laufen in der Firmware des Nachbaus (wie beim Original im Gerät). Die genaue Aufteilung zwischen Gerät und App folgt nach den Messdaten.

**Annahmen**
- Behalten: DC (Hypothese), 5 k = TA 2 / 12,5 k = TA 3 (Hypothese), 64 Hz, gleiche Datenzeilen, Batterie + BLE, Black-Box-Gleichwertigkeit.
- Korrigieren: „24 Bit nötig“ → ≈ 17–18 Bit rauschfrei im genutzten Bereich; 35 µV → ≤ 17,5 µV/Stufe; Hilton-Formel = Hypothese D mit Vorhersagen, keine Bestätigung.
- Verwerfen: Variante A als Produkt; 12-Bit-ADC mit Bereichsumschaltung; Nadeldynamik aus historischen Bauplänen; Platinenanalyse als Voraussetzung.

**Kosten:** keine. Keine Bestellung außer den freigegebenen Widerständen und dem Multimeter.

**Restrisiken:** Das Original arbeitet gepulst oder mit Bereichsumschaltung (Phase C/F, ggf. Oszilloskop). Netzbrummen bei 64 Hz. Rechtsstatus von US 8,121,676 B2 / USRE45664E1: interne Mux-Kalibrierung nicht übernehmen, vor einem kommerziellen Kit fachkundig prüfen lassen.

**Nächster Schritt:** Sobald Widerstände und Multimeter da sind, führt der Besitzer Messrunde A–D (Schwerpunkt B und C) am geschlossenen Gerät durch und exportiert nach jeder Phase. Vorhersagen dazu: `hilton-pruefung.md`.

Protokoll: beratungen/2026-12-18_architektur-quellen/
