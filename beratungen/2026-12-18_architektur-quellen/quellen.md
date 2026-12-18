# Quellen zu historischen und modernen E-Meter-Schaltungen – Auszüge

Abgerufen am 18.12.2026 von Claude (Web-Abruf; Berichte der Abruf-Agenten aus der Sitzung 76094d05, hier zusammengeführt).
Zweck: Experten können offline lesen. **Nur Messprinzipien, keine Schaltungen übernehmen** (CLAUDE.md, ENTSCHEIDUNGEN „Kopie fremder Schaltungen“).
Kennzeichnung: [Q] steht so auf der Seite · [Z] nur in der automatischen Zusammenfassung der Seite, nicht wörtlich geprüft · [I] eigene Ableitung.
Schaltpläne sind auf allen Seiten Bilder und wurden **nicht** ausgewertet.

## Übersicht

| Quelle | Jahr | Rechtsstatus | Messprinzip | Kalibrierung / TA |
|---|---|---|---|---|
| US2684670A (Mathison) | 1954 | abgelaufen | DC-Röhrenbrücke, ≈ 250 V Netzteil, Anzeige 0–50 µA | keine festen Kalibrierpunkte |
| US3290589A + cos-specs.txt (Hubbard) | 1966 | abgelaufen | DC-Brücke („voltage ratio-arm bridge“), Batterien 1,5 V + 6 V, TA-Poti 20 kΩ, 3-stufiger Transistor-DC-Verstärker | 5 kΩ = TA 2, 12,5 kΩ = TA 3 |
| US4300574A (Briggs) | 1981 | abgelaufen | DC-Brücke, Referenz ≈ 1 V aus Dioden + Puffer-OP, LM358 als Strom-Messtreiber | interner 5 kΩ ±0,1 % beim Ziehen des Steckers |
| US20080139957A1 → **US 8,121,676 B2** | 2008/2012 | **möglicherweise in Kraft** (s. u.) | DC-Spannungsteiler 4,99 kΩ + Körper + 45,3 kΩ, ≤ 50 µA, 24-Bit-ADC ADS1210 | intern 4,99 kΩ, 12,4 kΩ, Kurzschluss (Mux); TA-Skala 0,5–6,5 |
| Hilton index.htm | o. D. | keine Angabe | PC in Reihe mit 21,25 kΩ an fester Spannung | Formel TA = 0,941 + 5,559·R/(R+21250) |
| Hilton bmeter.htm (Mk3) | o. D. | keine Angabe | Wheatstone-Brücke + Instrumentenverstärker (LM324/MC33174), 1-nF-HF-Filter | – |
| Hilton Mk4.htm | o. D. | keine Angabe | Brücke, 4,5 V (3 Zellen), Referenz LM385 1,26 V, LM324 | 6,5 offen, 3,0 bei 12,5 kΩ, Kurzschluss → TA-Poti-Anschlag |
| Theremino/Arduino (Pavleski, DigiKey-Spiegel) | 2024 [Z] | GPL [Z] | nur 22 kΩ + 1 µF genannt, Arduino Nano oder Theremino Master | manuell auf SET |
| exscn-Forum | – | – | **nicht gefunden – Adresse fehlt** | – |

## 1. US2684670A – Mathison, „Electropsychometer or bioelectronic instrument“
https://patents.google.com/patent/US2684670A/en · Anmeldung 01.08.1951, erteilt 27.07.1954 · „Expired - Lifetime“ [Q]
- Abgleichbare Röhrenbrücke, Gleichstrom: „a fairly simple type of balanced vacuum tube bridge“ [Q]. Zwei Röhren 6J5, Netzteil ≈ 250 V [Q].
- Elektrodenstrom/-spannung nicht angegeben [Q]. Stellwiderstand mit nummerierter „tone-level“-Skala, funktional ein Tonarm [Q/I].
- Empfindlichkeit: Widerstand parallel zum Messwerk [Q]; Anzeige 0–50 µA [Q].

## 2. US3290589A – Hubbard, „Device for measuring and indicating changes in resistance of a living body“
https://patents.google.com/patent/US3290589A/en · veröffentlicht 06.12.1966 · „Expired - Lifetime“ [Q]
Bauteilliste: https://www.cs.cmu.edu/~dst/E-Meter/cos-specs.txt („Values for the components in L. Ron Hubbard's e-meter patent application“) [Q]
- DC-Brücke, Körper als Brückenzweig; Spannungszweige aus 1,5-V- und 6-V-Batterie mit Bereichspoti R5 20 kΩ linear (Skala 1–6 über 240°) [Q].
- R4 laut Seite „6.8 ohms“, mit dem genannten Teilerverhältnis 4:1 aber vermutlich 6,8 kΩ [I].
- Abgleich: Preset mit 5-kΩ-Patrone auf Balance bei Bereich 2; Balance bei 3 mit 12,5 kΩ [Q].
- Dreistufiger Transistor-DC-Verstärker (OC70), Empfindlichkeit über 5-kΩ-Poti in der Gegenkopplung, Messwerk 0–100 µA [Q].

## 3. US4300574A – Briggs
https://patents.google.com/patent/US4300574A/en · veröffentlicht 17.11.1981 · „Expired - Lifetime“ [Q]
- „a balanceable resistance bridge wherein the living body is one portion of the resistance bridge“ [Q].
- Eine Batterie; Referenz ≈ 1 V aus Dioden in Reihe, gepuffert durch OP mit Verstärkung 1 [Q]. Batteriespannung, Elektrodenstrom nicht angegeben [Q].
- Kalibrierung: Buchse schaltet ohne Stecker einen 5 000-Ω-Widerstand 0,1 % ein [Q]. Messwerktreiber mit LM358 [Q].

## 4. US20080139957A1 – Hubbard, Starkey, Stinnett, Lillihaugen, Temples
https://patents.google.com/patent/US20080139957A1/en · Anmelder Church of Spiritual Technology [Q]
- **Rechtsstatus:** Anmeldung „Ceased“ [Q], aber erteiltes Familienmitglied **US 8,121,676 B2** (21.02.2012) mit „Adjusted expiration“ **17.06.2027** [Q]; Neuausgabe **USRE45664E1** laut Zusammenfassung „Active“ [Z, ungeprüft]. → **Vor jeder Übernahme dieses Prinzips (Teiler + interne Mehrpunktkalibrierung) rechtlich prüfen.** Unsere 4,99-kΩ- und 12,4-kΩ-Widerstände sind nur externe Prüflasten.
- „the resistance sensing circuit is preferably of the voltage divider type“ [Q]: 4,99 kΩ + Körper + 45,3 kΩ zwischen VDD und GND; gemessen wird die Spannung an 45,3 kΩ [Q].
- „no more than 50 micro-amps of electrode current“ [Q]; VDD nicht beziffert [Q].
- Kalibrierung über Mux mit 4,99 kΩ, 12,4 kΩ und Kurzschluss; historische Zielwerte 5 kΩ (TA 2), 12,5 kΩ (TA 3), 30 kΩ, 100 kΩ [Q].
- TA-Knopf mit optischem Encoder, Skala 0,5–6,5; Umrechnungsformel im Seitentext verstümmelt [Q]. Puffer-OP, 24-Bit-ADC, Mikrocontroller, Empfindlichkeitsstufen ≈ ×1 / ×9,5 / ×90,25 [Q].
- [I] Die TA-Skala 0,5–6,5 entspricht genau dem Bereich unserer rekonstruierten Software-Formel.

## 5. Hilton – Übersicht, Mk3, Mk4
https://www.cs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/index.htm · bmeter.htm · Mk4.htm (alle HTTP 200, ohne Datum)
- index: „Electronically the PC is in series with a 21.25K resistor across a fixed voltage source.“ [Q]; Skala „from .941 to 6.5“ [Q].
  Formeln [Q]: PC = 21250·(TA − 0,941)/(6,5 − TA) · TA = PC/(PC + 21250)·5,559 + 0,941.
  Tabelle [Q]: TA 1 = 227 Ω · 2 = 5 k · 3 = 12,5 k · 4 = 26 k · 5 = 57,5 k · 6 = 215 k · 6,5 = ∞.
- Mk3: „a standard wheatstone bridge and instrumentation amp circuit“ [Q]; 2 × 1 nF gegen HF in den Leitungen; LED als einfache Spannungsstabilisierung; Messwerk 100 µA; Betriebsspannung nicht genannt [Q].
- Mk4: Brücke mit vereinfachter Referenz, 4,5 V aus 3 Zellen, LM385 1,26 V, LM324, TA-Poti 20 kΩ Drahtwendel [Q].
  Kalibrierung [Q]: Messwerk mechanisch auf 0,95 TA; ohne Last 6,5 einstellen; mit 12,5 kΩ 3,0 einstellen; Eingang kurzschließen und Nadel bei TA-Poti am Linksanschlag auf das Zifferblatt bringen.
- Elektrodenspannung/-strom, DC/AC: auf keiner Seite im Text angegeben [Q].

## 6. Theremino/Arduino-E-Meter (Pavleski)
Hackster (https://www.hackster.io/mircemk/diy-sensitive-theremino-arduino-polygraph-e-meter-d35224): HTTP 403.
Gelesen über DigiKey: https://www.digikey.com/en/maker/projects/diy-ultra-sensitive-thereminoarduino-polygraph-scientology-emeter/598b5a3ca62647d597dc1f7e44c2b809
- Nur Bauteilwerte: Serienwiderstand 22 kΩ 1 %, Kondensator 1 µF [Z]; Theremino Master oder Arduino Nano [Z].
- Keine Angaben zu Topologie, Spannung, Abtastrate, Auflösung oder TA-Kalibrierung [Q]. Ob das das von ChatGPT gemeinte Projekt ist: **unsicher**.
- [I] 22 kΩ in Reihe liegt nahe an Hiltons 21,25 kΩ – ein Hinweis, dass einfache Teiler mit Ri ≈ 20 kΩ verbreitet sind, kein Beleg für das mindwalker.

## 7. exscn-Forum
Nicht auffindbar ohne Adresse. **Offen: Link aus ChatGPTs Übergabe.**
