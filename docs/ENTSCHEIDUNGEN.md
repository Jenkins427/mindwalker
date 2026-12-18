# Entscheidungen, verworfene Ansätze, offene Fragen – mindwalker

Dauerhafte Wissensbasis, unabhängig von Chatverläufen. Neue Einträge oben; jede Entscheidung mit Datum, Quelle (Beratung/Prüfung) und Begründung.

## Getroffene Entscheidungen
| Datum | Entscheidung | Begründung / Quelle |
|---|---|---|
| 18.12.2026 | **Transkript lokal**: Whisper läuft im Browser (WebGPU/WebAssembly), Ton verlässt den Rechner nicht; nur Programm (jsDelivr) und Sprachmodell (Hugging Face) werden einmalig geladen – CSP dafür erweitert. Live-Spracherkennung des Browsers verworfen (sendet Ton an Google/Apple). Zeitfenster je Aussage: Anfang bis 3 s nach Ende; Marker ab 0,05 TA, keine Deutung | Besitzer, Umsetzung Claude |
| 18.12.2026 | Anzeige modernisiert nach Beratung mit ChatGPT (`beratungen/2026-12-18_design-anzeige`); Design „Klassisch“ aus der Auswahl genommen (Code bleibt), Nadelglättung abgeschafft – Nadel immer direkt; Demo-Knopf nur mit `?demo`; Teams-Design behält Türkis | Besitzer |
| 18.12.2026 | **Keine Herstellerrolle für den Besitzer.** Vorrang: Supervision mit vorhandenen Geräten + Web-App. Eigenbau nur zur eigenen Nutzung (keine CE). Abgabe an Klienten/Kollegen nur über externen Hersteller mit eigener CE/EAR/Haftung. Keine medizinischen Aussagen. (Claude + ChatGPT übereinstimmend; Antigravity Limit) | Besitzer, Beratung |
| 18.12.2026 | **Projektziel präzisiert:** günstiges, sicheres Kundengerät für Online-Sitzungen (Dosen + kleine Elektronik, Web-App, Live-Nadel beim Besitzer). Gleichwertigkeit mit dem mindwalker in TA, Empfindlichkeit, Nadelreaktion und Ruhe; Messrunde A–G bleibt **vollständig** (Besitzer: keine Abstriche an der Qualität); eingespart werden nur weitere theoretische Prüfschleifen und Statistik-Verfeinerungen ohne neue Messdaten. Für Kundengeräte später CE und Personensicherheit klären | Besitzer |
| 18.12.2026 | Multimeter: zunächst vorhandenes **AstroAI AM33B** (10 MΩ); UT161E/UT61E+ nur bei Bedarf. Bestellung beschränkt auf Widerstände Stufe 1, Klinkenstecker, Krokodilkabel, Steckbrett, Batterien (≈ 50–75 €) | Besitzer, Empfehlung Claude |
| 18.12.2026 | **Gerät wird doch geöffnet**, aber erst nach Messrunde B/C am geschlossenen Gerät: zuerst Messrunde B und C am **geschlossenen** Gerät (zugleich Vorher-Referenz), dann zerstörungsfrei öffnen und fotografieren nach `docs/PLATINENANALYSE.md` (Trimmer nicht berühren, Fotos privat), danach Nachher-Vergleich am selben Widerstand; ersetzt „Gerät bleibt geschlossen“. Hardwareregel unverändert (keine Hardwareentscheidung vor Auswertung von Messrunde A–F) | Besitzer, nach Abwägung Nutzen/Risiko mit Claude |
| 18.12.2026 | **Architektur-Arbeitshypothese Variante C**: Teiler/passive Halbbrücke → ΔΣ-ADC mit externer Referenz (ratiometrisch) → nRF52840, gleiche Datenzeilen; B nur falls C das Rauschen nicht erreicht; A (rein analog) als Produktweg verworfen | beratungen/2026-12-18_architektur-quellen/ergebnis.md, einstimmig mit Auflagen |
| 18.12.2026 | Regel ersetzt: „keine Hardwareentscheidung vor Platinenanalyse“ → „**keine Hardwareentscheidung vor Auswertung von Messrunde A–F**“ | Folge der Besitzerentscheidung „Gerät bleibt geschlossen“; Auflage ChatGPT/Antigravity |
| 18.12.2026 | Auflösung korrigiert: bei ≤ 50 µA im Kurzschluss und Ri ≈ 21,25 kΩ **≤ 17,5 µV je Rohwertstufe** (statt 35 µV); nötig ≈ 17–18 Bit rauschfrei im genutzten Bereich | Rechnung Claude/ChatGPT/Antigravity |
| 18.12.2026 | Brücke und Teiler sind am geschlossenen Gerät nicht unterscheidbar (gleiche Ersatzquelle); unterscheiden: U₀/Ri vs. Konstantstrom vs. Puls, Rohwert ↔ Klemmenspannung, Offset bei Kurzschluss | ChatGPT Runde 1 |
| 18.12.2026 | ~~Gerät bleibt geschlossen~~ (überholt, s. oben); Platinenanalyse ausgesetzt, Messprinzip zuerst über Messrunde A–G am geschlossenen Gerät unterscheiden | Besitzer |
| 18.12.2026 | Hilton-Formel TA = 0,941 + 5,559·R/(R+21250) ist **keine unabhängige Bestätigung**: folgt zwingend aus TA 2 = 5 k, TA 3 = 12,5 k, TA 6,5 = offen (Ri = 21 250 Ω); bleibt als Hypothese (Modell D mit festem Ri) mit Vorhersagen für Phase C | beratungen/2026-12-18_architektur-quellen/hilton-pruefung.md; Hinweis Cloud-Claude |
| 18.12.2026 | Teilerprinzip mit interner Mehrpunktkalibrierung (US 8,121,676 B2, Ablauf laut Google 17.06.2027; Reissue USRE45664E1 evtl. aktiv) **nicht übernehmen**, bevor der Rechtsstatus geprüft ist | quellen.md §4 |
| 18.12.2026 | Platinenanalyse nach `docs/PLATINENANALYSE.md`: Vorher-/Nachher-Referenz an festem Widerstand mit denselben Batterien (Öffnen erst nach Lieferung der Widerstände); Fotos in `fotos/` (gitignored, Veröffentlichung entscheidet Besitzer); Oszilloskop nur im Batteriebetrieb ohne USB | Beratung beratungen/2026-12-18_platinenanalyse-fotoplan (Zustimmung aller drei, ChatGPT mit umgesetzten Auflagen) |
| 18.12.2026 | „24-Bit-Delta-Sigma nötig“ (TECHNIK-UEBERGABE §6) ist unbelegte Hypothese: 62,5/35 µV = 1,79, zweifache Verstärkung würde rechnerisch reichen | ChatGPT, nachgerechnet von Claude |
| 18.12.2026 | `ki-team/frage.sh`: Antwortpfade absolut (relative gingen in der gelöschten Kopie verloren) | eigener Fund |
| 18.12.2026 | Verbindungstest auf dem Mac bestanden: ChatGPT (codex 0.179.0), Antigravity (agy 1.6.0, Starter-Kontingent), Claude (2.1.341) antworten automatisch und lesen das Repository | Protokoll beim Besitzer, beratungen/_verbindungstest_20261218-002859 |
| 17.12.2026 | KI-Team: Claude (lokale Claude-Code-Sitzung auf dem Mac) koordiniert; ChatGPT über `codex exec`, Antigravity über `agy -p`; Wissensbasis = dieses Repository | offizielle Headless-Modi, keine API-Kosten, keine Weitergabe von Zugangsdaten (ki-team/README.md) |
| 17.12.2026 | Erst Platinenanalyse des Originals (zerstörungsfrei öffnen, Fotos), theoretische Prüfschleifen pausiert, keine Hardwareentscheidungen bis dahin | Besitzer |
| 17.12.2026 | r6: Zufallspause vor jedem Sprungzyklus (Standard) | ChatGPT Nr. 5 P1.1: 44 % Fehlalarme bei Störung mit Zyklusfrequenz; Simulation r6 < 2 % |
| 17.12.2026 | Messrunde A–G an künstlichen Lasten freigegeben, Phase F mit Negativkontrollen bei 3 und 4 s | ChatGPT Nr. 5 |
| 17.12.2026 | Hardwarebestellung (Widerstände, Multimeter, Zubehör) freigegeben; ADC und endgültige Analoghardware erst nach Platinenanalyse, Messdaten und Oszilloskop | ChatGPT Nr. 4/5, Besitzer |
| 12/2026 | Sprungauswertung: gepaarte Zyklen, disjunkte Plateaus, SE = max(naiv, Newey-West), t-Verteilung | ChatGPT Nr. 4, Simulation Claude |
| 12/2026 | Nachbau sendet dieselben Datenzeilen wie das Original; App bleibt unverändert, nur Bluetooth-Transport kommt dazu | Konsens Claude/ChatGPT |
| 12/2026 | Nachbau: Batterie + Bluetooth (nRF52840 bevorzugt), galvanisch getrennt vom Computer | Konsens |
| 12/2026 | Gleichwertigkeit = innerhalb der Wiederholgenauigkeit des Originals, an denselben physischen Widerständen (Widerstands-ID) | Konsens |
| 12/2026 | Präzisionswiderstände 0,1 %, ≤ 25 ppm/K, Istwert messen (statt 0,01 %) | Konsens nach Abwägung |
| 12/2026 | Live-Übertragung per WebRTC mit Code + Freigabe + Prüfnummer, Bibliotheken lokal mit SRI | Sicherheitsprüfung |
| 12/2026 | Zeiger ohne Verzögerung als Standard, Glättung nur optional | Besitzer |

## Verworfene Ansätze
| Ansatz | Warum verworfen |
|---|---|
| Symmetrische Sprungschätzung mit überlappenden Fenstern (r4) | SE um Faktor ≈ 1,3 unterschätzt, 2,75 % statt 1 % Fehlalarme; nur noch Diagnose |
| Fester Schalttakt | periodische Störung im Takt → 100 % Schein-Sprünge |
| Nur ±20 % Variation der Schaltabstände | reicht bei Störung mit Zyklusfrequenz nicht (≈ 45 % Fehlalarme) |
| Keysight 34465A für den Start | unnötig teuer; Handmultimeter (z. B. UT61E+) reicht zunächst |
| Kopie fremder Schaltungen/Firmware | rechtlich und als Projektziel ausgeschlossen; eigenständige Entwicklung |
| Widerstand mit parallelem Kondensator als Test DC/Puls | nicht eindeutig, außerhalb „nur Widerstandslasten“ (ChatGPT Runde 2) |
| Variante A (rein analoge Brücke nach historischem Vorbild) als Produkt | liefert keinen absoluten 16-Bit-Rohwert/Datenstrom (Beratung architektur-quellen) |
| 12-Bit-ADC mit analoger Bereichsumschaltung | 16× zu grob, Schaltsprünge, Kalibrieraufwand |
| Nadeldynamik aus historischen Bauplänen ableiten | Messwerkmechanik nicht übertragbar; maßgeblich ist Phase F |
| Vorher-Referenz nur am offenen Eingang | Rohwert vermutlich am Anschlag, nicht vergleichbar |
| API-Schlüssel für die KI-Koordination | verursacht Kosten pro Aufruf; Abo-Anmeldungen reichen |

## Offene Fragen
- Zeilenrate 50 oder 64/s? Beobachtung 18.12.2026 ≈ 50/s; in Phase B bestimmen. Alle Angaben „64 Hz“ (Anforderungen, Aliasing-Rechnung, Simulator, Tests) danach anpassen.
- Versionsabfrage `V` blieb am 18.12.2026 ohne Antwort (Diagnose „Version: -“); früher FW 1.20 gelesen. Bei nächster Verbindung beobachten.
- Platine (18.12.2026): MAX1415 – Taktquelle, Datenrate (64 Hz?), PGA-Stufe, Referenz und Eingangsbeschaltung; nicht identifizierte Bauteile siehe PROJEKTSTAND §0. Anforderung „17–18 Bit“ angesichts des 16-Bit-Wandlers im Original neu bewerten (nach Messdaten, ggf. kurze Expertenrunde).
- Vor der Chipwahl: Fehlerbudget (Rauschen, Drift, Leckstrom inkl. Schutzdioden, Nichtlinearität); Netzbrummen bei 64 Hz (50 Hz → 14 Hz, 60 Hz → 4 Hz) – höher abtasten und digital filtern; „±1–3 Stufen“ statistisch definieren.
- Arbeitet das Original gepulst oder mit Offset (Hilton: Kurzschluss ≈ 4 650 statt 0)? → Phase C, DMM-AC, später Oszilloskop.
- Ist das Öffnen des Geräts später doch nötig? Erst nach Auswertung von Phase B–D entscheiden.
- Messprinzip (DC/Puls, Brücke/Teiler/Konstantstrom?), Referenz, Filter, ADC und Auflösung: zuerst über Messrunde B/C am geschlossenen Gerät, danach Platinenanalyse.
- TA-Formel am Gerät bestätigen.
- Statistik: Frequenzdurchlauf periodischer Störungen und Monte-Carlo-Kalibrierung des driftkorrigierten SE (pausiert bis nach der Platinenanalyse).
- Fall 63 (Browser im Hintergrund) mit echtem Gerät beobachten.
- ChatGPT-Zugang: eigener Business-Platz oder geteiltes Konto? (siehe ki-team/README.md, Abschnitt 4). Kontingent am 17.12.: nur noch 17 % Wochenlimit → ChatGPT sparsam einsetzen.
