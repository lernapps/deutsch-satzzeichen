---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Satzzeichen“ (Strang `deutsch/schreiben`, nur Deutsch). Issue lernapps/apps#1476, E04 im Epic #488.

## Curriculum

Deutsch als Muttersprache am Gymnasium, Richtstufe 5-6 der Lernlandkarte Deutsch (https://lernapps.net/apps/map/deutsch/). Titel und Texte nennen keine Klassenstufe; die Einordnung leistet die Karte. Orientierung: KMK-Bildungsstandards Deutsch (Fachausdrücke). Zeichensetzung folgt dem Amtlichen Regelwerk des Rats für deutsche Rechtschreibung (Fassung 2024, Abschnitt „Zeichensetzung“, §§ 67-79).

## Competencies

Chapter `satzende`: `satzschlusszeichen` – „Ich kann am Satzende Punkt, Fragezeichen oder Ausrufezeichen richtig setzen.“
Chapter `woertliche-rede`: `woertliche-rede-zeichensetzen` – „Ich kann bei wörtlicher Rede Anführungszeichen, Doppelpunkt und Komma richtig setzen.“
Chapter `aufzaehlung`: `komma-aufzaehlung` – „Ich kann Kommas bei Aufzählungen richtig setzen.“
Chapter `komma-saetze`: `komma-satzreihe-satzgefuege` – „Ich kann Kommas zwischen Hauptsätzen und zwischen Haupt- und Nebensatz setzen.“
Seiten: siehe „Content structure“. Recap-Seiten: `deutsch/satzarten` (Kapitel satzende), `deutsch/satzreihe-und-satzgefuege` (Kapitel komma-saetze).

## Content structure

Kapitel und Seiten (Dateien `src/<kapitel>/<seite>.yaml`, Reihenfolge in `src/app.yaml` und `chapter.yaml`):
- `satzende`: `satzarten-wiederholen` (recap `deutsch/satzarten`), `zeichen-am-ende`, `saetze-trennen`
- `woertliche-rede`: `begleitsatz-vorn-hinten`, `begleitsatz-mitte`, `zeichen-wandern`
- `aufzaehlung`: `gleichrangig`, `wortgruppen-und-oder`, `aufzaehlung-fehler`
- `komma-saetze`: `satzreihe-wiederholen` (recap `deutsch/satzreihe-und-satzgefuege`), `pfosten-zaehlen`, `satzreihe`, `satzgefuege`, `text-pruefen`

Eine Übungsseite ist so gebaut (Regeln #488, Nachtrag 7):
1. Ein Textblock oben: knüpft an die vorige Seite an und sagt an einer Lage aus dem Alltag, wozu das Kind das lernt. Nie „Hier lernst du“.
2. `einstieg`: ein Fund als Frage (`single-choice`, ids `…-fund`, `zwei-lesarten`): meist zwei Schreibungen derselben Wörter mit verschiedenem Sinn, an denen das Kind selbst etwas bemerkt. Keine Definition, keine Kartenaufgabe.
3. `regel`: ein zusammenhängender Fließtext, der genau diesen Fund erklärt, mit höchstens einem „**Merke:**“-Satz. Keine Tabelle und keine Liste, die den Text wiederholt. Definitionskarten nur für neue Fachwörter. Eine Figur nur, wenn sie etwas zeigt, das der Text nicht schon als Beispiel nennt.
4. `uebung`: Kartenaufgaben (`SatzKarten`) und Fragen, die begründen oder anwenden.
5. Kapitelende: `rueckblick` mit `ChecklisteAnzeige` (wo das Kapitel eine Frage beisteuert) und `schreiben`.

Eine Seite hat 3 bis 6 Übungen aus mindestens zwei Arten. Recap-Seiten beginnen mit Anschluss und Wozu und haben keine Übung außer einem `self-test`.

Bauplan-Dateien: `src/data/bauplaene.yaml` (ab Zeile „E04“ die Baupläne dieser App). Der Satzgenerator `SatzbaukastenZeichen.ts` kennt die Arten `reihe`, `sondern` (Kapitel aufzaehlung), `rede` (woertliche-rede), `ende`, `text` (satzende) und `paare` (komma-saetze). Der Bauplan nennt die Art im Feld `extra.zeichen`.

Sätze für Satzreihe und Satzgefüge kommen aus `src/data/satzpaare.yaml` (je Thema sinnvoll zusammenpassende Teile, höchstens etwa jedes zehnte Thema absurd), Gegensätze zwischen Wörtern aus `src/data/gegensaetze.yaml`. Ein neues Thema braucht alle Felder; jeder Satz muss mit „weil“, „wenn“ und „denn“ sinnvoll sein. Jede Komponente mit Bauplänen bekommt die Props `satzpaare` und `gegensaetze`.

Offene Aufgaben (`open-task`) stehen auf `saetze-trennen`, `zeichen-wandern`, `aufzaehlung-fehler`, `satzgefuege` und `text-pruefen` (diese über alle vier Fragen). Jede hat: eine echte Lage mit Adressat, das Material abgedruckt (`material`), mehr Anspruch als die Aufgaben davor (Transfer, Unterscheiden, Urteil), 3 bis 4 Checkpunkte zum Inhalt an diesem Material (nicht zur Form) und eine Musterlösung, die genau diese Punkte erfüllt.  Die Checkpunkte sind Aussagen über die Antwort des Kindes („Bei dir steht …“), nicht über die Fehler im Material. Texte mit wörtlicher Rede stehen ohne äußere Anführungszeichen.

## Terminology

Begriffe: Zaun (Satzzeichen zwischen oder nach Karten), Pfosten (gebeugtes Verb), Karte (Satzglied), Teilsatz (Teil mit eigenem Subjekt und Pfosten; in Kapitel 4 nie „Satz“ dafür sagen), Satzzeichen-Checkliste (vier Fragen). Fachwörter nach KMK: Hauptsatz, Nebensatz, Satzreihe, Satzgefüge, Konjunktion, Aufzählung, wörtliche Rede, Begleitsatz (Redebegleitsatz). Anrede: „du“. Einfache Sprache. Anführungszeichen immer „ “. Glossar: Zaun, Pfosten, Karte, Satzreihe, Satzgefüge, Aufzählung, wörtliche Rede, Begleitsatz, Konjunktion. Kein „✓“ zur Markierung einer Auswahl, sondern Rahmen oder „➜“; `reason` verrät die Lösung nie, es nennt Regel, Probe oder Frage.

## Exercise patterns

- **Umbau** (woertliche-rede, komma-saetze): Bauplan mit `umbau: true`; die Aufgabe zeigt den Satz, wie er vorher stand, und das Kind setzt die Zeichen an der neuen Stellung. Beispiel: `rede-umbau`, `zs-umbau`.
- **Pfosten finden** (komma-saetze): `SatzKarten`, Modus `pfosten`: Karten ohne Rahmen, das Kind tippt die gebeugten Verben an. Beispiel: `src/komma-saetze/pfosten-zaehlen.yaml`.
- **Ohne Rahmen:** Ab der zweiten Kartenaufgabe einer Seite darf `ohneRahmen: true` den Pfostenrahmen weglassen.
- **Zeichen setzen** (alle Kapitel): Komponente `SatzKarten`, Modus `zeichen`. Die Karten sind Satzglieder, nach jeder Karte liegt eine Lücke (im Kapitel `satzende` nur am Satzende, im Text-Modus nach jeder Karte). Im Text-Modus beginnen alle Sätze klein (nur Nomen groß) und die Lücken sind nur nach ihren Nachbarkarten benannt, damit nichts die Satzgrenzen verrät; der Aufgabentext sagt das. Wo ein Komma freiwillig ist, nennt die Lösung „mit oder ohne Komma richtig“. Das Kind wählt je Lücke ein oder mehrere Zeichen (. ? ! , : „ “) oder lässt sie leer. `check` vergleicht mit den Lücken des Generators (`muss`, `darf`): Kann-Komma vor „und“ oder „oder“ zwischen Hauptsätzen (§ 71 E3) und Punkt oder Ausrufezeichen bei einer Aufforderung gelten beide. Props: `plaene` (ids der Baupläne), `zeichen` (Palette der Seite), die Daten aus `src/data/` und `redeverben`. Beispiel: `src/aufzaehlung/gleichrangig.yaml`, Block `aufzaehlung-woerter`. Neue Baupläne: siehe „Adding a chapter“.
- **Text prüfen** (Kapitel aufzaehlung und komma-saetze): `Checkliste` (K-02). Ein Text aus vier generierten Sätzen mit ein bis drei Mängeln; das Kind urteilt je Frage („erfüllt“, „nicht erfüllt“) und zeigt den Satz. Fragen: `src/data/checkfragen.yaml`, Mängel: `src/data/checkmaengel.yaml` (Lückenart → Frage, Mangel: weg, kürzen, Komma). Die Liste zum Ansehen ist `ChecklisteAnzeige` (eigene Komponente ohne Antwort).
- **Fehler im Text berichtigen** (Kapitel aufzaehlung und komma-saetze): `Fehlertext` (Kopie aus lernapps/deutsch-zeitformen, Quelle `zeichen`): Das Kind tippt das Wort an, hinter dem ein Zeichen fehlt oder zu viel steht, und schreibt es mit dem richtigen Zeichen. Das Zeichen gehört zum Wort („Äpfel,“).
- **Fragen** auf jeder Übungsseite: fest geschrieben, deuten oder wenden an (Beispiel: „Zwischen welchen Karten steht ein Komma?“). `info` je Option nennt die Regel oder Probe.
- Rückmeldungen: `reason` steht als Vorlage in `src/data/meldungen.yaml` (Ids `sz.<Art>.<fehlt|zuviel|anders>`), nennt Lücke, Frage oder Probe und nie das Zeichen der Lösung.

## Figures

Selbst gezeichnete SVG in `src/images/` (Quelle „eigene Zeichnung“, CC0-1.0): `reihe-zaun.svg` (Aufzählung, Seite `gleichrangig`), `rede-stellungen.svg` (Begleitsatz an drei Stellen, Seite `begleitsatz-mitte`), `pfosten-saetze.svg` (zwei Pfosten, zwei Sätze). Karten haben einen Rahmen, der Pfosten einen dicken Rahmen, der Begleitsatz einen gestrichelten Rahmen, jede Beschriftung steht im Bild; Farbe allein trägt nie eine Bedeutung. Der Alt-Text nennt die Kartenfolge und jedes Zeichen. Hell und dunkel werden mit `prefers-color-scheme` im SVG umgeschaltet.

## Sources

Amtliches Regelwerk des Rats für deutsche Rechtschreibung (2024): https://grammis.ids-mannheim.de/rechtschreibung/6198 (Zeichensetzung), PDF unter https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/. Wörtliche gegen indirekte Rede: § 79 (1), § 75 E1; Frage in Aussageform: § 69 E1. Lernlandkarte Deutsch. KMK-Bildungsstandards Deutsch. Beispielsätze sind erfunden und werden aus Wortlisten erzeugt; keine Texte Dritter.

## Adding a chapter or round

1. Kompetenz auf der Karte lesen (`https://lernapps.net/apps/map/deutsch.json`), Kapitel in `src/app.yaml` (`chapters`) und Seiten in `chapter.yaml` eintragen.
2. Bauplan für die Sätze in `src/data/bauplaene.yaml` ergänzen (am Ende, mit Kommentar „E04“) und in `extra.zeichen` die Art nennen. Eine neue Art (Lückenregel) kommt in `src/components/SatzbaukastenZeichen.ts` hinzu (Funktion in `zeichenSatz` verteilen), die Meldungen dazu in `src/data/meldungen.yaml` (`sz.<Art>.fehlt`, `.zuviel`, `.anders`).
3. Test ergänzen: `SatzKartenZeichen.test.ts` baut jeden Bauplan mit 1000 Seeds; die Lösung muss bestehen, `wrong` nicht, jede Meldung ein fertiger Text.
4. Frage der Satzzeichen-Checkliste in `src/data/checkfragen.yaml` (Feld `kapitel` steigt um eins) und Mängel in `src/data/checkmaengel.yaml`; `Checkliste` und `Fehlertext` nehmen sie ohne Änderung.
5. Seite nach dem Muster von `src/aufzaehlung/gleichrangig.yaml`: Wozu-Absatz, `einstieg` mit Fund, `regel`, `uebung`. `examples` (accepted, rejected) je Komponente mit `seed`: die Lösung und die falsche Antwort des Generators für diesen Seed (am einfachsten über einen kurzen Test, der `solution` und `wrong` ausgibt).
6. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Komponenten doppelt listen).
7. `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- `reason` und Rückmeldungen verraten die Lösung nicht und nennen keine „Pausenregel“: Das Komma folgt dem Bau des Satzes (Amtliches Regelwerk § 70 E1), nicht dem Atmen. Sie nennen Regel, Probe oder Frage.
- Eine leere Lücke zeigt keinen Punkt („·“), weil ein Kind ihn für das Satzzeichen halten kann. Sie zeigt nur ihre Nummer.
- Jedes Fachwort (Konjunktion, gleichrangig, Aufzählung, Pfosten) steht erklärt, bevor eine Aufgabe es braucht; eine Seite beginnt mit einem Fund, dessen Erklärung danach folgt.
- Eine Regel steht auf einer Seite einmal im Text; die Figur zeigt sie, die Bildunterschrift wiederholt sie nicht.
- Pflichtfragen deuten und wenden an („Zwischen welchen Karten steht ein Komma?“), sie wiederholen nicht den Text der Seite.
- Meldungen verweisen nicht auf eine Checkliste, die auf der Seite noch nicht steht.
- Die richtige Option steht an wechselnden Stellen; die Laufzeit mischt nicht.
- Sätze aus zwei zufällig gewürfelten Teilsätzen klingen sinnlos und machen „weil“ und „denn“ zu leeren Signalwörtern: Teilsätze kommen aus `satzpaare.yaml`. Ein Nebensatz in der Mitte steht vor einer Ergänzung („bleibt, weil es regnet, im Haus“), nie vor einem nachklappenden Adverb.
- Ein Text zum Prüfen trifft meist die neue Frage des Kapitels und hat höchstens einen Mangel am Satzende.
- Eine Aufgabe darf nicht am Muster lösbar sein: Es gibt leere Lücken, und die Aufzählung steht auch im Subjekt.
- Ein Mangel im Text zum Prüfen verletzt eindeutig seine Frage: Ein Komma zwischen Subjekt und Verb zählt nicht als Aufzählungsfehler, und ein Fragezeichen hinter einem Aussagesatz ist kein Mangel (es kann eine Nachfrage sein).
- Die Fragen der Checkliste sind Ja-Nein-Fragen.
- Eine feste Frage benutzt andere Sätze als die Tabelle darüber.
- Satzpaare werden nicht mit „oder“ verbunden: Ohne echte Wahl klingt das sinnlos.
