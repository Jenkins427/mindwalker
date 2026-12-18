# mindwalker 2A – Technische Übergabe für einen gleichwertigen Nachbau

Stand: 17.12.2026 (Abschnitt 6 nach Gegenprüfung korrigiert). Zusammengestellt aus (a) der Zerlegung des Original-Windows-Programms **mw_Analog V2.01** (Visual Basic 6, Inquisitive Instruments, 2024), (b) den Handbüchern von mindwalker.weebly.com und (c) echten Messdaten des vorhandenen Geräts.

Jede Angabe ist markiert:
- **[Code]** aus dem disassemblierten Original-Programm, exakt
- **[Gemessen]** am echten Gerät des Besitzers
- **[Handbuch]** aus den Hersteller-Handbüchern
- **[Abgeleitet]** berechnet oder geschätzt, noch zu bestätigen
- **[Offen]** unbekannt, muss gemessen werden

Die Web-App mit allen Formeln liegt hier: https://github.com/Jenkins427/mindwalker (Datei `index.html`), live unter https://jenkins427.github.io/mindwalker/

---

## 1. Das Gerät

| Merkmal | Wert | Quelle |
|---|---|---|
| Modell | mindwalker **2A**, Seriennummer 0064 | [Gemessen] Versionsantwort `V,MW2A0064,1.0,1.20` |
| Firmware | 1.20 (Hardware-/Protokollfeld „1.0“) | [Gemessen] |
| USB-Chip | FTDI FT232R, VID 0x0403 (1027), PID 0x6001 (24577) | [Gemessen] |
| Dosenanschluss | 6,3-mm-Klinke, 2-polig | [Handbuch] |
| Weitere Buchse | 3,5 mm, 3-polig (Fußschalter / manuelle Nadeljustage) | [Handbuch] |
| Stromversorgung | 2 × AA, 500 bis 1000 h | [Handbuch] |
| Empfindlichkeit | Drehknopf, Anzeige 1 bis 40 | [Handbuch] |
| Körperbewegungs-Erkennung | 3 Stufen (b1 bis b3), im Gerät | [Handbuch] |
| Auto-SET | im Gerät; „bewusste Verzögerung auf der rechten Seite“; abschaltbar | [Handbuch] |
| TA-Zähler (BD) | im Gerät; zählt nur bei TA-Änderung ≥ 0,1 Teilstrich; wird durch Körperbewegung gesperrt | [Handbuch] |
| LEDs | grün = SET, blau = Körperbewegung / SET mit gesperrtem Zähler, rot = Batterie/Abschalten | [Handbuch] |

---

## 2. Serielle Verbindung [Code] [Gemessen]

- **9600 Baud, 8 Datenbits, keine Parität, 1 Stoppbit, keine Flusskontrolle**
- Jeder Befehl und jede Antwortzeile endet mit **CR (0x0D)**.
- macOS: eingebauter FTDI-Treiber reicht. Web App nutzt Web Serial (Chrome).

### Befehle PC → Meter [Code]
| Befehl | Bedeutung |
|---|---|
| `Q\r` | Hardware-Abfrage beim Suchen des Ports |
| `V\r` | Version abfragen. Antwort: `V,MW<Modell 2 Zeichen><Seriennr. 4 Ziffern>,<x.x>,<Firmware>` |
| `U\r` | Datenstrom starten (mw2A und mw4) |
| `R\r` | zusätzlich nach `U` beim mw3A |
| `SL\r` / `SR\r` | Sensor lokal/remote, nur Modellkennung „31“ (mw3A-Variante) |
| `I\r`, `N0C6\r` | im Programm vorhanden (Initialisierung / Nadeltest), Bedeutung nicht vollständig geklärt |
| `:10…` (Intel-HEX) | Firmware-Upload |

Modellkennungen im Programm: `2A`, `3A`, `40` (= mw4), `31`.
Startsequenz: `2A`/`40` → `U`; `3A` → `U`, `R`; `31` → `SL` oder `SR`, dann `U`, `R`.

### Datenstrom Meter → PC [Code] [Gemessen]
Jede Zeile hat **12 Zeichen + CR**. Die App prüft jede Zeile strikt mit `^[PO][0-9A-Fa-f]{11}$` (Prüfung jeder Zeile; `parseInt` allein würde z. B. „EF3Z“ teilweise akzeptieren):

```
T NNNN SS F BBBB
P EF3A 00 8 0003      (Beispiel, Leerzeichen nur zur Lesbarkeit)
```

| Feld | Länge | Inhalt |
|---|---|---|
| T | 1 | `P` = normaler Messwert, `O` = **das Meter hat gerade ein SET ausgeführt** (Nadelzentrum neu setzen) |
| NNNN | 4 hex | **Nadel-Rohwert, 16 Bit, 0 bis 65535** |
| SS | 2 hex | **Empfindlichkeit × 2** → Index = SS ÷ 2 (0 bis 63) |
| F | 1 hex | Bit 0 = SET (grüne LED), Bit 1 = Körperbewegung (blaue LED), Bit 3 = BD-Zähler am Gerät eingeschaltet, Bit 2 = unbekannt |
| BBBB | 4 hex | **BD-Zähler × 10** (Wert des Geräts; 0003 = 0,3) |

[Gemessen] Beispielzeilen des echten Geräts:
```
OEF3A0080003   PEF3A0090003   PEF3B0090003   PEF3C0080003   PEF400080003
PE8E100A0003   PDFB000A0003   PD6AC0080003   PF06D0080003
```

---

## 3. Formeln der Original-Software [Code]

### 3.1 Nadelausschlag
```
pos = trunc( (zentrum − raw) × trunc(GAIN[s] / 2) / 757 ) − 2503
```
- `zentrum` = Rohwert beim letzten SET (Zeile mit `O`, Leertaste/Klick, oder Auto-SET der Software)
- `s` = Empfindlichkeitsindex 0 bis 63
- Skala: **±10500** = Rand des Zifferblatts, **−2503** = SET-Position (links der Mitte)
- Richtung: Rohwert sinkt → `pos` steigt → Nadel nach **rechts** („Fall“)

GAIN-Tabelle (Index 0 bis 63):
```
1638,1966,2294,2294,2621,2949,3277,3277,4096,4096,4096,4915,4915,5734,5734,5734,
6554,6554,7373,7373,8192,8192,9011,9011,9830,9830,10650,10650,11469,12288,12288,13107,
13926,13926,14746,15565,16384,16384,18022,18022,19661,19661,21299,21299,22938,24576,24576,26214,
27853,29491,31130,32768,32768,36045,36045,39322,42598,45875,45875,49152,54067,57344,60621,65535
```
Anzeige-Beschriftung je Index:
```
1.0,1.2,1.4,1.4,1.6,1.8,2.0,2.0,2.5,2.5,2.5,3.0,3.0,3.5,3.5,3.5,4.0,4.0,4.5,4.5,5.0,5.0,5.5,5.5,
6.0,6.0,6.5,6.5,7.0,7.5,7.5,8.0,8.5,8.5,9.0,9.5,10,10,11,11,12,12,13,13,14,15,15,16,
17,18,19,20,20,22,22,24,26,28,28,30,33,35,37,40
```

### 3.2 Tonarm (wird NICHT vom Gerät geschickt, sondern aus dem Rohwert berechnet)
```
x  = CLng(raw / 2)                 ' VB6-Rundung: kaufmännisch zur geraden Zahl
t  = trunc(x × 61550 / 32768) + 1170
b  = trunc(t / 256)
TA = (trunc(b / 2) + 8) / 20       ' Anzeigeformat "0.0#"
```
- Ergebnis: **TA 0,5 bis 6,5 in Schritten von 0,05**, linear zum Rohwert
- Kontrollwerte: raw 0x0000 → 0,5; 0x4000 → 2,0; 0x8000 → 3,5; 0xC000 → 5,0; 0xFFFF → 6,5
- [Gemessen] raw 0xEF3A → 6,10 berechnet; das Gerät zeigte im selben Zeitraum 6,05 (nicht zeitgleich abgelesen)

### 3.3 Sonstiges in der Software
- Auto-SET der Software (Zifferblatt „AutoSet“): wenn |pos| > 10500 → zentrum = raw
- „Lag“-Warnung: zu viele aufgelaufene Zeilen pro Auswertung
- Aufnahmeformat Original: `.mwd` (Random-Access, 20-Byte-Datensätze) + `.wav`

---

## 4. Wer macht was?

| Aufgabe | Ort | Folge für den Nachbau |
|---|---|---|
| Messung, 16-Bit-Rohwert, ca. 64 Hz | **Meter** | muss die Firmware leisten |
| Empfindlichkeitsknopf | **Meter** (meldet Index) | Knopf am Gerät oder Einstellung in der App |
| Körperbewegungs-Erkennung (Flag Bit 1) | **Meter** | Algorithmus nachbilden ([Offen]) |
| Auto-SET mit Rechtsverzögerung (Zeile `O`) | **Meter** | nachbilden ([Offen]) |
| BD-Zähler (Feld BBBB, Bit 3) | **Meter** | nachbilden nach Handbuchregeln |
| Nadelausschlag, Tonarm, Anzeige | Software | **fertig** |
| Graph, Aufnahme, Live-Teilen, Kamera | Software | **fertig** |

**Empfehlung:** Der Nachbau schickt **exakt dieselben Datenzeilen** (über USB-Seriell 9600 Baud oder über Bluetooth LE mit dem Nordic-UART-Dienst). Dann läuft die vorhandene Web-App unverändert; nur der Transport Bluetooth muss ergänzt werden.

---

## 5. Gemessene Eigenschaften des Originals [Gemessen]

| Eigenschaft | Wert |
|---|---|
| Datenrate | ~~ca. 64 Zeilen/s~~ – **Beobachtung 18.12.2026 (nach dem Öffnen, Diagnoseprotokoll): ≈ 50 Zeilen/s** – im Mittel ≈ 10,3 Byte je 16-ms-USB-Paket (= 645 Byte/s ÷ 13 Byte/Zeile ≈ 49,6/s), 60 Zeilen in 1,18 s. 50/s passt zum alten mw3A-Handbuch und zu einer Standard-Datenrate des MAX1415. Die Angabe 64/s stammt vermutlich aus einer Fehldeutung der USB-Pakete (1 Zeile je 16 ms); der 30-min-Test mit 64,0006/s lief mit dem Simulator. → In Phase B (10 min) endgültig bestimmen. |
| USB-Bündelung | FTDI schickt Pakete im ≈ 16-ms-Takt (1 bis 2 Zeilen je Paket) |
| Rauschen in Ruhe | Rohwert schwankt um **±1 bis 3 Stufen** |
| Empfindlichkeitsfeld | ändert sich beim Drehen des Knopfs; bei Knopf „1.0“ = `00` |
| BD-Feld | stimmt mit der Gerätanzeige überein (0,3 bzw. 0,9) |
| Fehlerhafte Zeilen | 0 von 1390 |

---

## 6. Abgeleitete Anforderungen an den Nachbau [Abgeleitet]

- **Auflösung:** 1 TA ≈ 10 900 Rohwertstufen (dTA/Stufe ≈ 9,17·10⁻⁵).
- Mit dem Industriestandard **TA 2,0 = 5 000 Ω, TA 3,0 = 12 500 Ω** (Theta-Meter-Tester, ±1 %; für dieses Gerät noch nicht bestätigt) entspricht zwischen TA 2 und 3 **eine Stufe im Mittel ≈ 0,69 Ω**. Sichtbare TA-Anzeige: 0,05 = ca. 545 Stufen.
- SET liegt bei −2503, die Skala reicht von −10500 bis +10500. **Der Weg ist asymmetrisch:** von SET nach links 7 997 Einheiten, nach rechts („Fall“) 13 003 Einheiten. *(Korrigiert nach Gegenprüfung; vorher fälschlich ±10500 ab SET angesetzt.)*
- **Bei Empfindlichkeit 40** (trunc(65535/2)/757 = 43,285 Einheiten pro Stufe): **≈ 185 Stufen nach links, ≈ 301 Stufen nach rechts** bis zum Skalenrand – mit dem Mittelwert 0,69 Ω/Stufe ≈ 127 Ω bzw. 207 Ω (**nur Illustration**, keine bestätigte lokale Auflösung).
- Bei Empfindlichkeit 1,0 (1,082 Einheiten pro Stufe): ≈ 7 393 Stufen nach links, ≈ 12 020 nach rechts.
- Die 0,69 Ω/Stufe sind nur ein **Mittelwert zwischen TA 2 und 3**; ob die Kennlinie Rohwert↔Widerstand linear ist, ist offen (Messung 1).
- Daraus: **Rauschen ≤ 1 bis 2 Stufen bei 64 Hz**. Ein 16-Bit-Wandler **ohne Verstärkung** ist mit der naheliegenden Spannungsteiler-Schaltung zu grob (ADS1115: 62,5 µV/Schritt bei ±2,048 V gegenüber ≈ 35 µV je Original-Stufe). **Hypothese, nicht belegt** (Beratung 18.12.2026): Das Verhältnis ist nur 1,79; schon zweifache Verstärkung käme rechnerisch darunter. Ob ein 24-Bit-Delta-Sigma-Wandler (z. B. ADS1220) mit ratiometrischer Messung nötig ist, entscheiden erst Platinenanalyse und Rausch-/Kennlinienmessung; maßgeblich ist das effektive Rauschen der Gesamtschaltung.
- **Korrektur 18.12.2026** (beratungen/2026-12-18_architektur-quellen/ergebnis.md): Bei ≤ 50 µA auch im Kurzschluss und Ri ≈ 21,25 kΩ (Hilton-Hypothese) ist die Erregung ≤ 1,06 V → **≤ 17,5 µV je Rohwertstufe**, nicht 35 µV. Nötig sind ≈ 17–18 Bit rauschfrei im genutzten Bereich bei 64 Hz. Arbeitshypothese: Variante C (ratiometrischer ΔΣ-ADC); Netzbrummen-Aliasing bei 64 Hz und Fehlerbudget vor der Chipwahl prüfen.
- **Wichtig für die Eichung:** Original und Nachbau werden an **denselben** Widerständen vermessen. Die absolute Toleranz der Widerstände hebt sich dabei für die Gleichwertigkeit auf; es kommt auf ihre **Stabilität** an, nicht auf 0,01 % Absolutgenauigkeit.
- **Galvanische Trennung** bzw. reiner Batteriebetrieb mit Funkübertragung.

---

## 7. Noch zu messen am Original [Offen]

1. **TA-Kennlinie Rohwert ↔ Widerstand** mit 0,1-%-Präzisionswiderständen, z. B. 1 k, 2,5 k, 5 k, 7,5 k, 10 k, 12,5 k, 15 k, 20 k, 30 k, 50 k, 100 k, offen, kurz.
2. **Messspannung** an der Dosenbuchse (Leerlauf) und **Messstrom** (Kurzschluss und bei 5 k / 12,5 k) – Gleichspannung oder Wechselspannung?
3. **Rauschen und Drift** je Widerstand über 5 Minuten.
4. **Sprungantwort:** schneller Wechsel zwischen zwei Widerständen (z. B. 12,5 k ↔ 12,4 k) – Verzögerung, Glättung, Überschwingen.
5. **Körperbewegungs-Erkennung:** bei welcher Änderungsgeschwindigkeit setzt Bit 1, je Stufe b1 bis b3.
6. **Auto-SET-Regeln:** Schwellen links/rechts, Verzögerung rechts.
7. **BD-Zähler-Regeln:** Schwelle, Sperre durch Körperbewegung, Verhalten bei Auto-SET.
8. **Empfindlichkeitsknopf:** Zuordnung Knopfstellung → Index.

Für Punkt 1, 3, 4 und die Messrate gibt es den **Mess-Assistenten** in der Web-App (Knopf „Mess-Assistent“). Einkaufsliste und Ablauf: `docs/MESSUNG.md`.

---

## 8. Bestehende Software (für die Integration)

- Eine Datei `index.html` (ohne Build), Bibliotheken in `lib/` (PeerJS, QR-Code).
- Verbindung: Web Serial; Parser `parseLine()`, Formeln `calcNeedle()`, `calcTA()`.
- Aufnahmeformat `.mwjson`: Felder `[ms, typ, raw, sens, flags, bd×10, zentrum]` + Ton (Base64).
- Live-Teilen: WebRTC (PeerJS als Vermittlung), Sitzungscode + Freigabe + Prüfcode aus DTLS-Fingerabdrücken, Ton und Kamera optional.
