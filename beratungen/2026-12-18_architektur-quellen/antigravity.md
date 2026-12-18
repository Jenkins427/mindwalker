### 1) Ergebnis in 3–5 Sätzen
Wir haben das **physikalische Messprinzip** (einfacher DC-Teiler/Brücke bei ca. 1–2,5 V und ≤ 50 µA, ~17–34 µV/Stufe) bisher unnötig mystifiziert, **nicht aber die Digitalisierung**: Da der Nachbau ohne manuelles TA-Poti einen **absoluten 16-Bit-Rohwert** über den vollen Bereich TA 0,5–6,5 liefern muss, ist ein integrierter ratiometrischer 18-/24-Bit-Sigma-Delta-ADC (**Variante C**) einfacher, driftärmer und serienfreundlicher als eine analoge Verstärker-Brücke (**Variante B**). Ein 24-Bit-ADC ist rechnerisch nicht zwingend (auch 16 Bit differentiell an einer Halbbrücke oder 18 Bit reichen knapp), bleibt aber systemtechnisch die wirtschaftlichste Wahl. Die Hilton-Formel aus [hilton-pruefung.md](file:///var/folders/7l/5w4vqkv548dcjvfy0w5p8bsm0000gn/T/kiteam.q5RUC4/repo/beratungen/2026-12-18_architektur-quellen/hilton-pruefung.md) bestätigt das mindwalker-Prinzip nicht unabhängig, sondern liefert überprüfbare Vorhersagen für Messrunde C am geschlossenen Gerät. Übernahme der internen Mux-Kalibrierung aus `US 8,121,676 B2` scheidet vor Klärung des Rechtsstatus aus.

---

### 2) Antworten auf die 10 Fragen
- **1. Messprinzipien ([quellen.md](file:///var/folders/7l/5w4vqkv548dcjvfy0w5p8bsm0000gn/T/kiteam.q5RUC4/repo/beratungen/2026-12-18_architektur-quellen/quellen.md)):** Mathison (`US2684670A`, abgelaufen), Hubbard (`US3290589A`, abgelaufen), Briggs (`US4300574A`, abgelaufen) und Hilton Mk3/Mk4 nutzen abgleichbare **DC-Widerstandsbrücken** mit analogem Messwerk (Hilton `index.htm`: Teiler mit `21,25 kΩ`). `US20080139957A1`/`US 8,121,676 B2` nutzt einen **DC-Spannungsteiler** (`4,99 kΩ + Körper + 45,3 kΩ`, ≤ 50 µA, 24-Bit-ADC ADS1210, Mux-Kalibrierung). Theremino/Arduino (`22 kΩ`, `1 µF`) und exscn-Forum sind im Text technisch unbelegt.
- **2. Gemeinsamkeiten:** DC-Widerstandsmessung, historische Kalibrierpunkte **5 kΩ (TA 2,0)** und **12,5 kΩ (TA 3,0)**, kleine Messspannung/Elektrodenstrom (≈ 1–1,26 V bzw. ≤ 50 µA) sowie Baseline-Subtraktion (analog über TA-Poti oder digital in Software).
- **3. Beste Referenz:** Keine 1:1-Kopie! Für die Kennlinien-Hypothese taugt Hiltons Teiler (`Ri = 21,25 kΩ`); für die Architektur eines digitalen Nachbaus ein ratiometrischer passiver Teiler/Brücke + Sigma-Delta-ADC **ohne** interne Mux-Kalibrierung aus `US 8,121,676 B2`.
- **4. Rechnung (µV/Stufe) & 12/16/18-Bit-ADC:**
  - *Rechnung:* Bei `I_max ≤ 50 µA` (Kurzschluss) darf `U_exc` am `21,25-kΩ`-Teiler maximal `1,06 V` betragen (`1,0 V` → `47,1 µA`). Über `60.611` Hilton-Rohwertstufen (`TA 0,941..6,500`) ergibt das **`16,5–17,5 µV/Stufe`**. Bei `R_s = 4,99 + 45,3 = 50,29 kΩ` und `U_exc = 2,5 V` (`49,7 µA` max, Messung an `45,3 kΩ`) beträgt der Vollhub `2,25 V / 65.536 = 34,3 µV/Stufe` (im Bereich 5–12,5 kΩ: `0,245 V / 10.903 = 22,4 µV/Stufe`). Eine Halbbrücke liefert dieselbe Steigung `ΔU_diff/Stufe`.
  - *Bewertung:* **12 Bit** (4096 Stufen) ist über den Vollbereich 16× zu grob; Bereichsumschaltung per DAC/Mux bringt Schaltstufen und Aufwand. **16 Bit differentiell** (z. B. um `U_exc/2` bei ±0,512 V oder ±1,024 V) trifft mit `15,6–31,25 µV/LSB` die Grenze ohne Rausch-/Bereichsreserve. **18 Bit (oder 24 Bit)** erreicht die Auflösung mit Reserve wirtschaftlich.
- **5. ADS1220 weiter sinnvoll?** Vorläufig **ja** als Referenzklasse (ratiometrisch, integrierter PGA, spart OP-Amp/Referenz/Trimmpotis); die endgültige Chipwahl erfolgt aber erst nach Messrunde C/D.
- **6. Verlagerung in Software ([TECHNIK-UEBERGABE.md](file:///var/folders/7l/5w4vqkv548dcjvfy0w5p8bsm0000gn/T/kiteam.q5RUC4/repo/docs/TECHNIK-UEBERGABE.md)):** TA-Formel, Nadel-Zoom (`calcNeedle`), Empfindlichkeitsskalierung, Graph/Export/WebRTC sind bereits in der Web-App. Im Gerät bleiben müssen: 16-Bit-Rohwert (`64 Hz`), ggf. Empfindlichkeitsknopf (`SS`), Körperbewegung (`Bit 1`), Auto-SET (`O`), BD-Zähler (`BBBB`).
- **7. Nadeldynamik aus Quellen:** Praktisch nichts auf den mindwalker 2A übertragbar. Historische Schaltungen nutzen Drehspul-Trägheit + einfache 1-nF-HF-Filter; beim mindwalker steckt die Dynamik in der Geräte-Firmware/Vorfilterung, nicht in der PC-App.
- **8. Unterscheidende Messungen am geschlossenen Gerät:** **Phase C** aus [MESSUNG.md](file:///var/folders/7l/5w4vqkv548dcjvfy0w5p8bsm0000gn/T/kiteam.q5RUC4/repo/docs/MESSUNG.md) (absteigend `offen` bis `499 Ω`, zuletzt Kurzschluss, mit/ohne DMM): (a) **DMM `U_offen` und `U_last`** bestimmen `Ri` und Erregung (Teiler vs. Konstantstrom, DC vs. AC) unabhängig von der App-Formel; (b) **Offen/Kurzschluss** testen Hiltons `65.263`/`4.653` gegen Anschlag `65.535`/`0`; (c) **Kurvenform `raw(R)`** trennt Teiler/Hilton von linear/log/Leitwert; (d) **Phase E/F** klären Einfluss von Empfindlichkeitsknopf und Sprungantwort.
- **9. Öffnen noch nötig?** Vorerst **nein**. Erst wenn Phase C–F Widersprüche (z. B. Pulserregung, geschaltete Bereiche, nicht nachbildbare Auto-SET/BM-Logik) zeigen, ist Öffnen (plus Oszilloskop an der Buchse) zu prüfen.
- **10. Moderne Eigenentwicklung:** Batteriebetrieben (oder Ladesperre) + nRF52840 (BLE-UART, gleiche Datenzeilen) + zweipolige passive Strombegrenzung (≤ 50 µA auch im Einzelfehler) + ratiometrischer Teiler/Brücke direkt am 18-/24-Bit-Sigma-Delta-ADC, extern werkskalibriert (5 kΩ / 12,5 kΩ), ohne interne Mux-Kalibrierung.

---

### 3) Variantenvergleich

| Kriterium | A: Analogbrücke (Hilton Mk4) | B: Brücke + OP + 12/16-Bit-ADC + BLE | C: Passiver Teiler/Brücke + 18/24-Bit-ADC + BLE |
|---|---|---|---|
| **Auflösung** | Analog im Nadelband; **kein** abs. 16-Bit-Rohwert | 12-Bit zu grob; 16-Bit + Gain knapp | Hoch (16–20+ rauschfreie Bit über vollen TA-Bereich) |
| **Rauschen** | Niedrig (analog), LM324 1/f | Mittel (Brücke + OP + Referenz + ADC) | Sehr niedrig (PGA + ΣΔ-Filter bei 64 Hz) |
| **Drift** | Hoch (Poti, LM324, LM385) | Mittel (OP-Offset/Gain, außer ratiometrisch) | Gering (ratiometrisch hebt U_exc-Drift auf) |
| **Messgeschw.** | Sofort analog, keine 64-Hz-Daten | Hoch (64 Hz problemlos) | 64 Hz problemlos (inkl. 50/60-Hz-Filter) |
| **Nadeldynamik** | Mechanisches Messwerk | RC + Software-Filter | Digital exakt an Phase F anpassbar |
| **Stromverbrauch** | Sehr niedrig (ohne BLE) | Niedrig–mittel (BLE dominiert) | Niedrig–mittel (BLE dominiert) |
| **Bauteilkosten** | Gering (ohne Digitalteil; erfüllt Ziel nicht) | Mittel–höher (Präzisions-OP, Ref., ADC/DAC) | Gering–mittel (wenige Teile, ~3–5 € ADC) |
| **Kalibrierung** | Hoch (mechanisch + Trimmpotis) | Hoch (Offset/Gain/Brücke) | Gering (nur Software-Konstanten, keine Potis) |
| **Sicherheit (1-Fehler)** | Hoch bei Batterie + Serien-R | Hoch mit Batterie/BLE + 2-pol. Begrenzung | Hoch (weniger aktive Knoten vor dem ADC) |
| **Reproduzierbarkeit** | Gering (Poti-Streuung) | Mittel | Hoch (0,1-%-R + Digitalkalibrierung) |
| **Serien-Kit-Eignung** | **Ungeeignet** (falsches Ausgangsformat) | **Bedingt** (unnötiger Analogaufwand) | **Am besten geeignet** |

---

### 4) Annahmen behalten / korrigieren / verwerfen
- **Behalten:** Ziel identischer Datenzeilen (64 Hz, ±1–3 Stufen), Batterie + BLE, Messung an identischen 0,1-%-Präzisionswiderständen, Messrunde A–G am geschlossenen Gerät, keine Übernahme von `US 8,121,676 B2` vor Rechtsprüfung.
- **Korrigieren:**
  - *„24-Bit-ADC zwingend“* → rechnerisch genügen 16 Bit (mit Gain/Halbbrücke) bzw. 18 Bit; 24-Bit-ΣΔ ist aber meist die einfachste Gesamtlösung.
  - *„Hilton-Formel bestätigt mindwalker“* → folgt zwingend aus den drei Normpunkten und ist nur Hypothese D bis Phase C.
  - *„Analogbrücke spart heute Komplexität“* → gilt nur mit manuellem TA-Poti, nicht für absolute 16-Bit-Ausgabe.
- **Verwerfen:** 12-Bit-ADC mit analogem Bereichsumschalter; Ableitung der Nadeldynamik aus historischen Bauplänen/exscn/Theremino; sofortiges Öffnen vor Phase C–F.

---

### 5) Risiken / offene Punkte
- **Rechtsstatus `US 8,121,676 B2` / `USRE45664E1`:** Ansprüche vor kommerziellem Kit juristisch prüfen; bis dahin keine interne Mux-Mehrpunktkalibrierung verwenden.
- **Unbekanntes Original-Messprinzip:** Mindwalker 2A könnte gepulst, mit Konstantstrom oder Bereichsumschaltung arbeiten (erst Phase C + ggf. Oszilloskop klären das).
- **Firmware-Logik im Original:** Auto-SET-Verzögerung, Körperbewegung (`b1–b3`) und BD-Zähler müssen aus Realdaten noch charakterisiert werden.

---

### 6) Nächster praktischer Schritt
- **Messrunde A–D (besonders B und C an künstlichen Lasten mit und ohne DMM)** am geschlossenen mindwalker 2A gemäß [MESSUNG.md](file:///var/folders/7l/5w4vqkv548dcjvfy0w5p8bsm0000gn/T/kiteam.q5RUC4/repo/docs/MESSUNG.md) durchführen und anhand `U_offen`/`U_last` sowie `raw(R)` zunächst das reale Quellenmodell bestimmen, bevor ADC- oder Analogbauteile festgelegt werden.
