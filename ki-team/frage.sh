#!/usr/bin/env bash
# Fragt EINEN Experten des KI-Teams und speichert die Antwort.
#   ki-team/frage.sh <chatgpt|antigravity|claude> <prompt-datei> <antwort-datei> [timeout-sekunden]
# Jeder Experte arbeitet in einer frischen, isolierten Kopie des Repositorys (git clone --local).
# Änderungen dort gehen nicht ins Original. Es werden keine Zugangsdaten weitergegeben:
# jedes Werkzeug nutzt nur seine eigene, auf diesem Mac gespeicherte Anmeldung.
# Ergebnis: <antwort-datei> (Text) und <antwort-datei>.status (ok | limit | fehler | keine-antwort | nicht-installiert)
set -u
WER="${1:?Experte fehlt}"; PROMPT="${2:?Prompt-Datei fehlt}"; OUT="${3:?Antwort-Datei fehlt}"; SECS="${4:-900}"
REPO="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$(dirname "$OUT")"
# absolute Pfade: das Skript wechselt unten in die isolierte Kopie (relative Pfade gingen dort verloren)
OUT="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"; ERR="$OUT.stderr"; : > "$OUT"; : > "$ERR"
status(){ echo "$1" > "$OUT.status"; echo "[$WER] $1"; }
case "$WER" in chatgpt) BIN=codex;; antigravity) BIN=agy;; claude) BIN=claude;; *) echo "unbekannt: $WER"; exit 2;; esac
command -v "$BIN" >/dev/null 2>&1 || { status nicht-installiert; exit 3; }
WORK="$(mktemp -d "${TMPDIR:-/tmp}/kiteam.XXXXXX")"
git clone --quiet "$REPO" "$WORK/repo" 2>/dev/null || cp -R "$REPO/." "$WORK/repo"
# nicht eingecheckte Arbeitsstände (z. B. neue Beratungsdateien) mitgeben
if command -v rsync >/dev/null 2>&1; then rsync -a --exclude .git "$REPO/" "$WORK/repo/" 2>/dev/null
else (cd "$REPO" && tar --exclude=.git -cf - .) | (cd "$WORK/repo" && tar -xf -) 2>/dev/null; fi
TEXT="$(cat "$PROMPT")"
run(){ "$@" & local pid=$!; ( sleep "$SECS"; kill -TERM "$pid" 2>/dev/null ) & local w=$!; wait "$pid"; local rc=$?; { kill "$w"; wait "$w"; } 2>/dev/null; return $rc; }
cd "$WORK/repo" || exit 4
case "$WER" in
  chatgpt)     run codex exec --sandbox read-only --output-last-message "$OUT" "$TEXT" >/dev/null 2>>"$ERR"; RC=$? ;;
  antigravity) run agy -p "$TEXT" --sandbox --output-format text >"$OUT" 2>>"$ERR"; RC=$? ;;
  claude)      run claude -p "$TEXT" --allowedTools "Read,Grep,Glob" --output-format text >"$OUT" 2>>"$ERR"; RC=$? ;;
esac
CHANGED="$(git status --porcelain 2>/dev/null | head -20)"
[ -n "$CHANGED" ] && printf '\n[Hinweis: Der Experte hat in seiner isolierten Kopie Dateien verändert (verworfen):]\n%s\n' "$CHANGED" >> "$ERR"
cd / && rm -rf "$WORK"
if grep -qiE 'usage limit|rate limit|quota|limit reached|too many requests|429' "$ERR" "$OUT" 2>/dev/null && [ "$RC" -ne 0 -o ! -s "$OUT" ]; then status limit
elif [ ! -s "$OUT" ]; then status keine-antwort
elif [ "$RC" -ne 0 ]; then status fehler
else status ok; fi
