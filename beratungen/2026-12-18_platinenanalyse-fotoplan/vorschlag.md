# Entscheidungsvorschlag Runde 2 – Platinenanalyse mindwalker 2A

Vorschlag: `docs/PLATINENANALYSE.md` (zusammengeführt aus Claude, ChatGPT und Antigravity, Runde 1) wird die verbindliche Anleitung und Checkliste für die Platinenanalyse. Keine Hardwareentscheidung.

## Änderungen gegenüber den Einzelentwürfen und Gegenargumente aus Runde 1
1. **„24-Bit-Delta-Sigma nötig“ (TECHNIK-UEBERGABE §6) wird zur unbelegten Hypothese herabgestuft.** ChatGPT: 62,5 µV / 35 µV = 1,79; zweifache Verstärkung vor einem 16-Bit-Wandler käme rechnerisch darunter. Claude hat nachgerechnet: korrekt. Entscheidend sind effektives Rauschen und Aussteuerung → erst nach Messdaten.
2. **Vorher-/Nachher-Referenz ist Pflicht** (Antigravity), aber **an einem festen Widerstand und mit denselben Batterien** (Claude): Antigravity schlug 30 s am offenen Eingang mit frischen Batterien vor. Einwand: Am offenen Eingang steht der Rohwert vermutlich am Anschlag, dort sind Niveau und Rauschen nicht vergleichbar; ein Batteriewechsel zwischen vorher und nachher vermischt zwei Einflüsse. **Folge: Ohne gelieferte Widerstände wird mit dem Öffnen gewartet.**
3. **Fotos nicht automatisch ins öffentliche Repository** (`fotos/` in `.gitignore`); Veröffentlichung entscheidet der Besitzer.
4. **Oszilloskop nur bei Batteriebetrieb mit abgezogenem USB** (Masseschleife über PC), Tastkopfmasse definiert oder differentiell (ChatGPT: differentiell).
5. Ergänzt: RC-Ladezeit als mögliches Messprinzip ohne ADC, Schaltkontakte der Buchse, digitale Potis (ChatGPT); versteckte Schrauben, Abbruch bei Klemmen, Lesbarkeitskontrolle am Mac vor dem Schließen, keine Person an die Buchse (Antigravity); kapazitive Last 1–10 nF als zusätzliche Messung (Claude).
6. Typische Fehlschlüsse sind in der Checkliste je Block genannt (ChatGPT).

## Frage an jede Instanz
ZUSTIMMUNG / ZUSTIMMUNG MIT AUFLAGEN / ABLEHNUNG zu: (a) Anleitung und Checkliste technisch geeignet, (b) weitere Tests vor dem Öffnen nötig?, (c) Umsetzung (Besitzer öffnet und fotografiert nach dieser Anleitung) empfohlen. Kurze Begründung; Auflagen nur bei konkretem, überprüfbarem Fehler.
