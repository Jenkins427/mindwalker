# Claude, Runde 1 (eigene Position, vor Befragung)
Entwurf r8 in index.html (Funktionen drawMeter, drawFanDial, drawCircularDial, drawTaperedNeedle, drawSensRing, drawClock, drawGraph; Paletten THEMES):
1. Typografie: Systemschrift (SF Pro auf Mac, Segoe UI auf Windows), Gewicht 600 statt fett; kleine Großbuchstaben-Beschriftungen in gedämpfter Farbe über den Werten („TONARM“, „BODY DOWN“, „EMPFINDL.“) – Muster aus macOS-Widgets / Windows-11-Karten.
2. Nadel: spitz zulaufend mit weichem Schatten statt Strich gleicher Breite; Skalenstriche mit runden Enden.
3. Empfindlichkeit: Ring-Anzeige (270°-Bogen, Akzentfarbe, Wert in der Mitte) statt nachgebildetem Drehknopf.
4. Status als Pille (Chip) unten mittig; Warnungen rot.
5. Graph: gleiche Kurve/Abbildung wie bisher; dazu leises Raster (alle 5/15/60 s), gestrichelte SET-Mittellinie, zarte Flächenfüllung zur Mittellinie, Punkt am aktuellen Ende.
6. Uhr: nur Striche und dünne runde Zeiger.
Offene Punkte für mich: Ziffern mit fester Breite (tabular) gehen im Canvas nicht direkt; Lesbarkeit aus 2–3 m Abstand; Farbsehschwäche (Nadel rot auf Grau); Bewegung (Nadel ruckelfrei, keine Animationen die ablenken).
