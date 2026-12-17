# Claude – eigene Position Runde 1 (vor Kenntnis der Expertenantworten)

Geschrieben 18.12.2026, bevor `chatgpt.md` / `antigravity.md` gelesen wurden. Lag während Runde 1 außerhalb des Repositorys, damit die Experten unbeeinflusst antworten.

## 1. Ergebnis in Kürze
Die Fotos können die **Bauteile und Funktionsblöcke** zuverlässig zeigen (Mikrocontroller, ADC, Referenz, Versorgung, USB-Trennung, Eingangsschutz), aber **keine Werte im Betrieb** (Messspannung, Strom, Signalform, Kennlinie, Firmware-Algorithmen). Wichtigste Fragen an die Platine: Wird intern mit einem 24-Bit-Wandler oder mit einem MCU-ADC + Verstärkung gemessen? Gibt es eine eigene Spannungsreferenz oder ist die Messung ratiometrisch? DC oder umgepolt/gepulst (Analogschalter, Koppelkondensatoren)? Ist USB galvanisch getrennt? Die Fotos ersetzen die geplante Messrunde nicht, sie **schärfen** sie (z. B. Abschätzung des Kurzschlussstroms aus dem Serienwiderstand, bevor wir kurzschließen).

## 2. Foto-Anleitung (Entwurf)

### 2.1 Vor dem Öffnen
- Wenn Widerstände/Multimeter schon da sind: **Vorher-Referenz**: 2 min Aufnahme an einem festen Widerstand (z. B. 10 k) und Leerlaufspannung mit DMM notieren. Nach dem Zusammenbau dasselbe → zeigt, dass das Öffnen nichts verändert hat. Sonst: wenigstens Versionsantwort und Ruherauschen vorher/nachher.
- Batterien entnehmen, USB, Elektroden und Fußschalter abziehen.
- Gehäuse außen: alle 6 Seiten, Typenschild/Seriennummer, Schrauben, Aufkleber. **Garantie-/Siegelaufkleber**: nicht beschädigen → erst fotografieren und Besitzer entscheidet.
- ESD: vorher Heizkörper/geerdetes Metall anfassen, kein Teppich, keine Wolle/Fleece; Platine nur am Rand anfassen.
- Arbeitsplatz: helle, matte Unterlage (graues/weißes Papier), Schälchen oder Eierkarton für Schrauben, nach Position beschriftet.

### 2.2 Öffnen – erlaubt
- Passender Schraubendreher (meist Kreuz PH0/PH1, ggf. Torx); Schrauben suchen auch unter Gummifüßen und Etiketten (nur an einer Ecke anheben, nicht abreißen).
- Klebende/geclipste Halbschalen nur mit Kunststoffhebel (Plektrum, Spudger) lösen.
- Jeden Zwischenschritt fotografieren (Lage von Kabeln, Steckern, Batteriekontakten, Abschirmblech).
- Platine nur herausnehmen, wenn sie **nach Lösen der Schrauben frei** ist und keine Leitung gespannt wird. Ist die Unterseite nur nach Ablöten zugänglich: **aufhören**, Sichtbares fotografieren, melden.

### 2.3 NICHT tun
- Nicht mit eingelegten Batterien oder angeschlossenem USB an der offenen Platine arbeiten.
- **Keine Trimmpotentiometer, Drehknöpfe oder Jumper verstellen** (Kalibrierung!). Empfindlichkeitsknopf vorher fotografieren und nicht verdrehen.
- Nichts ablöten, keine Bauteile, Abschirmbleche, Kleber, Schutzlack oder Vergussmasse entfernen; nicht kratzen.
- **Keine Aufkleber auf ICs entfernen** (oft Firmware-Version); nur fotografieren.
- Keinen Programmer/Adapter an Programmierstecker anschließen, keine Firmware auslesen (Projektregel).
- Nicht mit Metallwerkzeug hebeln; keine Gewalt bei Clips; Flachbandkabel/Steckverbinder nicht unnötig abziehen.
- Nicht reinigen (kein Alkohol, keine Druckluft aus der Dose – Kondensat/Statik).
- Keine Messungen an der offenen Platine in diesem Schritt.

### 2.4 Kamera und Licht
- Smartphone, **höchste Auflösung, Originaldateien** (Übertragung per Kabel/AirDrop, nicht über Messenger – Kompression zerstört Aufdrucke).
- Licht: hell und **diffus** (Tageslicht am Fenster ohne direkte Sonne oder zwei Lampen von links und rechts schräg); **kein Blitz** (Spiegelung auf IC-Gehäusen).
- Für IC-Aufdrucke zusätzlich **Streiflicht**: Lampe/Taschenlampe flach von der Seite → lasergravierte Schrift wird lesbar; aus 2–3 Richtungen wiederholen.
- Kamera **parallel** zur Platine (keine Schrägperspektive bei Übersichtsbildern), ruhig auflegen (Bücherstapel/Stativ), 2- bis 3-fach-Objektiv statt Digitalzoom, etwa 10–15 cm Abstand für Nahaufnahmen, auf den Aufdruck tippen zum Scharfstellen; Selbstauslöser/Timer gegen Verwackeln.
- **Maßstab**: Lineal mit mm-Teilung in **jedem** Übersichtsbild, auf Höhe der Platine.
- Kontrolle sofort: Bild am Bildschirm auf 100 % vergrößern – ist jede IC-Zeile lesbar? Sonst wiederholen.

### 2.5 Aufnahmeliste
| Nr. | Aufnahme | Zweck |
|---|---|---|
| A1–A6 | Gehäuse außen, alle Seiten, Buchsen, Typenschild | Zustand, Zuordnung |
| B1 | geöffnet, Platine noch eingebaut, von oben | Lage, Kabel, Abschirmung |
| B2 | Steckverbinder/Kabel zu Batteriefach, Buchsen, Knopf, LEDs, Anzeige | Verbindungen |
| C1 | Oberseite gesamt, frontal, mit Lineal | Übersicht |
| C2 | Unterseite gesamt, frontal, mit Lineal | Übersicht, Leiterbahnen |
| C3 | Oberseite und Unterseite in 4–6 überlappenden Teilbildern (≈ 30 % Überlappung) | hohe Auflösung |
| D | jedes IC einzeln, Aufdruck lesbar, Pin-1-Markierung sichtbar, 2–3 Lichtrichtungen | Typbestimmung |
| E1 | Quarz/Resonator (Frequenzaufdruck) | Takt, 64-Hz-Ableitung |
| E2 | kleine 3–6-polige Bauteile (SOT-23 o. ä.) mit Aufdruckcode | Regler, Referenz, Transistoren |
| E3 | Spulen, Elkos (Wert/Spannung), Batteriezuleitung | Versorgung |
| E4 | bedrahtete Widerstände: Farbringe lesbar (auch Rückseite drehen ist nicht nötig – Foto aus zwei Winkeln) | Präzisions-/Referenzwiderstände |
| E5 | Trimmer, Relais, Analogschalter, Optokoppler, Schutzdioden | Messprinzip, Kalibrierung |
| F1 | 6,3-mm-Elektrodenbuchse: Umgebung beidseitig, Leiterbahnen bis zum ersten IC | Elektrodenbeschaltung |
| F2 | 3,5-mm-Buchse, Empfindlichkeitsknopf (Potentiometer, Drehgeber oder Schalter?), LEDs, Anzeige | Bedienelemente |
| F3 | USB-Bereich: FTDI und alles zwischen FTDI und Mikrocontroller | galvanische Trennung? |
| G1 | Platinenbeschriftung: Name, Version, Datum, Bestückungsdruck (R12, C5 …), Testpunkte, Programmierstecker | Revision, Zuordnung |
| G2 | Seitenansichten schräg (verdeckte Bauteile unter Kabeln/Buchsen) | Vollständigkeit |
| G3 | optional Durchlicht: Taschenlampe hinter der Platine (nur bei dünner, zweilagiger Platine) | Leiterbahnverlauf |
- Ablage: Ordner `fotos/JJJJ-MM-TT/` mit Nummer im Dateinamen (z. B. `D03_IC-U2_streiflicht-links.jpg`). **Nicht automatisch ins öffentliche GitHub-Repository**; ob Fotos veröffentlicht werden, entscheidet der Besitzer (Vorschlag: `fotos/` in `.gitignore`).

### 2.6 Zusammenbau
Umgekehrte Reihenfolge, Schrauben in ihre Löcher (Kunststoffgewinde: erst rückwärts drehen bis es einrastet, dann handfest), Batterien, Funktionsprüfung, Vorher-Referenz wiederholen.

## 3. Checkliste Identifikation
Für jeden Fund: Bezeichner (U1, R12), Aufdruck, Gehäuse, vermutete Funktion, Sicherheit (sicher / wahrscheinlich / offen).
- **Mikrocontroller**: Familie/Typ, integrierter ADC (Bits), Takt (Quarz 32,768 kHz? → 32768/512 = 64 Hz wäre eine plausible Erklärung der Rate, nur Hypothese), Programmierstecker.
- **ADC**: externer Wandler (Delta-Sigma 16/24 Bit, Typ, Datenrate, Referenzeingänge – differentiell/ratiometrisch?) oder MCU-intern (dann 16-Bit-Rohwert durch Überabtastung/Skalierung).
- **Referenz**: eigene Referenz (z. B. Shunt-/Serienreferenz) oder Versorgung als Referenz; Präzisionswiderstände (Toleranzring, 5 Ringe) im Messpfad; Abgleichtrimmer.
- **Messprinzip**: Spannungsteiler mit Vorwiderstand, Brücke, Konstantstromquelle (OPV + Transistor + Messwiderstand), Transimpedanz; Hinweise auf Umpolung/Puls (Analogschalter, H-Brücke, Koppelkondensatoren in Reihe zur Elektrode); interner Kalibrierwiderstand mit Umschalter.
- **Verstärker**: OPV/Instrumentenverstärker, Typ (Nullpunktdrift-arm/Chopper?), Zahl der Stufen, Verstärkungswiderstände; Offset-/SET-Nachführung analog (DAC/PWM + RC) oder rein digital?
- **Filter**: RC-Tiefpass am Eingang (Grenzfrequenz aus R und C), aktive Filter, Ferrite; digitale Filterung ist nicht sichtbar.
- **Versorgung**: 2×AA → Aufwärtswandler (Spule + IC) / LDO / Ladungspumpe (negative Spannung?); getrennte Analog-/Digitalversorgung; Batterieüberwachung (Teiler zum MCU); Abschaltung.
- **Elektrodenbeschaltung**: Serienwiderstand (begrenzt Strom → Obergrenze Kurzschlussstrom), Schutzdioden/TVS, Kondensatoren nach Masse, welche Elektrode an Masse/Bezug, Koppelkondensator (Hinweis auf AC).
- **USB**: FT232R bestätigt? Digitalisolator/Optokoppler zwischen FTDI und MCU? Versorgung des FTDI aus USB (dann Trennung wahrscheinlich) oder aus der Batterie.
- **Bedienung/Anzeige**: Empfindlichkeit = Potentiometer am ADC, Drehgeber oder Stufenschalter (erklärt Index 1–40); LED-Treiber; BD-Anzeige (LCD/LED, Treiber).
- **Layout**: Lagenzahl, Masseflächen, Guard-Ring um den Eingang, Abschirmung, Trennung analog/digital.

## 4. Annahmen – was die Fotos leisten können
| Annahme (Quelle) | Fotos können … |
|---|---|
| USB über FTDI FT232R (gemessen VID/PID) | bestätigen; zusätzlich Trennung ja/nein zeigen |
| 2×AA-Versorgung (Handbuch) | bestätigen; Reglertopologie zeigen |
| 16-Bit-Rohwert = echte Wandlerauflösung? (Code: 0–65535) | widerlegen oder stützen (MCU-ADC 10/12 Bit → hochskaliert; 24-Bit-Wandler → gekürzt) |
| Nachbau braucht 24-Bit-Delta-Sigma, ratiometrisch (TECHNIK-UEBERGABE §6, abgeleitet) | stützen oder widerlegen (welcher Wandler + welche Verstärkung erreicht ±1–3 Stufen) – entschieden wird erst nach Messdaten |
| Rauschen ±1–3 Stufen (gemessen) | erklären (ADC/Filter), nicht ändern |
| 64 Zeilen/s (gemessen) | Hinweis über Quarz/ADC-Datenrate; Bestätigung nur per Messung (vorhanden) |
| Messspannung DC oder AC/Puls (offen) | nur Hinweise (Analogschalter, Koppel-C); Beweis nur Oszilloskop |
| Industriestandard TA 2 = 5 k, TA 3 = 12,5 k (nicht bestätigt) | Hinweis über Werte der Präzisionswiderstände; Beweis nur Kennlinienmessung |
| Kennlinie Rohwert↔Widerstand (offen) | Hinweis über Schaltungsform (Teiler/Brücke/Konstantstrom); Beweis nur Messung |
| Körperbewegung, Auto-SET, BD-Zähler im Gerät (Handbuch) | bestätigen, dass sie in der Firmware liegen (keine eigene Hardware); Regeln nur per Messung |
| Empfindlichkeitsknopf liefert Index (gemessen) | Art des Bedienelements zeigen |
| Leerlaufspannung evtl. > 220 mV, Kurzschluss erst am Schluss (MESSUNG) | Obergrenze Strom/Spannung abschätzen (Serienwiderstand, Versorgung) → Sicherheit der Kurzschlussmessung |
| Firmware 1.20 / Hardware 1.0 | Platinenrevision zeigen |

## 5. Externe Messungen danach (voraussichtlich)
1. Geplante Messrunde A–G (MESSUNG.md 3.0) bleibt; Reihenfolge ggf. nach Fotos angepasst: Leerlaufspannung, Lastspannungen, Quellenmodell, Kennlinie 0,1-%-Widerstände, Rauschen/Drift, Sprünge, Empfindlichkeitsreihe, Rate; Kurzschluss zuletzt.
2. **Oszilloskop** an der Elektrodenbuchse (offen, 12,5 k): Signalform, Polarität, Frequenz/Pulsbreite, Amplitude – Pflicht, falls Fotos auf Umpolung/Puls hindeuten; sonst trotzdem vor der endgültigen Analogwahl.
3. **Kapazitive Last**: Widerstand mit parallel 1–10 nF (wie langes Elektrodenkabel) → unterscheidet DC- von AC-Messprinzip und zeigt Empfindlichkeit gegenüber Kabelkapazität.
4. **Versorgungsabhängigkeit**: Kennwerte bei frischen und schwachen Batterien (oder einstellbarem Netzteil statt AA) → ratiometrisch/geregelt? Netzteil = Kosten, nur bei Bedarf.
5. **Aufwärmverhalten/Temperatur**: 30 min ab Einschalten am festen Widerstand.
6. Zeitgleiche Bestätigung der TA-Formel (Gerätanzeige ↔ App).
7. Regeln für Körperbewegung, Auto-SET, BD-Zähler mit schaltbaren Widerständen/Rampen.
8. Polarität: welche Elektrode positiv (DMM).
Messungen an der offenen Platine (Testpunkte, Versorgungsspannungen) **nicht** in diesem Schritt; nur nach eigener Beratung, falls die Fotos Fragen offen lassen.
