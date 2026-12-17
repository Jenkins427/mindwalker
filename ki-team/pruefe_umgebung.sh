#!/usr/bin/env bash
# Prüft auf dem Mac, was für das KI-Team installiert und angemeldet ist. Gibt KEINE Zugangsdaten aus.
#   bash ki-team/pruefe_umgebung.sh
set -u
echo "== System =="; sw_vers 2>/dev/null | tr '\n' ' '; echo; uname -m
for b in git gh node python3 rsync claude codex agy; do
  if command -v "$b" >/dev/null 2>&1; then printf '%-8s %s\n' "$b" "$("$b" --version 2>/dev/null | head -1)"; else printf '%-8s FEHLT\n' "$b"; fi
done
echo "== Anmeldungen =="
command -v codex >/dev/null && { codex login status >/dev/null 2>&1 && echo "codex: angemeldet ($(codex login status 2>&1 | head -1))" || echo "codex: NICHT angemeldet -> einmal 'codex' starten, 'Sign in with ChatGPT'"; }
command -v agy   >/dev/null && { agy login --status >/dev/null 2>&1 && echo "agy: angemeldet" || echo "agy: NICHT angemeldet -> einmal 'agy' starten, 'Continue with Google'"; }
command -v claude >/dev/null && echo "claude: Anmeldung wird beim Verbindungstest geprüft"
command -v gh >/dev/null && { gh auth status >/dev/null 2>&1 && echo "gh: angemeldet" || echo "gh: nicht angemeldet (optional)"; }
echo "== Fehlende Programme installieren (einmalig) =="
command -v codex >/dev/null || echo "  curl -fsSL https://chatgpt.com/codex/install.sh | sh"
command -v agy   >/dev/null || echo "  curl -fsSL https://antigravity.google/cli/install.sh | bash"
command -v claude >/dev/null || echo "  Claude Code: siehe https://code.claude.com/docs (im Pro-Abo enthalten)"
echo "== Kostenschutz =="
for k in ANTHROPIC_API_KEY OPENAI_API_KEY CODEX_API_KEY GEMINI_API_KEY; do [ -n "${!k:-}" ] && echo "  WARNUNG: $k ist gesetzt – würde ggf. pro Aufruf abrechnen. Für das KI-Team nicht nötig (unset $k)."; done
echo "  (keine Warnung = es werden nur die Abo-Anmeldungen genutzt)"
