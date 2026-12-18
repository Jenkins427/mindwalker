## 1. Bewertung des Entwurfs

Die Richtung von r8 stimmt. Systemschrift, reduzierte Uhr, schlankere Nadel und dezentes Graphenraster passen zu [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography) und [Fluent 2](https://fluent2.microsoft.design/typography).

Mein wichtigster Einwand: **Der Empfindlichkeitsring erzeugt ein zweites analoges Instrument, das mit der eigentlichen Nadel konkurriert.** Auch die durchgängigen Versalien und die farbige Teams-Fläche lassen das Gerät weiterhin etwas technisch-altmodisch wirken.

## 2. Acht konkrete Änderungen

Die folgenden Maße sind eigene Designempfehlungen, keine verbindlichen Plattformvorgaben.

| Element | Empfehlung und Begründung |
|---|---|
| **1. Typografie** | Systemschrift beibehalten. Beschriftungen „Tonarm“, „Empfindlichkeit“, „Body Down“ in normaler Schreibweise, Gewicht 500, mindestens 13–14 px. Ruhiger und leichter erfassbar. |
| **2. Tonarm** | Dominanter Zahlenwert, Gewicht 600. Größenverhältnis TA zu Body Down zu Empfindlichkeit **1 : 0,65 : 0,65**. Tabellarische Ziffern über HTML-Overlay mit `tabular-nums` oder feste Ziffernpositionen im Canvas. Verhindert optisches Springen. |
| **3. Nadel** | Verjüngung beibehalten, Schatten entfernen. Bei 400 px Skalenradius etwa 5 px Basis, 2 px Spitze. Hell `#D70015`, dunkel `#FF6961`. Klare Kontur verbessert die Positionswahrnehmung. |
| **4. Empfindlichkeit** | Zahl mit Beschriftung darüber, darunter optional ein 4 px hoher, abgerundeter Balken. Zeigt die relative Einstellposition platzsparend. |
| **5. Body Down** | Mit Empfindlichkeit auf gemeinsamer Grundlinie ausrichten. Deaktiviert „Aus“ anzeigen. Die bisherige Transparenz kann wie ein schlecht lesbarer Messwert wirken. |
| **6. Graph** | 2 px Kurve, 1 px Raster bei 8 % Deckkraft, SET-Linie bei 25 %, Flächenfüllung höchstens 5 %. Zeitachse mit relativen Angaben wie „−30 s“. Endpunkt exakt auf der Kurve platzieren. |
| **7. Flächen** | Teams ebenfalls mit neutralweißem Instrumentenhintergrund, Petrol `#2F7A72` ausschließlich als Akzent. Einheitlicher Außenabstand 16–24 px, Kartenradius 12–16 px. |
| **8. Status** | Kleine neutrale Statusanzeige mit Symbol und Text. Warnungen dunkelrot `#B42318` auf heller Fläche. Weiß auf dem bisherigen `#FF3B30` erreicht nur etwa 3,55:1 Kontrast. |

## 3. Ausdrücklich vermeiden

- Zusätzliche Nadelanimationen, Federbewegungen oder kosmetische Messwertglättung.
- Glasoptik, Leuchteffekte, pulsierende Punkte und separate Karten für jeden Messwert.
- Ausschließlich farbliche Zustandsunterscheidung.
- Unbegrenztes Verkleinern der Schrift neben dem Videobild. [WCAG-Kontrast](https://www.w3.org/WAI/WCAG22/quickref/) beachten, insbesondere bei kleinen Beschriftungen.

**Priorität:** Nadel zuerst, TA danach, alle übrigen Informationen visuell zurücknehmen. Die Fernlesbarkeit aus 2–3 Metern muss praktisch geprüft werden. Meine Bewertung basiert auf der Codeanalyse.