# ChatGPTs Recherche und Übergabe (vom Besitzer eingefügt, 18.12.2026, unverändert)

**Volltreffer! Deine Vermutung war absolut richtig.** Ich habe tatsächlich mehrere vollständige Schaltpläne, Patente, Selbstbauanleitungen mit Bauteillisten und sogar Diskussionen von Leuten gefunden, die solche E-Meter selbst gebaut haben.

Und ich habe etwas gefunden, das für unser Mindwalker-Projekt besonders interessant ist: **eine veröffentlichte mathematische Formel für den Zusammenhang zwischen Hautwiderstand und Tone Arm (TA), die exakt zu unseren beiden bekannten Kalibrierungspunkten passt.**

Ich würde dein Gerät deshalb vorerst geschlossen lassen.

# 1. Wie alt ist diese Technik eigentlich?

Mit deiner historischen Einschätzung liegst du ziemlich richtig.

| Jahr | Entwicklung |
|---|---|
| 1907 | Carl Gustav Jung und Frederick Peterson veröffentlichen Untersuchungen mit einem Galvanometer zur Messung körperlicher Reaktionen. |
| 1951 | Volney Mathison meldet seinen Elektropsychometer zum Patent an. |
| 1954 | Mathisons Patent wird veröffentlicht. Die Schaltung arbeitet mit Elektronenröhren. |
| 1965 | L. Ron Hubbard meldet seine transistorbasierte Variante zum Patent an. |
| 1966 | Hubbards Patent wird erteilt. |
| 1981 | James Briggs patentiert eine weiterentwickelte elektronische Messschaltung. |
| 2008 | Eine Patentanmeldung beschreibt digitale Signalverarbeitung und automatische Kalibrierung eines E-Meters. |

Die historischen Veröffentlichungen und Patente sind öffentlich einsehbar. [Oxford Academic](https://academic.oup.com/brain/article-abstract/30/2/153/276807?utm_source=chatgpt.com)

Das grundlegende elektrische Messprinzip ist also über 100 Jahre alt.

# 2. Die interessantesten gefundenen Baupläne

## A. Das Originalpatent von L. Ron Hubbard

**[Original-Schaltplan und Patent als PDF herunterladen](https://patentimages.storage.googleapis.com/31/1b/9f/e62881ce32cf45/US3290589.pdf)**

Das Patent umfasst gerade einmal fünf Seiten. Abbildung 2 enthält den vollständigen Schaltplan.

Die damalige Konstruktion verwendet unter anderem:

- Drei Transistoren vom Typ OC70
- Widerstände
- Potentiometer
- Eine 1,5-Volt-Batterie
- Eine 6-Volt-Batterie
- Ein analoges Zeigerinstrument
- Eine elektrische Messbrücke

[Hier ist sogar die separate Bauteilliste](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/cos-specs.txt).

Die gesamte Schaltung kommt ohne Mikroprozessor, Software und Analog-Digital-Wandler aus. [patentimages.storage.googleapis.com](https://patentimages.storage.googleapis.com/31/1b/9f/e62881ce32cf45/US3290589.pdf?utm_source=chatgpt.com)

## B. Ralph Hilton – Selbstbau eines E-Meters

**Das ist für uns wahrscheinlich der interessanteste Fund.**

Ralph Hilton gibt an, zwischen 1972 und 1982 unter anderem E-Meter repariert und anschließend eigene Geräte entwickelt zu haben.

Er veröffentlicht mehrere Entwicklungsstufen seiner eigenen Konstruktionen.

**[Build Your Own E-Meter – vollständige Übersicht](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/index.htm)**

### Seine vereinfachte Version Mk3

**[Schaltplan, Platinenlayout und Bauteilliste](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/bmeter.htm)**

Die dort veröffentlichte Schaltung enthält unter anderem:

| Bauteil | Anzahl |
|---|---:|
| LM324 Vierfach-Operationsverstärker | 1 |
| Widerstände R1–R10 | 10 |
| Kondensatoren 1 nF | 2 |
| Signaldioden | 2 |
| Rote LED | 1 |
| Analoges Zeigerinstrument 100 µA | 1 |

Das Prinzip besteht aus einer Wheatstone-Messbrücke und einem Messverstärker. Selbst das Layout für eine Lochstreifenplatine ist angegeben. [scs.cmu.edu](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/bmeter.htm?utm_source=chatgpt.com)

### Seine verbesserte Version Mk4

**[Vollständige Bauanleitung Mk4](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/Mk4.htm)**

Hier wird es noch interessanter.

- LM324 als Verstärker
- LM385 als Spannungsreferenz
- Drei AA- oder AAA-Batterien
- 4,5 Volt Betriebsspannung
- Standard-Zeigerinstrument
- Verbesserte Reaktionsgeschwindigkeit der Nadel

Hilton beschreibt ausdrücklich, wie er die Nadelreaktion verbessert hat. Genau dieses Thema beschäftigt uns beim Mindwalker ebenfalls. [scs.cmu.edu](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/Mk4.htm?utm_source=chatgpt.com)

## C. Ein tatsächlich nachgebautes E-Meter aus einem Forum

**[Meter Circuit – This one works](https://forum.exscn.net/threads/meter-circuit-this-one-works.47002/)**

Ein Nutzer berichtet dort 2018, dass er eine veröffentlichte Schaltung nachgebaut, zum Laufen gebracht und kalibriert hat.

Er hat den Schaltplan außerdem neu gezeichnet und als Bild angehängt. Die Funktion ist sein Erfahrungsbericht und wurde von mir nicht experimentell überprüft. [Ex Scientologist Message Board](https://forum.exscn.net/threads/meter-circuit-this-one-works.47002/?utm_source=chatgpt.com)

## D. Moderner Selbstbau mit Arduino

**[Arduino-Projekt – DIY Ultra Sensitive E-Meter](https://projecthub.arduino.cc/mircemk/diy-ultra-sensitive-theremino-arduino-polygraph-scientology-e-meter-cf7b48)**

Hier gibt es bereits ein digitales Selbstbauprojekt mit einem Arduino Nano, Widerständen und veröffentlichten Schaltplänen. [Arduino Project Hub](https://projecthub.arduino.cc/mircemk/diy-ultra-sensitive-theremino-arduino-polygraph-scientology-e-meter-cf7b48?utm_source=chatgpt.com)

Ob dessen tatsächliche Auflösung und Reaktionsgeschwindigkeit für unsere Anforderungen ausreichen, bleibt offen.

## E. Das digitale E-Meter-Patent von 2008

**[US20080139957A1 – Digitale Messung und Kalibrierung](https://patents.google.com/patent/US20080139957A1/en)**

Dieses Dokument würde ich für unser Projekt besonders gründlich untersuchen.

Es beschreibt unter anderem:

- Digitale Verarbeitung der Messwerte
- Automatische Kalibrierung
- Kompensation von Bauteiltoleranzen
- Kompensation von Temperaturschwankungen
- Berechnung der Nadelauslenkung
- Tone-Arm-Einstellung
- Kalibrierung mit 5.000 und 12.500 Ohm

**Das sind genau die beiden Widerstandswerte, mit denen wir bereits beim Mindwalker arbeiten.** [Google Patents](https://patents.google.com/patent/US20080139957A1/en?utm_source=chatgpt.com)

# 3. Der für uns wichtigste Fund – die TA-Formel

Ralph Hilton veröffentlicht folgende Formel für seine eigene Messschaltung:

\[
TA=0{,}941+5{,}559\cdot\frac{R}{R+21.250}
\]

Dabei ist \(R\) der gemessene Widerstand in Ohm.

Die zugrunde liegende Schaltung verwendet einen Widerstand von 21,25 kΩ in Reihe mit dem zu messenden Widerstand an einer festen Spannungsquelle. [scs.cmu.edu](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/index.htm?utm_source=chatgpt.com)

Ich habe die Formel nachgerechnet.

| Widerstand | Berechneter TA |
|---:|---:|
| 227 Ω | 1,00 |
| **5.000 Ω** | **2,00** |
| 10.000 Ω | 2,72 |
| **12.500 Ω** | **3,00** |
| 26.000 Ω | 4,00 |
| 50.000 Ω | 4,84 |
| 57.500 Ω | 5,00 |
| 215.000 Ω | 6,00 |
| Unendlich | 6,50 |

Das ist ein sehr konkreter Ansatz für unsere bisherige Kennlinienfrage.

**Wir können jetzt ganz gezielt überprüfen, ob der Mindwalker dieselbe Kennlinie verwendet.**

Dafür reichen zunächst einige zusätzliche Messpunkte. Besonders aufschlussreich wären 10 kΩ, 26 kΩ und 50 kΩ.

Sollte dein Mindwalker dabei ungefähr TA 2,72, 4,00 und 4,84 anzeigen, hätten wir einen starken Hinweis auf diese Kennlinie.

Die Übereinstimmung bei TA 2 und 3 allein beweist das noch nicht, weil diese Werte historische Kalibrierungsstandards sind.

# 4. Haben wir unser Projekt bisher unnötig kompliziert gemacht?

**Teilweise ja.**

Wir müssen zwei Entwicklungsziele auseinanderhalten.

| Aufgabe | Schwierigkeit |
|---|---|
| Hautwiderstand elektrisch messen | Gering |
| Widerstandsänderungen verstärken | Gering |
| Einen analogen Zeiger bewegen | Gering |
| Tone Arm berechnen | Mit bekannter Formel gering |
| Messwerte digital übertragen | Überschaubar |
| Bluetooth integrieren | Überschaubar |
| Exakt dieselbe Empfindlichkeit wie dein Mindwalker erreichen | Anspruchsvoller |
| Exakt dieselbe Nadeldynamik reproduzieren | Anspruchsvoller |
| Ein sicheres, zuverlässiges Kundenprodukt entwickeln | Anspruchsvoll |

Die alten Konstrukteure konnten mit einer analogen Messbrücke bereits sehr kleine Widerstandsänderungen sichtbar machen. Sie haben den Grundwert elektrisch abgeglichen und anschließend nur die Abweichung verstärkt.

Dadurch benötigten sie überhaupt keinen hochauflösenden Digitalwandler.

Das bedeutet auch für uns, dass wir die bisherige Festlegung auf einen 24-Bit-Wandler nochmals hinterfragen sollten. Er bleibt eine interessante und möglicherweise sehr praktische Lösung. Seine zwingende Notwendigkeit ist damit keineswegs bewiesen.

# 5. Wie ich unseren eigenen Mindwalker jetzt entwickeln würde

Ich würde drei verschiedene Konzepte vergleichen.

| | Variante A | Variante B | Variante C |
|---|---|---|---|
| Technologie | Klassisch analog | Analog + digital | Hochauflösend digital |
| Grundlage | Hilton Mk4 | Messbrücke und Mikrocontroller | Präzisions-ADC |
| Messwertverstärkung | Analog | Analog | Überwiegend digital |
| Bluetooth | Zusätzlich | Integrierbar | Integrierbar |
| Smartphone-App | Zusätzlich | Ja | Ja |
| Entwicklungsziel | Referenzschaltung | Einfaches Kunden-Kit | Maximale Flexibilität |

**Mein persönlicher Favorit für eine erste Untersuchung wäre Variante B.**

Wir könnten das bewährte analoge Messprinzip übernehmen und die Anzeige, Verarbeitung, Empfindlichkeitseinstellung und Kommunikation über moderne Elektronik realisieren.

Vereinfacht dargestellt:

```mermaid
flowchart TD
    A["Elektroden"] --> B["Strombegrenzung und Schutzschaltung"]
    B --> C["Analoge Messbrücke"]
    C --> D["Rauscharmer Verstärker"]
    D --> E["Analog-Digital-Wandler"]
    E --> F["Bluetooth-Mikrocontroller"]
    F --> G["Unsere bestehende Mindwalker-App"]
```

Welche Variante tatsächlich besser ist, entscheiden die Messwerte des Originals. Für erste Versuche verwenden wir ausschließlich künstliche Widerstandslasten. Die historischen Schaltpläne sind keine Sicherheitsfreigabe für Messungen an Personen.

# 6. Solltest du dein Mindwalker jetzt noch aufschrauben?

**Ich würde damit noch warten.**

Meine neue Reihenfolge wäre:

1. Die gefundenen Schaltpläne gemeinsam mit Claude und Antigravity analysieren.
2. Die veröffentlichte TA-Formel mit unserer bisherigen Rekonstruktion vergleichen.
3. Einige Widerstände an deinem geschlossenen Mindwalker anschließen.
4. Überprüfen, ob die historische Kennlinie dazu passt.
5. Die Ausgangsspannung an der Dosenbuchse messen.
6. Erst anschließend entscheiden, welchen zusätzlichen Erkenntnisgewinn das Öffnen des Gerätes bringen würde.

Einen öffentlich zugänglichen Originalschaltplan speziell für den Mindwalker 2A konnte ich bislang nicht finden. Die gefundenen Dokumente liefern uns aber eine wesentlich bessere technische Ausgangsbasis.

Übrigens gibt es an der Carnegie Mellon University ein ganzes Archiv zu diesem Thema, einschließlich älterer Schaltpläne und Bauanleitungen.

**[Gesamtes E-Meter-Archiv der Carnegie Mellon University](https://www.scs.cmu.edu/~dst/Secrets/E-Meter/)**

---

# Vollständige Übergabe an Claude und Antigravity

> ## Neue technische Erkenntnisse – Mindwalker-Projekt
>
> Auf Anregung des Projektinhabers hat ChatGPT eine Recherche nach historischen und modernen E-Meter-Schaltplänen durchgeführt.
>
> Die Ausgangsüberlegung war, dass bereits in den 1950er-Jahren funktionierende E-Meter mit vergleichsweise einfacher Analogtechnik existierten und möglicherweise eine erheblich einfachere Messarchitektur für unser Kunden-Kit infrage kommt.
>
> **Bitte zunächst keine weitere allgemeine Überprüfung des Mess-Assistenten durchführen. Die Priorität liegt jetzt auf der Hardwarearchitektur.**
>
> ### 1. Gefundene technische Quellen
>
> Bitte folgende Dokumente vollständig lesen und technisch auswerten.
>
> **Historische Patente**
>
> - Volney Mathison, Anmeldung 1951, Veröffentlichung 1954  
> https://patents.google.com/patent/US2684670A/en
>
> - L. Ron Hubbard, Originalpatent 1966, vollständiger Schaltplan  
> https://patents.google.com/patent/US3290589A/en
>
> - Original-PDF  
> https://patentimages.storage.googleapis.com/31/1b/9f/e62881ce32cf45/US3290589.pdf
>
> - Bauteilwerte  
> https://www.scs.cmu.edu/~dst/Secrets/E-Meter/cos-specs.txt
>
> - James Briggs, Weiterentwicklung 1981  
> https://patents.google.com/patent/US4300574A/en
>
> **Besonders relevant – digitale Messung und automatische Kalibrierung**
>
> https://patents.google.com/patent/US20080139957A1/en
>
> Dieses Dokument beschreibt digitale Messwertverarbeitung, automatische Kalibrierung, Temperaturkompensation, TA-Einstellung und die Verwendung der Kalibrierungswiderstände 5 kΩ und 12,5 kΩ.
>
> **Ralph Hilton – veröffentlichte Selbstbauprojekte**
>
> - Übersicht und mathematische Grundlagen  
> https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/index.htm
>
> - Mk3, vereinfachte Messbrücke mit Schaltplan, Platinenlayout und Stückliste  
> https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/bmeter.htm
>
> - Mk4, verbesserte Konstruktion mit LM324 und LM385  
> https://www.scs.cmu.edu/~dst/Secrets/E-Meter/Ralph_Hilton/Mk4.htm
>
> **Weitere Quellen**
>
> - Erfahrungsbericht eines tatsächlichen Nachbaus  
> https://forum.exscn.net/threads/meter-circuit-this-one-works.47002/
>
> - Arduino-basiertes digitales E-Meter  
> https://projecthub.arduino.cc/mircemk/diy-ultra-sensitive-theremino-arduino-polygraph-scientology-e-meter-cf7b48
>
> - Gesamtes Schaltplanarchiv  
> https://www.scs.cmu.edu/~dst/Secrets/E-Meter/
>
> ### 2. Wichtigster mathematischer Fund
>
> Ralph Hilton veröffentlicht für seine eigene Konstruktion folgende Widerstandskennlinie:
>
> `TA = 0.941 + 5.559 × R / (R + 21250)`
>
> Umkehrfunktion:
>
> `R = 21250 × (TA − 0.941) / (6.5 − TA)`
>
> R in Ohm.
>
> Daraus ergeben sich folgende Vergleichswerte:
>
> - 227 Ω → TA 1,00
> - 5.000 Ω → TA 2,00
> - 10.000 Ω → TA 2,72
> - 12.500 Ω → TA 3,00
> - 26.000 Ω → TA 4,00
> - 50.000 Ω → TA 4,84
> - 57.500 Ω → TA 5,00
> - 215.000 Ω → TA 6,00
> - Offener Eingang → theoretisch TA 6,50
>
> Bitte diese Formel mit unserer bisherigen TA-Rekonstruktion vergleichen. Prüft ausdrücklich, ob sie mathematisch identisch, näherungsweise äquivalent oder grundsätzlich unterschiedlich ist.
>
> Die Formel ist für Hiltons Konstruktion dokumentiert. Ihre Gültigkeit für den Mindwalker 2A ist noch experimentell zu überprüfen.
>
> ### 3. Neue technische Fragestellungen
>
> 1. Welches Messprinzip verwenden die gefundenen Konstruktionen jeweils?
> 2. Welche Gemeinsamkeiten bestehen zwischen den historischen und modernen Konstruktionen?
> 3. Welche dieser Schaltungen eignet sich am besten als technische Referenz für unser eigenes Gerät?
> 4. Können wir durch analoge Brückenkompensation und Verstärkung mit einem 12-, 16- oder 18-Bit-ADC die benötigte Auflösung wirtschaftlich erreichen?
> 5. Ist der bisher favorisierte ADS1220 weiterhin die technisch und wirtschaftlich sinnvollste Lösung?
> 6. Welche Funktionen können wir vollständig in unsere bestehende Software verlagern?
> 7. Welche Erkenntnisse zur Nadeldynamik lassen sich aus den veröffentlichten Schaltungen ableiten?
> 8. Welche wenigen Messungen am ungeöffneten Mindwalker unterscheiden die infrage kommenden Messprinzipien am zuverlässigsten?
> 9. Ist das Öffnen des Originalgerätes anschließend noch erforderlich?
> 10. Wie könnte eine moderne, einfache und sichere Eigenentwicklung auf Grundlage dieser Erkenntnisse aussehen?
>
> ### 4. Gewünschter Architekturvergleich
>
> Bitte drei Varianten technisch und wirtschaftlich vergleichen.
>
> - Variante A – klassische analoge Messbrücke nach historischem Vorbild.
> - Variante B – analoge Messbrücke mit Verstärker, ADC und Bluetooth-Mikrocontroller.
> - Variante C – hochauflösender Präzisions-ADC mit überwiegend digitaler Verarbeitung.
>
> Bewertungskriterien:
>
> - Tatsächlich erreichbare Auflösung
> - Rauschen
> - Drift
> - Messgeschwindigkeit
> - Nadeldynamik
> - Stromverbrauch
> - Bauteilkosten
> - Kalibrierungsaufwand
> - Betriebssicherheit einschließlich Einzelfehler
> - Reproduzierbarkeit
> - Eignung für ein serienfähiges Kunden-Kit
>
> ### 5. Projektentscheidung
>
> Das Originalgerät bleibt vorerst geschlossen. Zunächst werden die veröffentlichten technischen Informationen ausgewertet.
>
> Die vorhandene Software und der Mess-Assistent bleiben erhalten. Weitere allgemeine Softwareprüfungen haben momentan keine Priorität.
>
> Ziel ist eine möglichst einfache, wirtschaftliche, sichere und technisch gleichwertige Eigenentwicklung mit moderner Bluetooth-Anbindung und unserer bestehenden App.
>
> Bitte diskutiert die Ergebnisse untereinander und gebt mir anschließend eine konsolidierte Empfehlung einschließlich einer konkreten Aussage, welche bisherigen Annahmen wir beibehalten, korrigieren oder verwerfen sollten.
>
> **Die zentrale Frage lautet, ob wir ein seit Jahrzehnten bewährtes und vergleichsweise einfaches Messprinzip bisher unnötig kompliziert gedacht haben.**
