ZUSTIMMUNG MIT AUFLAGEN

Der Vorschlag ist als Mess- und Entwicklungshypothese tragfähig.

- **1, 2, 10:** 16-Bit-Datenformat, effektive Auflösung und absolute Genauigkeit trennen. ±1–3 Stufen statistisch definieren (Spitze-Spitze, Beobachtungsdauer, Temperaturbereich). 17–18 rauschfreie Bit müssen sich auf den tatsächlich genutzten ADC-Bereich bei 64 Hz beziehen.
- **3:** 1,06 V ist eine Obergrenze. Aus der Hilton-Spanne von 60 610 Stufen folgen bei 1,06 V rund 17,49 µV/Stufe. Eine Untergrenze folgt daraus nicht.
- **4:** Leckstromfehler mit \(R_i\parallel R\) berechnen. 1,3 Stufen gelten im Leerlauf. Ein gemeinsames Fehlerbudget für Drift, Leckstrom, Rauschen und Nichtlinearität fehlt.
- **5, 6:** Linearität beweist keine Ratiometrie. DMM-Eingangswiderstand berücksichtigen. Bei angenommenen 10 MΩ verursacht er im Leerlauf rund 129 Stufen Abweichung. Pulsbetrieb lässt sich mit DMM allein nicht ausschließen.
- **7, 10:** Öffnen für funktionale Gleichwertigkeit entbehrlich. Die bestehende Voraussetzung der Platinenanalyse vor Hardwareentscheidungen ausdrücklich klären. C bleibt vorläufig.
- **8:** Firmware im Gerät löst den scheinbaren Widerspruch. Zuständigkeiten eindeutig festlegen.
- **2, 11:** Netzbrumm-Einwand berechtigt. 50/60-Hz-Unterdrückung und Filterlatenz bei tatsächlicher Ausgaberate vor Chipwahl prüfen. Messrunde freigeben.