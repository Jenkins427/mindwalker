ZUSTIMMUNG MIT AUFLAGEN

Der Vorschlag (Variante C als Labor-Arbeitshypothese, ≈ 17 µV/Stufe statt 35 µV, externe Software-Kalibrierung, keine Bestellung vor Messdaten) ist fachlich fundiert. Die Rechnungen in Punkt 3 und 4 (1,06 V / 21,25 kΩ → 16,2–17,5 µV/Stufe; 100 ppm/K → ≈ 1,5 Stufen; 1 nA × 21,25 kΩ → ≈ 1,3 Stufen) stimmen.

Auflagen und Fehler:
- **Punkte 2, 7, 10 (Regelkonflikt):** Das Verwerfen von Varianten und der Platinenanalyse widerspricht der Projektregel („keine Hardwareentscheidung vor Auswertung der Platinenanalyse und der Messdaten“). Bis Phase C–F darf C nur Arbeitshypothese sein.
- **Punkte 2, 6 (Offset/Puls):** `kurz ≈ 4 650` statt 0 bildet ein einfacher geerdeter Teiler ohne Fußpunktwiderstand oder Offset nicht ab. Zudem mittelt ein DMM Pulse heraus – Phase C per Oszilloskop/AC-Test absichern.
- **Punkte 4, 8 (Schutz/Leckstrom):** Schutzglieder (z. B. Klemmdioden) können > 1 nA Leckstrom einbringen; zweipolige Begrenzung beeinflusst das Gleichtaktpotenzial. Leckbudget explizit prüfen.

Zu den Gegenargumenten:
- *Platinenanalyse:* Für Black-Box-Gleichwertigkeit verzichtbar, erfordert aber formale Regelanpassung.
- *Software-Ort:* Korrekt, dass Logik digital läuft; Aufteilung Gerät/App nach Messdaten festlegen.
- *Netzbrummen:* Kritisch! 64 Hz faltet 50 Hz auf 14 Hz und 60 Hz auf 4 Hz; typische ΔΣ-ADCs unterdrücken beide nur bei 20 SPS. Höher abtasten und digital filtern.
