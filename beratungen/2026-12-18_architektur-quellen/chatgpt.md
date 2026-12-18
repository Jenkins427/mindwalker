### (a) Brückenkompensation B gegen direkten Teiler C

- **C ist voraussichtlich einfacher. Ein Kostenvorteil von B ist nicht belegt.** Für einen absoluten Rohwert entfällt bei C die Rekonstruktion aus DAC-Offset und verstärktem Restwert.
- Annahme Hilton-Modell mit \(R_i=21{,}25\,kΩ\). Bei maximal 50 µA auch im Kurzschluss gilt \(U_\mathrm{exc}\le1{,}0625\,V\). Mit 1,0 V ergeben sich 47,1 µA und **16,5 µV je Rohwertstufe** (1 V / 60 611). Die 35 µV aus §6 gelten unter diesen Annahmen nicht.
- Bei 1 V nutzbarer ADC-Spanne beträgt die ideale Quantisierung für 12/16/18 Bit jeweils 244/15,3/3,81 µV. Ein 12-Bit-ADC benötigt mindestens 15-fache Verstärkung mit nachgeführtem Offset. Ein passend ausgesteuerter 18-Bit-ADC könnte bereits direkt genügen.
- B benötigt zusätzlich DAC-Linearität, Offsetkalibrierung, Verstärkungsstabilität und sprungfreie Bereichswechsel. Ein DAC-Fehler von 50 µV entspricht bereits **3 Rohwertstufen**.
- C eliminiert ratiometrisch die Erregerspannungsdrift. Bei \(R=R_i\) verursacht ein Serienwiderstand mit 10 ppm/K über 10 K rund **1,52 Stufen** Drift. Auch Eingangsleckstrom beachten (1 nA × 21,25 kΩ = 21,25 µV).
- ADS1220 konkret erst nach Prüfung von Referenzspannungsbereich, Gleichtaktbereich, Datenrate und effektivem Gesamtrauschen bewerten. 24 nominelle Bit garantieren nichts.

### (b) Unterscheidbarkeit

- **Hilton-Prüfung Punkt 4 ist teilweise falsch.** Eine klassische spannungsgespeiste Brücke besitzt am Messarm dieselbe Thévenin-Ersatzquelle wie ein Teiler. Der zweite Brückenarm bleibt bei hochohmigem Differenzverstärker außen unsichtbar.
- **Entscheidende Messung:** Gleichzeitig Klemmenspannung und absoluten Rohwert über künstlichen Widerstandslasten aufnehmen. \(I=U/R\) berechnen und \(U=U_0-R_i I\) anpassen.
- Zusätzlich Rohwert gegen Klemmenspannung auf Linearität prüfen. Lastsprünge und langsame Auf-/Abwärtsrampen auf Nachregelung, Hysterese, Quantisierungssprünge und Einschwingzeiten untersuchen.
- Gleiche äußere Übertragungsfunktion und Dynamik lassen die interne Architektur offen. Dann entscheidet die Platinenanalyse.

**Votum:** C als bevorzugte Vergleichsarchitektur untersuchen. Hardwareentscheidung zurückstellen.