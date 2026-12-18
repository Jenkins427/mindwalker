# Prüfung der Hilton-Formel gegen unsere TA-Rekonstruktion (18.12.2026, Claude)

## 1. Hilton-Formel ist keine unabhängige Bestätigung
Hilton: TA = 0,941 + 5,559 · R/(R + 21 250). Das ist Modell D (Spannungsteiler, MESSUNG.md §4) mit festem Ri.
Die drei Kalibrierbedingungen TA 2 = 5 kΩ, TA 3 = 12,5 kΩ, TA 6,5 = offen bestimmen Ri zwingend:
(12 500 + Ri)/(5 000 + Ri) = 4,5/3,5 → **Ri = 21 250 Ω**, danach Steigung 5,559 und Achsenabschnitt 0,941.
Hilton kalibriert Mk4 genau so (6,5 ohne Last, 3,0 bei 12,5 kΩ). Die Formel folgt also aus dem Kalibrierverfahren und bestätigt nicht, dass das mindwalker so misst. Hinweis des Cloud-Claude: **bestätigt.**

## 2. Unsere Rekonstruktion
Aus TECHNIK-UEBERGABE §3.2 ohne Rundungen: TA = 1170/10240 + 0,4 + Rohwert · 61 550/(65 536 · 10 240)
= **0,51426 + 9,1717·10⁻⁵ · Rohwert**; TA(65535) = **6,525** (bestätigt ≈ 6,52).
Die angezeigte TA wird auf 0,05 **abgeschnitten**: z. B. 12,5 kΩ nach Hilton → Rohwert 27 101 → Anzeige **2,95**, nicht 3,0.

Die Software ist linear im Rohwert. Wie der Rohwert vom Widerstand abhängt, ist ungeklärt. Hilton als Hypothese für das mindwalker bedeutet:
**Rohwert ≈ 4 652 + 60 611 · R/(R + 21 250).**

## 3. Vorhersagen für Messrunde C (geschlossenes Gerät)
Rohwert und Anzeige nach Hilton, daneben die Modelle A–C (MESSUNG.md §4, TA-Werte) zur Unterscheidung.

| Last | Hilton TA | Hilton Rohwert | Anzeige | A linear | B log | C Leitwert |
|---|---|---|---|---|---|---|
| offen | 6,500 | 65 263 | 6,50 | ∞ | ∞ | 3,67 |
| 1 MΩ | 6,384 | 64 002 | 6,35 | 134,7 | 7,78 | 3,66 |
| 100 k | 5,526 | 54 641 | 5,50 | 14,67 | 5,27 | 3,58 |
| 49,9 k | 4,840 | 47 161 | 4,80 | 7,99 | 4,51 | 3,50 |
| 24,9 k | 3,940 | 37 355 | 3,90 | 4,65 | 3,75 | 3,33 |
| 20,0 k | 3,636 | 34 040 | 3,60 | 4,00 | 3,51 | 3,25 |
| 12,5 k | 3,000 | 27 101 | 2,95 | 3,00 | 3,00 | 3,00 |
| 10 k | 2,720 | 24 048 | 2,70 | 2,67 | 2,76 | 2,83 |
| 7,50 k | 2,391 | 20 464 | 2,35 | 2,33 | 2,44 | 2,56 |
| 5 k | 2,000 | 16 198 | 1,95 | 2,00 | 2,00 | 2,00 |
| 2,49 k | 1,524 | 11 010 | 1,50 | 1,67 | 1,24 | 0,32 |
| 1 k | 1,191 | 7 377 | 1,15 | 1,47 | 0,24 | −4,67 |
| 499 Ω | 1,069 | 6 043 | 1,05 | 1,40 | −0,52 | −13,0 |
| Kurzschluss | 0,941 | 4 653 | 0,90 | 1,33 | −∞ | +∞ |

Werte unter TA 0,5 oder über 6,5 sind in der Software nicht darstellbar (Rohwert am Anschlag 0 bzw. 65 535).

### Unterscheidende Beobachtungen
1. **Offener Eingang:** Hilton erwartet ≈ 65 260, knapp **unter** dem Anschlag. Rohwert genau 65 535 → Anschlag/Sättigung, Hilton-Kalibrierung trifft nicht exakt zu.
2. **Kurzschluss** (nur zuletzt, wie MESSUNG.md §3.1 verlangt): Hilton erwartet ≈ 4 650 (TA 0,9). Rohwert 0 → anderer Nullpunkt.
3. **Form der Kurve:** Ri frei aus den Plateau-Mittelwerten anpassen. Ri ≈ 21 kΩ stützt den Teiler mit Hilton-Kalibrierung; ein deutlich anderes Ri oder systematische Abweichungen an 2,49 k / 49,9 k / 100 k sprechen für ein anderes Prinzip.
4. **Leerlauf- und Lastspannung mit Multimeter** (Phase C, mit DMM): Bei einem Teiler an fester Spannung U gilt U_last = U_offen · R/(R + Ri). Daraus folgt Ri **unabhängig von der Software-Formel** – das ist die eigentliche unabhängige Prüfung. Am besten **gleichzeitig** Klemmenspannung und Rohwert aufnehmen, I = U/R berechnen und U = U₀ − Ri·I anpassen; Rohwert gegen U auf Linearität prüfen. Eine Konstantstromquelle verhält sich anders (U_last ∝ R).
   *Korrektur nach Runde 1 (ChatGPT):* Eine spannungsgespeiste **Brücke** hat von den Elektroden aus dieselbe Ersatzquelle (U₀, Ri) wie ein Teiler und ist daher am geschlossenen Gerät **nicht** von ihm unterscheidbar.

Bewertung von A/B/C gegen Hilton erfolgt erst mit Messdaten; die Tabelle ist eine Vorhersage, kein Ergebnis.
