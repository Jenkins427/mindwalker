# Claude – eigene Position Runde 1 (vor Lesen der Expertenantworten), 18.12.2026

Grundlage: quellen.md, hilton-pruefung.md, uebergabe_chatgpt.md, TECHNIK-UEBERGABE §3.2/§5/§6, ENTSCHEIDUNGEN.

## Kernthese
Wir haben das **Messprinzip** nicht zu kompliziert gedacht, wohl aber die Frage „Brücke oder Teiler?“ überbewertet. Entscheidend ist eine Anforderung, die die historischen Geräte nicht hatten: **Das Original liefert einen absoluten 16-Bit-Rohwert über den ganzen TA-Bereich (0,5–6,5) mit ±1–3 Stufen Rauschen bei 64 Hz, und der Nachbau soll dieselben Datenzeilen senden** (Entscheidung 12/2026). Die historischen Brücken brauchten keinen ADC, weil das Messwerk nur die *Abweichung* vom manuell eingestellten TA zeigte. Das reicht für unser Ziel nicht.

## Rechnung (überprüfbar)
- Unter der Hilton-Hypothese: Rohwert ≈ 4 652 + 60 611 · R/(R+Ri). Bei einem Teiler an der Spannung U₀ ist die Spannung an R = U₀ · R/(R+Ri), also **eine Rohwertstufe = U₀/60 611**: 2,048 V → 33,8 µV; 1,0 V → 16,5 µV.
- Elektrodenstrom bei Kurzschluss = U₀/Ri: 2,048 V/21,25 kΩ = **96 µA**; für ≤ 50 µA (Wert aus US 2008/0139957) muss U₀ ≤ 1,06 V sein → Stufe ≈ 17,5 µV.
- Ein 12-Bit-ADC (z. B. MCU-intern) hat bei 1 V Referenz ≈ 244 µV/LSB = 14 Stufen; 16 Bit ohne Verstärkung ≈ 15–31 µV/LSB ≈ 1–2 Stufen, plus eigenes Rauschen → grenzwertig. Ein Delta-Sigma-ADC (ADS1220 o. ä.) mit ratiometrischer Referenz erreicht laut Datenblatt bei ≈ 90 SPS einige µV RMS → **unter 1 Stufe RMS**. (Zahlen aus UEBERGABE-KI; vor Festlegung am Datenblatt nachrechnen.)

## Wichtige Korrektur zur Fragestellung (Frage 1, 8)
Von den Elektroden aus gesehen ist jede lineare Gleichstrom-Brücke, deren einer Zweig der Körper ist, eine **Ersatzspannungsquelle U₀ mit Innenwiderstand Ri** (Thévenin) – genau wie ein Spannungsteiler. **Brücke und Teiler sind am geschlossenen Gerät elektrisch nicht unterscheidbar und für den Nachbau gleichwertig.** Der Unterschied liegt nur darin, *wo* der Grundwert abgezogen wird (analog vs. digital). Unterscheidbar sind am geschlossenen Gerät:
1. Thévenin-Quelle (U₀, Ri konstant) vs. **Konstantstrom** (U_last ∝ R) vs. **Wechsel-/Pulsbetrieb** (DMM-AC-Anteil, später Oszilloskop);
2. ob die Rohwertkurve zu R/(R+Ri) mit dem **elektrisch gemessenen Ri** passt (dann ratiometrische Teilermessung) oder eine Linearisierung/andere Kennlinie enthält;
3. Kurzschluss-/Leerlauf-Rohwert (Hilton: ≈ 4 650 / ≈ 65 260).

## Antworten auf die 10 Fragen (kurz)
1. Prinzip: Mathison, Hubbard, Briggs, Hilton = DC-Brücke + analoger Verstärker + Messwerk; 2008er Patent = DC-Teiler + 24-Bit-ADC + Mikrocontroller; Arduino = vermutlich Teiler + MCU-ADC (nicht belegt).
2. Gemeinsam: Gleichstrom, Körper in Reihe mit ≈ 20 kΩ-Größenordnung, Kalibrierung 5 k/12,5 k, Strom im µA-Bereich, TA = Grundwert, Nadel = verstärkte Abweichung.
3. Als **Referenz für Prinzip und Kalibrierpunkte**: Hilton index/Mk4 (Formel, Kalibrierablauf). Als **Architekturvorbild** passt das 2008er Patent am besten – aber **möglicherweise geschützt bis 17.06.2027** → nur nach rechtlicher Prüfung, sonst eigenständige Lösung.
4. Ja, prinzipiell: analoger Abgleich + Verstärkung + 12–18-Bit-ADC reicht für das *Nadelfenster*. Für den **absoluten 16-Bit-Rohwert** braucht der Abgleich dann aber einen stabilen, digital gesteuerten Offset (DAC) mit 16-Bit-Stabilität – das verlagert die Präzision nur in den DAC und macht Kalibrierung aufwendiger.
5. ADS1220 (oder gleichwertiger 24-Bit-ΔΣ mit externer Referenz) bleibt die **einfachste** Lösung: wenige Bauteile, ratiometrisch, Kosten ≈ 3–6 €. „24 Bit zwingend“ ist weiterhin nicht bewiesen; nötig ist ≈ 17 Bit rauschfrei über den Vollbereich.
6. Software: TA, Nadel, Empfindlichkeit, SET/Auto-SET, BD-Zähler, Körperbewegung, Filter, Kalibrierkorrektur (Ri, U₀, Offset) – alles. Analog bleiben nur Schutz/Strombegrenzung, Teiler, RC-Filter, ADC, Referenz.
7. Nadeldynamik: historische Geräte = Messwerkträgheit (Zehntelsekunden) + analoge Verstärkung; Hilton erhöhte für die Nadelgeschwindigkeit die Verstärkung. Für uns maßgeblich ist die **gemessene** Sprungantwort des Originals (Phase F), nicht die Messwerkmechanik.
8. Phase B–D mit DMM: U_offen, U_last bei 5 k/12,5 k/49,9 k/100 k (→ U₀, Ri, Linearität), Rohwert offen/kurz (Kurzschluss zuletzt), DMM-AC-Anteil; Fit der Rohwertkurve. Siehe hilton-pruefung.md.
9. Öffnen **voraussichtlich nicht nötig**: Gleichwertigkeit ist über Rohwerte an denselben Widerständen definiert (Black-Box). Öffnen nur, falls Phase C–F Widersprüche liefert (z. B. Pulsbetrieb, unerklärliche Filterung).
10. Entwurf: Batterie, galvanisch getrennt (Bluetooth), Strombegrenzung durch Serienwiderstand (einfehlersicher, ≤ 50 µA Kurzschluss), ratiometrischer Teiler mit Ri aus Messung, RC-Filter, ΔΣ-ADC, nRF52840, Firmware erzeugt dieselben Datenzeilen.

## Varianten
| | A analog (Hilton-artig) | B Brücke + Offset-DAC + Verstärker + ADC | C Teiler + 24-Bit-ΔΣ, ratiometrisch |
|---|---|---|---|
| Absoluter 16-Bit-Rohwert | **nein** (kein Datenstrom, Ziel verfehlt) | ja, wenn DAC 16-Bit-stabil | ja |
| Rauschen/Drift | gut, aber Messwerk/Poti-Drift | Drift von DAC, Verstärker, Referenz addiert sich | ratiometrisch hebt Referenzdrift weitgehend auf |
| Kalibrierung | Trimmer, manuell | mehrstufig (Offset, Verstärkung, DAC) | 2–3 Punkte in Software |
| Bauteile/Kosten | gering, aber Messwerk + Poti teuer | mittel | gering (ADC 3–6 €) |
| Einzelfehlersicherheit | Serienwiderstand nötig | wie C | wie B |
| Serien-Kit | ungeeignet (keine App) | aufwendiger | **am einfachsten** |

**Empfehlung Runde 1:** Variante C als Laborstart beibehalten (das ist faktisch die bisherige Linie), B nur, falls Messungen zeigen, dass C das Rauschen nicht erreicht. A als Referenz-/Lernschaltung verwerfen. Rechtsstatus US 8,121,676 vor jeder Festlegung klären lassen; unser Entwurf bleibt eigenständig. Nächster praktischer Schritt: Messrunde B–D am geschlossenen Gerät mit DMM, wenn die Widerstände da sind.

## Annahmen
- **Behalten:** DC-Messung (Hypothese bis Phase C), 5 k = TA 2 / 12,5 k = TA 3 (Hypothese), 64 Hz, Black-Box-Gleichwertigkeit, Batterie + Bluetooth.
- **Korrigieren:** „24 Bit nötig“ → „≈ 17 Bit rauschfrei über Vollbereich nötig, ΔΣ ist der einfachste Weg“. „Brücke vs. Teiler“ ist keine Unterscheidungsfrage am geschlossenen Gerät.
- **Verwerfen:** Platinenanalyse als Voraussetzung für Hardwareentscheidungen (ersetzt durch Phase B–D); Variante A als Produktweg.
