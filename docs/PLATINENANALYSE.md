# Platinenanalyse mindwalker 2A – Foto-Anleitung und Checkliste

Stand 18.12.2026 · Beratung: `beratungen/2026-12-18_platinenanalyse-fotoplan/` · **Keine Hardwareentscheidungen aus diesem Dokument.**
Ziel: Messprinzip und Kenngrößen des Originals **verstehen** (Funktionsblöcke, Bauteiltypen). Kein vollständiger Schaltplan zum Nachbau, keine Firmware.

---

## 1. Foto-Anleitung für den Besitzer

### 1.1 Vorher (am geschlossenen Gerät)
> Stand 18.12.2026: Messrunde A–C aus `docs/MESSUNG.md` wird vorher am geschlossenen Gerät gemacht; sie ersetzt bzw. ergänzt die Vorher-Referenz unten (dieselben Batterien, derselbe beschriftete Widerstand). **Trimmer auf der Platine nicht berühren.**

1. **Vorher-Referenz** (zeigt später, dass das Öffnen nichts verändert hat):
   - **Mit denselben Batterien**, die nachher wieder eingesetzt werden (nicht vorher wechseln).
   - Gerät 10 min eingeschaltet lassen, dann in der Web-App mit dem Mess-Assistenten 2 min an **einem festen Widerstand** aufnehmen (z. B. 10 kΩ aus der Bestellung; Widerstand beschriften – derselbe wird nachher wieder benutzt). Empfindlichkeitsknopf auf eine notierte Stellung.
   - Zusätzlich 30 s offener Eingang, Versionsantwort, Empfindlichkeitsknopf einmal von ganz links nach ganz rechts drehen (Feld SS 00 … Maximum), TA- und BD-Anzeige am Gerät notieren.
   - Falls ein Multimeter da ist: Batteriespannung notieren.
   - JSON + CSV exportieren.
   - **Sind die Widerstände noch nicht geliefert: mit dem Öffnen warten**, bis sie da sind (eine Aufnahme nur am offenen Eingang ist als Referenz zu schwach, weil der Rohwert dort meist am Anschlag steht).
2. Gerät ausschalten, **Batterien entnehmen**, USB, Elektroden und Fußschalter abziehen, 30 s warten.
3. Gehäuse außen fotografieren (alle Seiten, Buchsen, Typenschild, Schrauben). **Siegel- oder Garantieaufkleber** über einer Schraube: nicht beschädigen, fotografieren und erst nach Rücksprache weitermachen.

### 1.2 Arbeitsplatz und ESD
- Holztisch, matte graue oder weiße Papierunterlage; kein Teppich, keine Woll- oder Fleecekleidung.
- Vor jedem Anfassen der Elektronik blankes geerdetes Metall berühren (Heizungsrohr). Platine nur an den Kanten halten.
- Schrauben nach Position getrennt ablegen (Eierkarton, beschriftet).

### 1.3 Öffnen – so
- Exakt passender Schraubendreher (meist Kreuz PH0/PH1; prüfen, ob Torx). Schrauben drehen sich leicht – sonst falsches Bit.
- **Versteckte Schrauben**: unter Gummifüßen, im Batteriefach, unter Etiketten. Nur an einer Ecke vorsichtig anheben, nicht abreißen.
- Schalen nur spaltbreit öffnen und hineinsehen: **kurze Litzen** zu Buchsen, Batteriefach, Knopf, LEDs? Erst dann weiter.
- Zum Trennen nur Kunststoff (alte Plastikkarte, Plektrum). **Klemmt es: aufhören**, nicht hebeln.
- Jeden Zwischenschritt fotografieren, Stecker vor dem Lösen fotografieren (Stecklage).
- Platine möglichst **eingebaut** fotografieren. Herausnehmen nur, wenn sie nach Lösen der Schrauben frei liegt und keine Leitung gespannt wird. Unterseite nur durch Ablöten erreichbar → **aufhören**, Sichtbares fotografieren, melden.

### 1.4 NICHT tun
- **Keine Trimmpotentiometer, Jumper oder Schalter verstellen**; Empfindlichkeitsknopf nicht abziehen (Kalibrierung!).
- Nichts löten, auslöten, abkratzen, biegen; keine Abschirmbleche, Kleber, Schutzlack, Vergussmasse oder **Aufkleber auf ICs** entfernen.
- Nicht reinigen (kein Alkohol oder Lösungsmittel – kann Aufdrucke anlösen; keine Druckluft aus der Dose).
- Nicht mit Metall hebeln, keine Gewalt an Clips, Flachbandkabel nicht unnötig abziehen.
- Nicht mit eingelegten Batterien oder angeschlossenem USB an der offenen Platine arbeiten.
- Keinen Programmer anschließen, keine Programmierpins berühren oder brücken, keine Firmware auslesen.
- Keine Messungen an der offenen Platine; **keine Person** an die Elektrodenbuchse anschließen.

### 1.5 Kamera, Licht, Schärfe, Maßstab
- Smartphone, **höchste Auflösung**, HDR/Porträtmodus aus, **Blitz aus**.
- Licht **diffus**: Tageslicht am Fenster (keine direkte Sonne) oder zwei Lampen schräg von links und rechts.
- **Streiflicht für IC-Aufdrucke**: Taschenlampe flach (15–30°) von der Seite; aus 2–3 Richtungen wiederholen – lasergravierte Schrift wird erst so lesbar.
- Kamera **parallel** zur Platine (Übersichten nicht schräg), auf Bücherstapel aufgelegt, **2-s-Selbstauslöser**. 2- bis 3-fach-Objektiv statt Digitalzoom; Mindestabstand einhalten (≈ 8–15 cm), zum Scharfstellen auf den Aufdruck tippen.
- **Lineal mit mm-Teilung in jedem Übersichtsbild**, auf Höhe der Platinenoberfläche.
- **Übertragung nur als Originaldatei** (Kabel/AirDrop, „Alle Fotodaten“/Original). **Nie über WhatsApp/Messenger** – Kompression zerstört Aufdrucke.
- **Vor dem Schließen** jedes Bild am Mac auf 100 % vergrößern: Jede IC-Zeile lesbar? Sonst wiederholen.

### 1.6 Aufnahmeliste
| Nr. | Aufnahme | Zweck |
|---|---|---|
| A1–A6 | Gehäuse außen, alle Seiten, Buchsen, Typenschild, Schrauben | Zustand, Zuordnung |
| B1 | Öffnungsspalt mit Kabelführung | Zusammenbau |
| B2 | geöffnet, Platine eingebaut, von oben | Lage, Abschirmung |
| B3 | Stecker/Kabel zu Batteriefach, Buchsen, Knopf, LEDs, Anzeige | Verbindungen |
| C1 / C2 | Oberseite / Unterseite gesamt, senkrecht, mit Lineal | Übersicht, Leiterbahnen |
| C3 | je Seite 4–6 überlappende Teilbilder (≈ 30 % Überlappung) | hohe Auflösung |
| D | **jedes IC einzeln**, Aufdruck lesbar, Pin-1-Markierung sichtbar, 2–3 Streiflichtrichtungen | Typbestimmung |
| E1 | Quarz/Resonator mit Frequenzaufdruck | Takt |
| E2 | kleine 3–6-polige Bauteile (SOT-23 u. ä.) mit Aufdruckcode | Regler, Referenz, Transistoren |
| E3 | Spulen, Elkos (Wert/Spannung), Batteriezuleitung | Versorgung |
| E4 | bedrahtete Widerstände, Farbringe lesbar (aus zwei Winkeln) | Präzisions-/Referenzwiderstände |
| E5 | Trimmer (mit Stellung), Relais, Analogschalter, Optokoppler, Schutzdioden | Messprinzip, Kalibrierung |
| F1 | 6,3-mm-Elektrodenbuchse beidseitig inkl. **Schaltkontakte**, Leiterbahnen bis zum ersten IC | Elektrodenbeschaltung |
| F2 | 3,5-mm-Buchse, Empfindlichkeitsknopf (Potentiometer, Drehgeber oder Stufenschalter?), LEDs, Anzeige | Bedienelemente |
| F3 | USB-Bereich: FTDI und alles zwischen FTDI und Mikrocontroller | galvanische Trennung? |
| G1 | Platinenbeschriftung: Name, Version, Datum, Bestückungsdruck (R12, C5 …), Testpunkte, Programmierstecker | Revision |
| G2 | Schrägansichten 45° (Bauteilhöhen, verdeckte Bauteile) | Vollständigkeit |
| G3 | optional Durchlicht: Taschenlampe hinter der Platine (nur dünne, zweilagige Platine) | Leiterbahnverlauf |

**Ablage:** Ordner `fotos/JJJJ-MM-TT/` im Projekt, Dateiname mit Nummer, z. B. `D03_U2_streiflicht-links.jpg`. Der Ordner `fotos/` ist in `.gitignore` eingetragen: **Fotos kommen nicht automatisch ins öffentliche GitHub-Repository**; ob sie veröffentlicht werden, entscheidet der Besitzer.

### 1.7 Zusammenbau und Nachher-Prüfung
- Umgekehrte Reihenfolge anhand der Fotos B1–B3; nichts einklemmen; Schrauben in Kunststoffgewinde erst rückwärts drehen, bis sie einrasten, dann **handfest**.
- Dieselben Batterien, 10 min warmlaufen, **dieselbe Referenzaufnahme** wie in 1.1 (derselbe Widerstand, dieselbe Knopfstellung). Erwartung: 0 Fehlzeilen, ≈ 64 Zeilen/s, gleiches Rohwertniveau und Rauschen, gleicher SS-Bereich, LEDs und Anzeige wie vorher. Abweichungen sofort melden, bevor die Messrunde beginnt.

---

## 2. Checkliste: Was auf der Platine identifiziert werden soll
Für jeden Fund: Bezeichner (U1, R12 …), Aufdruck, Gehäuse, vermutete Funktion, Sicherheit (**sicher / wahrscheinlich / offen**). Typische Fehlschlüsse sind jeweils genannt.

| Block | Was suchen | Vorsicht |
|---|---|---|
| **Mikrocontroller** | Typ/Familie, interner ADC (Bits), Quarzfrequenz, Programmierstecker (nur erfassen) | Quarzfrequenz macht 64 Hz nur plausibel, beweist die Abtastrate nicht |
| **ADC** | externer Wandler (Typ, Bits, Bauart, Referenz- und Signaleingänge, SPI/I²C) oder MCU-intern; ohne ADC auch **Zeitmessung über RC-Ladezeit** möglich | 16-Bit-Rohwert ≠ Wandlerauflösung (Skalierung, Mittelung) |
| **Referenz** | Referenz-IC, Z-Diode, Betriebsspannung; Verbindung zu ADC-REF± und zur Erregung; Präzisionswiderstände | Ratiometrisch nur, wenn Erregung und ADC-Referenz nachweislich derselben Quelle folgen; ein Referenz-IC schließt Ratiometrie nicht aus |
| **Messprinzip** | Leiterbahnen von **beiden** Buchsenkontakten verfolgen: Festwiderstand zur Versorgung (Teiler), OPV mit Messwiderstand in Rückkopplung (Stromquelle), vier Arme mit Differenzabgriff (Brücke), Transimpedanz; interner Kalibrierwiderstand mit Umschalter | gleiche Widerstandswerte (z. B. 5 k / 12,5 k) sind kein Kalibriernachweis |
| **Umpolung / Puls** | Analogschalter, H-Brücke, Transistoren, Koppelkondensatoren in Reihe zur Elektrode, direkte MCU-Pins an der Erregung | nur Hinweis; Beweis nur mit Oszilloskop |
| **Verstärker** | OPV/Instrumentenverstärker (Typ, z. B. nullpunktdriftarm), Stufen, Verstärkungswiderstände; SET-Nachführung analog (DAC/PWM + RC, digitales Poti) oder rein digital | |
| **Filter** | RC-Glieder vor dem ADC (f = 1/(2πRC)), Kondensator zwischen den Eingängen, aktive Filter, Ferrite | unbeschriftete Keramik-C: Wert unbekannt; Digitalfilter unsichtbar |
| **Versorgung** | 2×AA → Aufwärtswandler (Spule + IC), LDO, Ladungspumpe (negative Spannung), getrennte Analog-/Digitalversorgung, Verpolschutz, Batterieteiler zum MCU | |
| **Elektrodenbeschaltung** | Serienwiderstände beider Leitungen (begrenzen den Strom → Obergrenze für den späteren Kurzschlusstest), Schutzdioden/TVS, C nach Masse, Bezug zur Schaltungsmasse, Schaltkontakte der Buchse | |
| **USB** | FT232R bestätigen; Versorgung aus USB 5 V oder Batterie; Digitalisolator/Optokoppler zwischen FTDI und MCU | FT232R allein belegt keine Trennung |
| **Bedienung/Anzeige** | Empfindlichkeit: Poti am ADC, Drehgeber, Stufenschalter oder digitales Poti; LED-Treiber; BD-Anzeige und Treiber | |
| **Layout** | Lagenzahl, Masseflächen, Guard-Ring um den Eingang, Abschirmung, Trennung analog/digital | Innenlagen unsichtbar |

---

## 3. Welche Annahmen die Fotos prüfen können
| Annahme (Quelle) | Fotos können … |
|---|---|
| USB über FTDI FT232R (gemessen) | **bestätigen**; galvanische Trennung nur **plausibilisieren** (verdeckte Leiterbahnen, Innenlagen) |
| 2×AA-Versorgung (Handbuch) | **bestätigen**, Reglertopologie zeigen |
| Rohwert 16 Bit = Wandlerauflösung? (Code) | **stützen oder widerlegen** (Wandlertyp); effektive Auflösung nur per Messung |
| „Nachbau braucht 24-Bit-Delta-Sigma“ (TECHNIK-UEBERGABE §6, abgeleitet) | **Hypothese, nicht belegt**: 62,5 µV / 35 µV = 1,79 – schon zweifache Verstärkung vor einem 16-Bit-Wandler käme rechnerisch darunter. Fotos zeigen, wie das Original es löst; entschieden wird erst nach Rausch-/Kennlinienmessung |
| Ratiometrische Messung (abgeleitet) | nur Hinweise (Referenzverschaltung); auch Messungen bei verschiedenen Batteriespannungen beweisen es nicht eindeutig (eine stabilisierte, nicht ratiometrische Schaltung liefert ebenfalls konstante Werte) |
| Rauschen ±1–3 Stufen (gemessen) | erklären (Wandler, Filter), nicht prüfen |
| 64 Zeilen/s (gemessen) | Plausibilität (Quarz, Wandler-Datenrate), keine Bestimmung der programmierten Abtastrate |
| DC-Messspannung (offen) | nur Hinweise; Beweis nur Oszilloskop |
| TA 2 = 5 kΩ, TA 3 = 12,5 kΩ (Industriestandard, nicht bestätigt) | nicht prüfbar; nur Kennlinienmessung |
| Kennlinie Rohwert ↔ Widerstand, TA-Formel am Gerät | nicht prüfbar; Schaltungsform liefert nur Modellhinweis |
| Körperbewegung, Auto-SET, BD-Zähler im Gerät (Handbuch) | nur Hinweis: fehlende sichtbare Spezialhardware beweist keine Firmware-Umsetzung (MCU-interne Peripherie ist unsichtbar); Regeln nur per Messung |
| Empfindlichkeitsknopf liefert Index (gemessen) | Art des Bedienelements zeigen |
| Leerlaufspannung / Kurzschlussstrom (offen, Kurzschluss zuletzt) | **Obergrenzen abschätzen** (Serienwiderstand, Versorgung) → Sicherheit der späteren Messung |
| Hardwarestand „1.0“ (Versionsantwort) | Platinenrevision zeigen |

---

## 4. Externe Messungen danach (voraussichtlich; nur künstliche Widerstandslasten)
1. **Messrunde A–G** (MESSUNG.md 3.0) bleibt vollständig; Priorität B–D: Rate, Leerlauf-/Lastspannungen mit Lastberechnung I = U/R (Multimeterbelastung beachten), Quellenmodell, Kennlinie mit 0,1-%-Widerständen; dann Empfindlichkeitsreihe, Sprünge mit Negativkontrollen, 30-min-Drift. Kurzschluss zuletzt und nur nach Freigabe (Obergrenze aus den Fotos).
2. **Oszilloskop** (geliehen/Makerspace) an der Elektrodenbuchse, offen und bei 12,5 kΩ, ergänzend 5 kΩ: Signalform, Polarität, Frequenz/Pulsbreite, Spitzenwert, Restwelligkeit. **Gerät dabei nur mit Batterie, USB abgezogen** (sonst Masseschleife über Oszilloskop und Computer); Tastkopfmasse nur an einen definierten Buchsenkontakt oder differentiell messen. Pflicht vor der endgültigen Analogwahl.
3. **Versorgungsabhängigkeit**: Kennwerte mit frischen und schwachen Batterien (einstellbares Netzteil nur bei Bedarf, Kosten) → Hinweis auf geregelte/ratiometrische Messung (kein eindeutiger Beweis).
4. **Aufwärmverhalten**: 30 min ab Einschalten am festen Widerstand.
5. **TA-Formel zeitgleich** bestätigen (Gerätanzeige ↔ App).
6. **Firmware-Regeln** (Körperbewegung b1–b3, Auto-SET, BD-Zähler) mit schaltbaren Widerständen/Rampen.
7. **Polarität** der Elektroden (Multimeter, DC).

Gestrichen (Runde 2): Widerstand mit parallelem Kondensator – nicht eindeutig (DC/Puls) und außerhalb der Regel „nur Widerstandslasten“.

Messungen an der **offenen** Platine (Testpunkte, Versorgungsspannungen) sind nicht Teil dieses Schritts; nur nach eigener Beratung, falls die Fotos Fragen offen lassen.
