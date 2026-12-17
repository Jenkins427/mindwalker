# KI-Expertenteam – Claude (Leitung), ChatGPT/Codex, Google Antigravity

Stand 17.12.2026. Projektunabhängig: Der Ordner `ki-team/` kann in jedes andere Repository kopiert werden (dazu `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` übernehmen und den Projektteil anpassen).

## 1. Architektur (die einfachste zuverlässige Lösung)

```
Du ──► Claude Code auf deinem Mac (Projektleiter, liest CLAUDE.md)
          │  ruft per Kommandozeile auf (offizielle Headless-Modi):
          ├─► codex exec  (ChatGPT-Anmeldung, Sandbox read-only)      = ChatGPT/Codex
          ├─► agy -p      (Google-Anmeldung, --sandbox)               = Antigravity
          └─► claude -p   (frische Claude-Instanz, nur Lesen)         = unabhängige Claude-Erstmeinung
          Wissensbasis: Git-Repository (docs/, beratungen/), nicht die Chatverläufe
```

- **Kein Server, kein MCP, keine API-Schlüssel.** Ein kleines Shell-Skript (`frage.sh`) ruft die drei offiziellen Kommandozeilenprogramme auf. Die Ablaufregeln stehen in `ABLAUF.md` und `CLAUDE.md`, sodass jede neue Claude-Code-Sitzung sie automatisch kennt.
- **Warum auf dem Mac und nicht in der Cloud-Sitzung:** Die Anmeldungen von Codex und Antigravity liegen nur auf deinem Mac und sollen dort bleiben (keine Weitergabe von Zugangsdaten). Die Cloud-Sitzung von claude.ai hat keinen Zugriff auf deinen Mac (der freigegebene Ordner „Wissen“ ist für Cloud-Sitzungen gesperrt). Darum koordiniert eine **lokale** Claude-Code-Sitzung.
- **Isolation:** Jeder Experte arbeitet in einer frischen Kopie des Repositorys. Änderungen dort werden verworfen und protokolliert. Nur Claude (Projektleiter) ändert das echte Repository.

## 2. Kosten

| Baustein | Kosten | Grundlage |
|---|---|---|
| Claude Code (`claude`, `claude -p`) | 0 € zusätzlich | im Claude-Pro-Abo enthalten; nutzt dein Pro-Kontingent |
| Codex CLI (`codex exec`) | 0 € zusätzlich | Anmeldung „Sign in with ChatGPT“; nutzt das Kontingent des ChatGPT-Plans |
| Antigravity CLI (`agy -p`) | 0 € | kostenloser Google-Zugang mit Kontingent |
| Skripte, Wissensbasis, GitHub | 0 € | öffentliches Repository |

**Keine** API-Schlüssel (die würden pro Aufruf abrechnen). Die Skripte setzen keinen `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` oder `GEMINI_API_KEY`; ist einer davon in deiner Shell gesetzt, warnt `pruefe_umgebung.sh`.

## 3. Grenzen der Kontingente

- **Claude Pro:** Claude Code teilt sich das Kontingent mit claude.ai (Fenster von 5 Stunden plus Wochenlimit). Eine Beratung mit zwei Runden braucht spürbar mehr als eine normale Frage.
- **ChatGPT/Codex:** Codex nutzt das Kontingent des ChatGPT-Plans. Bei einem **gemeinsam genutzten** Zugang teilen sich alle Nutzer dieses Kontingent.
- **Antigravity kostenlos:** Das Kontingent ist begrenzt. Die genauen Zahlen sind öffentlich nicht verbindlich dokumentiert; `agy` zeigt den Verbrauch mit `/usage`.
- Ist ein Kontingent erschöpft, meldet `frage.sh` den Status `limit`. Claude dokumentiert das in der Beratung und arbeitet mit den verfügbaren Systemen weiter. **Eine fehlende Antwort zählt nie als Zustimmung.**

## 4. Wichtiger Hinweis zum gemeinsam genutzten ChatGPT-Zugang

Die Nutzungsbedingungen von OpenAI erlauben nicht, Zugangsdaten eines Kontos mit anderen zu teilen. Erlaubt ist ein **eigener Platz** in einem ChatGPT-Business-Arbeitsbereich (jede Person meldet sich mit ihrer eigenen E-Mail an). Ist dein Zugang so ein eigener Platz, kannst du ihn für Codex verwenden. Teilt ihr euch ein einzelnes Plus- oder Pro-Konto, sollte Codex **nicht** mit diesem Konto angemeldet werden. Alternativen: ein eigener Platz, ein eigenes Plus-Abo oder vorerst nur Claude + Antigravity (siehe Rückfrage in der Übergabe).

## 5. Einrichtung (einmalig, ca. 15 Minuten)

Im Terminal des Macs:
```bash
git clone https://github.com/Jenkins427/mindwalker.git ~/mindwalker
```
```bash
bash ~/mindwalker/ki-team/pruefe_umgebung.sh
```
Fehlende Programme installiert das Skript nicht selbst, es zeigt die offiziellen Befehle:
```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```
```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```
Einmal interaktiv anmelden (Browser öffnet sich): `codex` → „Sign in with ChatGPT“ (nur mit eigenem Platz, siehe Abschnitt 4); `agy` → „Continue with Google“; `claude` → mit dem Pro-Konto anmelden.

Danach der echte Verbindungstest:
```bash
bash ~/mindwalker/ki-team/test_kommunikation.sh
```

Arbeiten: Claude-Desktop-App → **Code** → als Ordner `~/mindwalker` wählen (lokale Sitzung, nicht Cloud) **oder** im Terminal `cd ~/mindwalker && claude`. Dann einfach den Auftrag stellen, z. B. „Analysiert gemeinsam die Platinenfotos in fotos/ und schlagt Bauteile für den Nachbau vor.“

## 6. Was unvermeidbar manuell bleibt

1. Programme einmal installieren und **einmal im Browser anmelden** (Sicherheitsregel der Anbieter; Claude darf keine Passwörter eingeben).
2. Die Koordination in einer **lokalen** Claude-Code-Sitzung starten (claude.ai im Browser oder die Cloud-Sitzung kann deine Mac-Programme nicht aufrufen).
3. Beim ersten Aufruf von `codex`/`agy` durch Claude fragt Claude Code einmal um Erlaubnis für den Befehl `ki-team/frage.sh` – mit „immer erlauben“ für dieses Projekt bestätigen. Weitere Sicherheitsabfragen bleiben aktiv.
4. Entscheidungen mit Kosten, Bestellungen und Veröffentlichungen bestätigst du selbst.
5. Fotos und Messungen am Gerät macht nur der Besitzer.

## 7. Dateien

| Datei | Zweck |
|---|---|
| `ki-team/ABLAUF.md` | verbindlicher Beratungsablauf, Entscheidungsregeln, Ergebnisformat |
| `ki-team/frage.sh` | fragt einen Experten (isolierte Kopie, Zeitlimit, Status) |
| `ki-team/pruefe_umgebung.sh` | zeigt installierte Programme und Anmeldestatus (ohne Zugangsdaten) |
| `ki-team/test_kommunikation.sh` | echter Verbindungstest mit allen drei Systemen |
| `CLAUDE.md` / `AGENTS.md` / `GEMINI.md` | Rollen für Claude, Codex und Antigravity (werden automatisch gelesen) |
| `docs/ENTSCHEIDUNGEN.md` | Entscheidungen, verworfene Ansätze, offene Fragen |
| `beratungen/` | Protokolle aller Beratungen (Fragen, Einzelantworten, Ergebnis) |
