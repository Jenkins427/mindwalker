# Vermessung des mindwalker 2A – Einkaufsliste und Anleitung

Ziel: das Original-Meter mit Ersatzwiderständen elektrisch charakterisieren, als Vorlage für einen messtechnisch gleichwertigen Nachbau. Die Akkulaufzeit darf beim Nachbau abweichen. Analogschaltung und ADC werden erst nach Auswertung dieser Messdaten festgelegt.

> **Sicherheit:** Alle Messungen nur an Widerständen. Keine Person an den Dosen, während Multimeter, Steckbrett oder Reedkontakt angeschlossen sind. Das Meter läuft mit seinen Batterien; der Mac darf am Netzteil hängen, denn er ist nur per USB-Daten verbunden – für die Spannungsmessungen an der Dosenbuchse aber besser im Akkubetrieb.

---

## 1. Einkaufsliste

Preise: grobe Richtwerte inkl. MwSt., Stand Dezember 2026, bitte beim Händler prüfen.

### 1.1 Präzisionswiderstände (Metallschicht, 0,1 %, ≤ 25 ppm/K, Bauform 0207, 0,25 W)

Präzisionswiderstände gibt es nur in den Normreihen E96/E192. Deshalb stehen links die Zielwerte, rechts die erhältlichen Werte. Das ist kein Problem: Der Mess-Assistent speichert den **tatsächlich gemessenen** Wert.

**Stufe 1 – erste Messung (unbedingt):**

| Zielwert | kaufen | Zweck |
|---|---|---|
| 1 kΩ | 1,00 kΩ | unterer Bereich |
| 5 kΩ | 4,99 kΩ | Umgebung TA 2,0 |
| 10 kΩ | 10,0 kΩ | Mitte |
| 12,5 kΩ | 12,4 kΩ (+ 100 Ω aus 1.2 in Reihe = 12,5 kΩ) | Umgebung TA 3,0, Grundwiderstand für Sprünge |
| 50 kΩ | 49,9 kΩ | oberer Bereich |

**Stufe 2 – vollständige Kennlinie:**

| Bereich | kaufen |
|---|---|
| unten | 100 Ω, 499 Ω, 1,50 kΩ, 2,00 kΩ, 2,49 kΩ |
| TA-2-Umgebung | 3,01 kΩ, 4,02 kΩ, 4,87 kΩ, 5,11 kΩ, 6,04 kΩ |
| Mitte | 7,50 kΩ, 12,1 kΩ, 12,7 kΩ, 15,0 kΩ |
| oben | 20,0 kΩ, 24,9 kΩ, 30,1 kΩ, 40,2 kΩ, 75,0 kΩ |
| Grenzbereich | 100 kΩ, 150 kΩ, 221 kΩ, 475 kΩ, 1,00 MΩ |

Bezugsquellen:
- **Mouser (mouser.de)**: Einzelstück, z. B. Serien Vishay Dale CMF55 / RN55D oder Yageo MFP mit Toleranz 0,1 % und TK 25 ppm/K. Filter: „Toleranz 0,1 %“, „Temperaturkoeffizient 25 ppm/°C“, „Through Hole“. Ca. 0,60–1,50 € pro Stück, versandkostenfrei ab ca. 50 €.
- **RS Components (de.rs-online.com)**: z. B. Arcol MRA0207, 0,1 %, ±15 ppm/K, im 5er-Pack ca. 4 € (die übrigen 4 Stück sind Ersatz).
- **Reichelt / Conrad**: Suche „Metallschichtwiderstand 0,1 %“; Auswahl kleiner.

Kosten: Stufe 1 ca. 5–20 €, Stufe 1 + 2 ca. 30–45 € (Mouser).

### 1.2 Kleine Widerstände für Sprünge und lokale Auflösung

1 Ω, 2,2 Ω, 4,7 Ω, 10 Ω, 22 Ω, 47 Ω, 100 Ω, 220 Ω, 470 Ω – Metallschicht 1 % genügt, weil der tatsächliche Wert gemessen wird (1 % von 10 Ω = 0,1 Ω). Am einfachsten ein **Sortiment Metallschichtwiderstände 1 % (E12 oder E24)**, ca. 8–15 € (Reichelt, Conrad, Amazon). Den 100-Ω-Widerstand für 12,4 k + 100 Ω gibt es darin auch.

### 1.3 Multimeter

Anforderung: **Eingangswiderstand ≥ 10 MΩ** im Spannungsbereich, **Auflösung ≤ 0,1 mV** im kleinsten Gleichspannungsbereich, Widerstandsmessung, µA-Bereich.

- **Empfehlung: UNI-T UT61E+** – 22 000 Digits, 220-mV-Bereich mit 0,01 mV Auflösung, ≥ 10 MΩ, ±(0,05 % + 5) im 220-mV-Bereich. Ca. 70–100 € (Amazon, Conrad, Reichelt, Batronix).
- Günstiger: ein 6000-Digit-Gerät mit 600-mV-Bereich (0,1 mV) und ≥ 10 MΩ, ca. 40–50 € – Datenblatt vor dem Kauf prüfen.
- Ein vorhandenes Multimeter reicht, wenn es die Anforderung erfüllt.

### 1.4 Verbindungsmaterial

| Teil | ca. Preis | Hinweis |
|---|---|---|
| 6,35-mm-**Mono**-Klinkenstecker mit Schraubanschluss (2-polig) | 5–8 € | z. B. „Klinkenstecker 6,35 mm mono Schraubklemme“; passt in die Dosenbuchse des Meters |
| Steckbrett (Breadboard) + Steckbrücken | 6–10 € | Widerstände schnell wechseln |
| 2–4 Messleitungen mit Krokodilklemmen | 5–8 € | Multimeter an die Messpunkte |
| Verbindungsklemmen (z. B. WAGO 221) | 5–7 € | Stecker an Steckbrett |
| **Reedkontakt, Schließer** (Glasröhrchen) | 1–3 € | Sprungmessung |
| kleiner Neodym-Magnet | 2–4 € | betätigt den Reedkontakt berührungslos |

### 1.5 Gesamtkosten

| Paket | ca. Kosten |
|---|---|
| Stufe 1 + kleine Widerstände + Verbindungsmaterial (Multimeter vorhanden) | 45–65 € |
| zusätzlich Stufe 2 | + 25–30 € |
| zusätzlich Multimeter UT61E+ | + 70–100 € |
| **Alles** | **ca. 140–195 €** |

---

## 2. Aufbau

```
Meter-Dosenbuchse (6,35 mm)
        │
  Klinkenstecker mit Schraubanschluss
   Spitze ─────────────┐        Schaft ─────────────┐
                       │                            │
                 [Steckbrett: Testwiderstand]───────┘
                       │
       (für Sprünge:)  Grundwiderstand ──[Sprungwiderstand]──┐
                                         └──[Reedkontakt]────┘   ← Magnet schließt den Kontakt
```

- Multimeter für die **Messspannung** parallel zum Testwiderstand (Spitze ↔ Schaft), Bereich mV/V DC.
- **Gemessener Widerstand**: den Widerstand **vorher, ausgebaut** mit dem Multimeter messen (nicht im Meterkreis).
- Kurze Leitungen, nichts berühren während der Aufnahme.

---

## 3. Ablauf mit dem Mess-Assistenten

Web-App in Chrome öffnen → „Mit Meter verbinden“ → **„Mess-Assistent“**. Meter mit frischen Batterien einschalten und 10 Minuten warmlaufen lassen; Empfindlichkeit auf 1,0.

### 3.1 Kennlinie (Messung 1 und 2)
Für jeden Widerstand:
1. Werte eintragen: Nennwiderstand, gemessener Widerstand, TA-Anzeige am Gerät.
2. **Mit Multimeter:** „Multimeter angeschlossen = ja“, Spannung ablesen und eintragen, Eingangswiderstand des Multimeters eintragen (meist 10 000 000) → „Messpunkt aufnehmen“.
3. Multimeter abklemmen → in der Tabelle „↻ ohne DMM“ → „Messpunkt aufnehmen“.
4. Zusätzlich „offen“ (nichts angeschlossen) messen; Nennwiderstand dann z. B. 99999999 eintragen und „offen“ als Bemerkung.

Voreinstellung: 10 s Einschwingzeit, 30 s Messdauer (≈ 1 900 Werte). Für Rauschen und Drift (Messung 3) bei 12,4 k + 100 Ω die Messdauer auf 1800 s (30 min) stellen.

### 3.2 Sprünge / lokale Auflösung (Messung 4)
1. Grundwiderstand 12,4 kΩ in Reihe mit einem kleinen Widerstand (zuerst 100 Ω); Reedkontakt parallel zum kleinen Widerstand.
2. Werte eintragen → „Aufzeichnung starten“ → im Abstand von ca. 3 s mit dem Magneten schließen und öffnen (20× zu, 20× auf).
3. „Stopp & auswerten“: Die App erkennt die Sprünge in den Rohwerten und berechnet **Ω pro Rohwertstufe** und die **Anstiegszeit**.
4. Wiederholen mit 470, 220, 47, 22, 10, 4,7, 2,2 und 1 Ω – so zeigt sich, ab welcher Änderung das Meter noch reagiert.
5. Danach dieselbe Reihe bei Empfindlichkeit 40 (nur zur Dokumentation – die Rohwerte sollten gleich bleiben).

### 3.3 Messraten-Test
Festen Widerstand anklemmen, 10 Minuten, Gerät nicht berühren. Ergebnis: exakte Zeilen pro Sekunde (64 oder 62,5?).

### 3.4 Empfindlichkeitsknopf (Messung 8)
Ohne Assistent möglich: „Diagnose“ öffnen, Knopf langsam von links nach rechts drehen; das Feld „Empf.-Feld“ zeigt jeden Index. Alternativ eine Sprungaufnahme ohne Magnet starten und dabei drehen – die Einzelwerte-CSV enthält das SS-Feld jeder Zeile.

### 3.5 Export
Reiter „Daten & Export“:
- **Alles als JSON** – vollständige Sitzung mit allen Einzelwerten und Metadaten (für die Auswertung)
- **Zusammenfassung als CSV** – eine Zeile pro Messung (Excel/Numbers, Semikolon, deutsches Komma)
- **Alle Einzelwerte als CSV** – jede Zeile des Meters mit Zeitstempel, Originalzeile, Typ, Rohwert, SS-Feld, Flags, BD-Feld

Die Messungen bleiben im Browser gespeichert, bis „Sitzung leeren“ gedrückt wird. Trotzdem nach jeder Messrunde exportieren.

---

## 4. Was die App speichert und was nicht

- Jede Zeile des Meters **unverändert** (`line`), dazu die daraus gelesenen Felder ohne Umrechnung: Typ, Rohwert (0–65535), SS-Feld (Empfindlichkeit × 2), Flags, BD-Feld (× 10).
- Zeitstempel = Ankunft im Browser in ms seit Messbeginn. Wegen der USB-Pakete (≈ 16 ms) sind Einzelabstände ungenau; Mittelwerte über viele Zeilen sind genau.
- Keine Glättung, keine Nadelberechnung, kein Auto-SET der App fließt in die Messdaten ein.
- Nicht lesbare Zeilen werden separat als Fehlzeilen gespeichert.
