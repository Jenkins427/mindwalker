## 1) Ergebnis

- Fotos können die Analogarchitektur erheblich eingrenzen und bei lesbaren Bauteilbezeichnungen den verwendeten ADC eindeutig identifizieren.
- Die Schlussfolgerung „24-Bit-Delta-Sigma ist erforderlich“ in `TECHNIK-UEBERGABE.md`, Abschnitt 6, ist technisch bislang nicht ausreichend begründet.
- Weder kontinuierliche Gleichstrommessung noch ratiometrische Arbeitsweise, Widerstandskalibrierung oder tatsächliche ADC-Abtastrate sind allein durch Bauteilidentifikation bewiesen.
- Die geplante Messrunde A–G bleibt erforderlich.

## 2) Begründung mit überprüfbaren Argumenten

**Checkliste zur Platinenanalyse**

| Bereich | Entscheidende Fotobefunde |
|---|---|
| Messprinzip | Leiterbahnen von beiden Kontakten der 6,3-mm-Buchse verfolgen. Festwiderstand zur Versorgung spricht für Spannungsteiler, OPV mit Rückkopplung über Messwiderstand für geregelte Stromquelle. Vier Widerstandsarme mit Differenzabgriff sprechen für Brücke. |
| Referenz | Referenz-IC, Präzisionswiderstände und Verbindungen zu ADC-REF± identifizieren. Ratiometrie ist belastbar belegt, wenn Erregung und ADC-Referenz nachweislich proportional derselben Quelle folgen. |
| ADC | Vollständiger Aufdruck, Herstellerlogo, Pinzahl, Gehäuse, Pin-1-Markierung, Referenz- und Signalleitungen. Anschließend Datenblattabgleich. Auch integrierten MCU-ADC berücksichtigen. |
| Filter | RC-Glieder vor ADC und in OPV-Rückkopplungen, aktive Filter, Kondensatoren zwischen beiden Eingängen. Bei bekanntem einfachem RC-Glied gilt \(f_c=1/(2\pi RC)\). |
| Elektroden | Serienwiderstände beider Leitungen, Schutzdioden, Analogschalter, Transistoren, mögliche Polaritätsumkehr, Verbindung zur Schaltungsmasse, Schaltkontakte der Buchse. |
| Steuerung | MCU-Typ, Quarz, Verbindung des Empfindlichkeitsknopfs zur MCU oder Analogstufe, digitale Potentiometer. |
| Versorgung | Batteriepfad, Spannungsregler, Ladungspumpe, Spulen, USB-Versorgung, mögliche Isolation und Masseverbindungen. FT232R allein belegt keine galvanische Trennung. |

**Gegenprüfung der Annahmen**

- **16-Bit-Rohwert:** Übertragungsbreite und ADC-Auflösung sind unabhängig. Ein 24-Bit-ADC kann skalierte 16-Bit-Werte liefern, ein kleinerer ADC durch Mittelung zusätzliche nutzbare Auflösung erreichen.
- **Ratiometrisch:** Gemeinsame Versorgung allein genügt als Nachweis nicht. Entscheidend ist das Verhältnis \(U_\mathrm{Signal}/U_\mathrm{Ref}\).
- **24 Bit erforderlich:** 62,5 µV gegenüber angenommenen 35 µV/Stufe ergeben Faktor 1,79. Bereits zweifache Analogverstärkung ergäbe rechnerisch 31,25 µV/eingangsbezogenem Schritt, sofern Aussteuerbereich und Rauschen passen. Das widerlegt die allgemeine Notwendigkeit aus diesem Vergleich.
- **DC:** Analogschalter können auf Umpolung oder gepulste Erregung hinweisen. Auch eine MCU kann die Erregung direkt schalten.
- **5 kΩ / 12,5 kΩ:** Gleichlautende Widerstandswerte auf der Platine wären kein Kalibriernachweis.
- **64 Hz:** Gemessen sind Ausgaberaten. Quarzfrequenz und ADC-Datenblatt erlauben Plausibilitätsprüfung, keine Bestimmung der programmierten Abtastrate.

## 3) Risiken/offene Punkte

- Verdeckte Leiterbahnen, Innenlagen, mehrdeutige SMD-Kürzel und unbeschriftete Keramikkondensatoren begrenzen die Aussagekraft.
- Ein separater Präzisionsreferenz-IC widerlegt Ratiometrie keineswegs.
- Fehlender externer ADC lässt auch zeitbasierte Widerstandsmessung mittels RC-Ladezeit offen.
- Lokale Auflösung, effektive Bitzahl, Digitalfilter und Messstrom bleiben experimentell zu bestimmen.

## 4) Empfehlung für den nächsten praktischen Schritt

- **Öffnen:** USB, Kabel und Batterien entfernen. Schraubenpositionen dokumentieren. Gehäusehälften langsam trennen, auf kurze Leitungen achten. Bei Widerstand stoppen. Keine Knöpfe abziehen, Trimmer drehen, Platine aushebeln oder Bauteile entfernen.
- **Fotos:** Beide zugänglichen Seiten vollständig senkrecht aufnehmen, Lineal daneben auf gleicher Höhe. Zusätzlich überlappende Nahaufnahmen aller ICs und Buchsenanschlüsse. Diffuses Licht, wechselndes Streiflicht für Aufdrucke, kein Digitalzoom. Originaldateien vor dem Schließen vergrößert kontrollieren.
- **Danach:** B–D priorisieren. Lastspannung und \(I_\mathrm{Last}=U/R\) auswerten, Multimeterbelastung berücksichtigen, TA-Anker überprüfen. Kurzschluss ausschließlich nach Freigabe.
- **Anschließend:** Empfindlichkeit, Sprungantwort mit Negativkontrollen und Langzeitdrift messen.
- **Unverzichtbar vor Hardwarefestlegung:** Geliehenes Oszilloskop mit geeigneter differentieller Messung, offen und bei 12,5 kΩ, ergänzend 5 kΩ. Polarität, Pulse, Spitzenwerte und Restwelligkeit erfassen. Ausschließlich künstliche Widerstandslasten.