# Beratungsablauf des KI-Teams (verbindlich)

## Wann beraten?
Claude entscheidet selbst. Einfache Aufgaben (Fehler beheben, Doku, Routine) erledigt Claude allein. Eine Beratung lohnt sich bei Architektur- und Hardwareentscheidungen, Statistik/Mathematik, Sicherheitsfragen, Auswertung von Messdaten und allem mit Kosten.

## Ablauf (höchstens 2 Runden)
1. **Auftrag zerlegen.** Ordner `beratungen/JJJJ-MM-TT_thema/` anlegen. `auftrag.md` schreiben: Frage, Kontext, relevante Dateien (Pfade im Repo), Randbedingungen, gewünschtes Antwortformat. Keine privaten oder projektfremden Daten.
2. **Claudes eigene Position zuerst** in `claude_runde1.md` festhalten, **bevor** die anderen Antworten gelesen werden.
3. **Runde 1, unabhängig:** `frage.sh chatgpt …` und `frage.sh antigravity …` parallel; optional `frage.sh claude …` für eine frische, unbeeinflusste Claude-Meinung.
4. **Auswerten:** Übereinstimmungen, Widersprüche, Fehler. Strittige Punkte möglichst durch Rechnung, Test oder Quelle klären (Claude führt sie aus).
5. **Runde 2:** Allen denselben **Entscheidungsvorschlag** (`vorschlag.md`) mit den Gegenargumenten aus Runde 1 vorlegen. Jede Instanz antwortet mit ZUSTIMMUNG / ZUSTIMMUNG MIT AUFLAGEN / ABLEHNUNG plus Begründung.
6. **Weitere Runde nur** bei einem konkreten, erheblichen technischen Problem (in `ergebnis.md` begründen).
7. `ergebnis.md` schreiben (Format unten), `docs/ENTSCHEIDUNGEN.md` und ggf. `docs/PROJEKTSTAND.md` aktualisieren, committen.

## Entscheidungsregeln
- Jede Instanz denkt und argumentiert eigenständig; keine Zustimmung aus Höflichkeit.
- Überprüfbare Argumente (Rechnung, Test, Datenblatt, Quelle) gehen vor Mehrheit.
- „Einstimmig“ nur, wenn alle drei in Runde 2 ausdrücklich zugestimmt haben. Status `limit`, `fehler` oder `keine-antwort` = **keine Zustimmung**, wird als solche ausgewiesen.
- Bleibt ein wesentlicher Widerspruch, bekommt der Besitzer beide Positionen und Claudes begründete Empfehlung.
- Geklärte Fragen werden nur mit neuer Erkenntnis wieder geöffnet. Keine Ausweitung des Umfangs ohne praktischen Nutzen. Sobald der nächste praktische Schritt ausreichend abgesichert ist, wird er empfohlen.

## Prompt-Vorlage für Experten (Runde 1)
```
Du bist unabhängiger technischer Experte im KI-Team (Rolle: <Schwerpunkt>). Lies zuerst AGENTS.md und die genannten Dateien.
Arbeite eigenständig, stimme nicht aus Höflichkeit zu, kennzeichne Annahmen und Unsicherheiten.
Du hast nur Lesezugriff; ändere keine Dateien.
AUFGABE: <...>
DATEIEN: <...>
ANTWORTFORMAT: 1) Ergebnis in 3–5 Sätzen 2) Begründung mit überprüfbaren Argumenten 3) Risiken/offene Punkte 4) Empfehlung für den nächsten praktischen Schritt
```

## Ergebnisformat für den Besitzer (`ergebnis.md` und Antwort im Chat)
```
### Gemeinsame Entscheidung – <Projekt>: <Thema>
| Fragestellung | Claude | ChatGPT | Antigravity |
|---|---|---|---|
| Lösung technisch geeignet | … | … | … |
| Weitere Tests notwendig | … | … | … |
| Umsetzung empfohlen | … | … | … |
(Antwortstatus je System angeben, z. B. „keine Antwort (Limit)“)
**Gemeinsame Empfehlung** · **Begründung** · **Kosten** · **Restrisiken** · **Nächster Schritt** (inkl. was vom Besitzer gebraucht wird)
Protokoll: beratungen/<ordner>/
```

## Sicherheit
Keine Passwörter, Cookies oder Tokens weitergeben; jedes Programm nutzt nur seine eigene Anmeldung. Keine API-Schlüssel ohne Zustimmung des Besitzers. Keine Bestellungen, Zahlungen, Veröffentlichungen oder destruktiven Änderungen ohne Auftrag. Keine Umgehung von Limits. Sicherheitsabfragen nicht pauschal abschalten (kein `--dangerously-skip-permissions`).
