# mindwalker Analog – Anleitung

**Link:** https://jenkins427.github.io/mindwalker/

## Am Mac (mit dem Meter)
1. Meter per USB anschließen und einschalten.
2. Den Link in **Google Chrome** öffnen (Safari kann keine USB-Geräte ansprechen).
3. **„Mit Meter verbinden“** → Gerät auswählen (z. B. „FT232R USB UART“) → **Verbinden**.
4. Unten steht „Input OK“, die Nadel läuft.

## Anzeige
- **Zifferblatt:** Traditionell (AutoSet) – Nadel wird beim Verlassen der Skala automatisch auf SET gesetzt (wie am Meter). Traditionell (Fortlaufend) – kein automatisches SET, eine zweite blasse Nadel kommt von der anderen Seite. Rund (1 oder 2 Nadeln).
- **Skala:** einfach (wie auf dem mw2A-Zifferblatt) oder traditionell (Kästchen).
- **Tonarm** oben links (wird wie im Original aus dem Nadelwert berechnet), **Empfindlichkeit** unten links, **BD-Zähler** unten rechts (blass = am Meter ausgeschaltet).
- **LED:** grün = SET, blau = Körperbewegung.
- **Einstellungen:** Graph-Zeitfenster, Nadelfarbe, Nadel-Bewegung (Standard: direkt ohne Verzögerung; „flüssiger“ nur als Test), Graph invertieren.

## Anzeige: Design, Zifferblatt, Skala, Uhr
Knopf **„Anzeige“** öffnet ein Fenster mit vier Auswahlen:
- **Design:** Hell & klar, Dunkel (wie Zoom/Meet), Seitenleiste (wie Teams). Gilt nur für das eigene Gerät.
- **Hintergrund Anzeige / Hintergrund Graph:** eigene Farbe wählen, „Standard“ setzt die Farbe des Designs zurück.
- **Zifferblatt:** Traditionell (AutoSet / Fortlaufend) oder Rund (1 oder 2 Nadeln).
- **Skala:** einfach oder traditionell (Kästchen). **Uhr:** analog, digital oder aus.

## Ansicht und Vollbild (wie bei Zoom/Meet)
- **Video groß:** Das Messfenster lässt sich an der Leiste „Verschieben“ frei ziehen (in den Ecken rastet es ein) und unten rechts in der Größe ändern. Doppelklick auf die Leiste setzt es zurück.
- **Zuschauer (Supervisor):** Wer über einen Einladungslink zuschaut, sieht nur die nötigen Knöpfe (kein Verbinden, Teilen, Diagnose, Mess-Assistent).
- **Supervisor spricht mit:** Beim Zuschauen „Mein Mikrofon senden“ / „Meine Kamera senden“ ankreuzen oder später oben **🎤 Mikrofon** / **📷 Kamera** antippen. Der Sender hört und sieht ihn, sobald er zugelassen ist.
- **Supervisor-Video ausblenden:** Beim Sender erscheint dann oben **👤 Zuschauer-Video**. Antippen blendet das Bild nur in der eigenen Ansicht aus – der Ton bleibt hörbar. Nochmal antippen zeigt es wieder.
- Der Demo-Modus ist ausgeblendet; zum Ausprobieren die Adresse mit `?demo` öffnen.
- **Ansicht: Standard** – Nadel und Graph, Video als kleines Fenster (verschiebbar, antippen = größer).
- **Ansicht: Nebeneinander** – links Nadel und Graph, rechts das Video; die Trennlinie lässt sich ziehen. Auf dem Handy hochkant: Video oben, Nadel unten.
- **Ansicht: Video groß** – Video füllt den Bildschirm, Nadel und Graph als Fenster unten links.
- **Ansicht: Nur Anzeige** – ohne Video.
- **Graph** blendet den Graph ein/aus. **⛶ Vollbild** (oder Taste F) – Bedienleisten verschwinden, ☰ oben rechts blendet sie wieder ein, Esc beendet.
- Die Ansicht gilt nur für das eigene Gerät; Zifferblatt, Skala usw. übernimmt der Zuschauer vom Sender.

## Tasten
| Taste | Funktion |
|---|---|
| Leertaste oder Klick aufs Zifferblatt | SET |
| ↑ / ↓ | Empfindlichkeit (wird vom Meter-Knopf überschrieben) |
| R / S / P | Aufnahme / Stopp / Play-Pause |
| F | Vollbild |

## Aufnahme
● startet (mit Ton, wenn „Ton aufnehmen“ an ist), ■ stoppt, 💾 speichert als `.mwjson` (Nadel, Tonarm, BD und Ton in einer Datei). 📂 öffnet eine Aufnahme, ▶ spielt sie ab, « » springen 10 s, Klick auf den Balken springt an die Stelle.

## Live teilen (iPhone, Supervisor)
1. Am Mac: **„Live teilen“** → optional „Ton mitsenden“ → **„Teilen starten“**. Es erscheinen Code und QR-Code.
2. Zuschauer: QR-Code scannen **oder** den Link öffnen → **„Zuschauen“** → Code und Namen eingeben → **Verbinden**.
3. Am Mac: **„Zulassen“** klicken. Jeder Zuschauer muss freigegeben werden; „Trennen“ wirft ihn raus, „Teilen beenden“ beendet alles. Jede Sitzung hat einen neuen Code.
- Daten und Ton gehen direkt und verschlüsselt von Gerät zu Gerät; ein kostenloser Vermittlungsdienst (PeerJS) stellt nur die Verbindung her.
- iPhone: Ton/Video evtl. per „🔊 Ton/Video aktivieren“ freischalten. Tipp: Teilen → „Zum Home-Bildschirm“.

## Kamera
Beim Teilen „Kamera mitsenden“ anhaken (auch während der Sitzung zu- und abschaltbar). Du siehst dein eigenes Bild klein im Zifferblatt, der Zuschauer sieht es ebenso. Bildfenster mit dem Finger/der Maus verschieben, kurz antippen = größer/kleiner.

## Sicherheit
- Jede Sitzung hat einen neuen Zufallscode; niemand kommt ohne deine Freigabe („Zulassen“) rein.
- **Prüfcode:** Vor dem Zulassen die 4-stellige Zahl beim Zuschauer erfragen. Ist sie gleich, ist die Verbindung direkt und niemand sitzt dazwischen.
- „Keine weiteren Zuschauer annehmen“ sperrt die Sitzung, sobald alle drin sind.
- Mikrofon und Kamera laufen nur, solange sie angehakt sind; eine rote Zeile zeigt an, dass gesendet wird.
- Ton, Bild und Nadeldaten gehen verschlüsselt direkt von Gerät zu Gerät; Aufnahmen bleiben nur auf deinem Rechner.
- Zuschauer können am Sender nichts steuern.
- Dein GitHub-Konto mit Zwei-Faktor-Anmeldung schützen – wer es übernimmt, könnte die Seite verändern.

## Wenn es nicht klappt
- **Gerät erscheint nicht:** anderes Kabel/USB-Port probieren, ohne Hub.
- **„Keine Daten vom Meter“:** Meter aus/an, „Trennen“ und neu verbinden.
- **Diagnose:** Knopf „Diagnose“ zeigt die Rohdaten; „Alles kopieren“ und an den Entwickler schicken.

## Mess-Assistent
Zum Vermessen des Original-Meters mit Testwiderständen (für einen Nachbau). Anleitung und Einkaufsliste: `docs/MESSUNG.md`.

## Noch nicht enthalten
- Alte Windows-Aufnahmen (`.mwd` + `.wav`) öffnen.
- Firmware-Updates des Meters.

## Transkript (automatisch, nur auf diesem Rechner)
- In der Aufnahmeleiste **„Ton aufnehmen“** und **„Transkript“** ankreuzen (Standard), dann ● Aufnahme. Das geht auch als Zuschauer/Supervisor: aufgenommen werden dann deine Stimme und die Nadel des Klienten.
- Nach ■ Stopp wandelt die App deine Sprache in Text um und lädt **`…_transkript.txt`** herunter: je Aussage die Zeit, Tonarm am Anfang → 3 s nach dem Ende, stärkster **Abfall ▼** und **Anstieg ▲** (ab 0,05 markiert; reine Messwerte, keine Deutung). Daneben gibt es den Link **„als Tabelle (CSV)“** für Numbers/Excel.
- Beim ersten Mal wird das Sprachmodell einmalig von Hugging Face geladen (Einstellung **„Transkript-Qualität“**: schnell ≈ 80 MB, gut ≈ 250 MB – Standard, sehr gut ≈ 1 GB). Danach bleibt es im Browser gespeichert. **Der Ton verlässt den Rechner nicht.**
- Beim Speichern (💾) steht das Transkript zusätzlich in der Aufnahmedatei.
- **Nachträglich:** Eine gespeicherte Aufnahme mit 📂 öffnen → in der Leiste **„Transkript erstellen“** (bzw. „Transkript herunterladen“, wenn es schon drin ist).
- Die Dateien landen im Downloads-Ordner des Browsers (bei dir: iCloud Drive → Downloads).

