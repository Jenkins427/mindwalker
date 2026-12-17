#!/usr/bin/env bash
# Echter Verbindungstest: schickt jedem Experten eine kleine Frage und prüft die Antwort.
#   bash ki-team/test_kommunikation.sh
set -u
D="$(cd "$(dirname "$0")/.." && pwd)/beratungen/_verbindungstest_$(date +%Y%m%d-%H%M%S)"; mkdir -p "$D"
cat > "$D/frage.md" <<'Q'
Verbindungstest des KI-Teams. Lies die Datei docs/PROJEKTSTAND.md und antworte in genau zwei Zeilen:
Zeile 1: TEAMTEST-OK
Zeile 2: die App-Version, die in der ersten Zeilen von docs/PROJEKTSTAND.md genannt wird.
Q
for w in chatgpt antigravity claude; do bash "$(dirname "$0")/frage.sh" "$w" "$D/frage.md" "$D/$w.md" 300 & done; wait
echo "== Ergebnis =="
for w in chatgpt antigravity claude; do
  s="$(cat "$D/$w.md.status" 2>/dev/null)"; a="$(grep -m1 -o 'TEAMTEST-OK' "$D/$w.md" 2>/dev/null)"; v="$(grep -m1 -oE '20[0-9]{2}-[0-9]{2}-[0-9]{2}-r[0-9]+' "$D/$w.md" 2>/dev/null)"
  printf '%-12s Status: %-15s Antwort erkannt: %-4s Version gelesen: %s\n' "$w" "$s" "${a:+ja}" "${v:-–}"
done
echo "Protokoll: $D"
