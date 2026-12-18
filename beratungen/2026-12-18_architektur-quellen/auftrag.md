# Auftrag des Besitzers (18.12.2026, wörtlich)

Neue Recherche von ChatGPT zu historischen und modernen E-Meter-Schaltungen. Lege beratungen/2026-12-18_architektur-quellen/ an.
1. Lade die Quellen selbst (WebFetch) und speichere kurze Auszüge mit Quellenangabe in quellen.md, damit die Experten offline lesen können: US2684670A, US3290589A (+ cos-specs.txt), US4300574A, US20080139957A1 (inkl. Rechtsstatus), Hilton index.htm, bmeter.htm (Mk3), Mk4.htm, das exscn-Forum, das Arduino-Projekt. Keine Schaltungen 1:1 übernehmen, nur Prinzipien.
2. Prüfe die Hilton-Formel TA = 0,941 + 5,559·R/(R+21250) gegen unsere TA-Rekonstruktion. Hinweis vom Cloud-Claude: Die Formel folgt zwingend aus Vorwiderstand + TA2=5k + TA3=12,5k + TA6,5 offen (Rs = 21 250 Ω), sie ist also keine unabhängige Bestätigung; unsere Formel ist linear im Rohwert mit TA(65535) ≈ 6,52.
3. Beratung nach ki-team/ABLAUF.md (max. 2 Runden) zu den 10 Fragen und dem Vergleich der Varianten A/B/C aus ChatGPTs Übergabe. ChatGPT sparsam (Kontingent knapp): nur eine kurze Runde-1-Frage zur Elektronik plus Runde 2.
4. Ergebnis: welche Annahmen behalten, korrigieren, verwerfen; welche Messungen am GESCHLOSSENEN Gerät die Messprinzipien unterscheiden (Messrunde C mit Vorhersagen der Hilton-Kurve ergänzen); ob das Öffnen noch nötig ist.
Das Gerät bleibt geschlossen (Entscheidung des Besitzers). Keine Hardwarebestellung außer den bereits freigegebenen Widerständen/Multimeter. Wissensbasis aktualisieren, committen, pushen.

## Stand 18.12.2026
- Schritt 1: erledigt bis auf exscn-Forum (Adresse fehlt) → `quellen.md`
- Schritt 2: erledigt → `hilton-pruefung.md`; Vorhersagen in docs/MESSUNG.md §3.0 verlinkt
- Schritt 3 und 4: erledigt nach Einfügen der Übergabe (`uebergabe_chatgpt.md`) → `ergebnis.md`. exscn-Forum und Arduino-Seite nachträglich gelesen (ohne technischen Nutzen).
