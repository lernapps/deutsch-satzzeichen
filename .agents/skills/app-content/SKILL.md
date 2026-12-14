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

Kapitel und Seiten (Dateien `src/<kapitel>/<seite>.yaml`):
- `satzende`: `satzarten-wiederholen` (recap), `zeichen-am-ende`, `saetze-trennen`
- `woertliche-rede`: `begleitsatz-vorn-hinten`, `begleitsatz-mitte`, `zeichen-wandern`
- `aufzaehlung`: `gleichrangig`, `wortgruppen-und-oder`, `aufzaehlung-fehler`
- `komma-saetze`: `satzreihe-wiederholen` (recap), `pfosten-zaehlen`, `satzreihe`, `satzgefuege`, `text-pruefen`
Sektionen einer Übungsseite: `einstieg` (zuerst eine Aufgabe), `regel` (die Regel als Frage an den Satz, mit Figur), `uebung` (Komponente `SatzKarten` im Modus `zeichen` und eine feste Pflichtfrage), `rueckblick` (Checkliste, wenn das Kapitel eine Frage beisteuert). Ids der Sektionen auf jeder Seite gleich.

## Terminology

Begriffe: Zaun (Satzzeichen zwischen oder nach Karten), Pfosten (gebeugtes Verb), Karte (Satzglied), Komma-Checkliste (vier Fragen). Fachwörter nach KMK: Hauptsatz, Nebensatz, Satzreihe, Satzgefüge, Konjunktion, Aufzählung, wörtliche Rede, Begleitsatz (Redebegleitsatz). Anrede: „du“. Einfache Sprache. Anführungszeichen immer „ “. Glossar: Zaun, Pfosten, Karte, Satzreihe, Satzgefüge, Aufzählung, wörtliche Rede, Begleitsatz, Konjunktion. Kein „✓“ zur Markierung einer Auswahl, sondern Rahmen oder „➜“; `reason` verrät die Lösung nie, es nennt Regel, Probe oder Frage.

## Exercise patterns

- **Zeichen setzen** (alle Kapitel): Komponente `SatzKarten`, Modus `zeichen`, Karten mit Lücken, Kind wählt je Lücke ein Zeichen oder leer. Daten: `src/data/*.yaml`, Baupläne `bauplaene.yaml`, Texte `meldungen.yaml`. Variiert: Wörter, Anzahl der Glieder, Stellung des Begleitsatzes, Nebensatz hinten, Konjunktion. Beispiel: Seite `aufzaehlung/gleichrangig`.
- **Text prüfen** (Kapitel 3 und 4): Komponente `Checkliste`, Modus `pruefen`, Fragen und Mängel aus `src/data/komma-checkliste.yaml`.
- **Pflichtfrage** je Seite: `single-choice` zur Probe oder zum typischen Fehler, fest geschrieben.
- Wo ein Zeichen freiwillig ist (Komma vor „und“ oder „oder“ zwischen Hauptsätzen, § 71 E3), nimmt `check` beide Fassungen an. Aufforderung: Punkt oder Ausrufezeichen. „denn“, „aber“, „sondern“ zwischen Hauptsätzen: Komma Pflicht.

## Figures

Selbst gezeichnete SVG in `src/images/`: Karten mit Zaun, Pfosten, Stellungen des Begleitsatzes. Alt-Text nennt die Kartenfolge und die Zäune. Rahmenmuster und Beschriftung statt nur Farbe.

## Sources

Amtliches Regelwerk des Rats für deutsche Rechtschreibung (2024): https://www.rechtschreibrat.com/DOX/RfdR_Amtliches-Regelwerk_2024.pdf. Lernlandkarte Deutsch. KMK-Bildungsstandards Deutsch. Beispielsätze sind erfunden und werden aus Wortlisten erzeugt; keine Texte Dritter.

## Adding a chapter or round

1. Kompetenz auf der Karte lesen, Seite in `chapter.yaml` und Kapitel in `src/app.yaml` eintragen.
2. Bauplan in `src/data/bauplaene.yaml` ergänzen, Lückenregeln in `SatzbaukastenZeichen.ts`, Modus-Logik in `SatzKartenZeichen.ts`; Test mit 1000 Seeds grün.
3. Frage der Komma-Checkliste und Mängel in `komma-checkliste.yaml` ergänzen.
4. Pflichtfrage und Komponente auf der Seite, `lernapps check`, Commit.

## Rules learned from mistakes

- `reason` und Rückmeldungen verraten die Lösung nicht und nennen keine „Pausenregel“: Das Komma folgt dem Bau des Satzes (Amtliches Regelwerk § 70 E1), nicht dem Atmen. Sie nennen Regel, Probe oder Frage.
- Eine leere Lücke zeigt keinen Punkt („·“), weil ein Kind ihn für das Satzzeichen halten kann. Sie zeigt nur ihre Nummer.
- Jedes Fachwort (Konjunktion, gleichrangig, Aufzählung, Pfosten) steht erklärt, bevor eine Aufgabe es braucht; eine Seite beginnt mit einer Aufgabe, deren Erklärung danach folgt.
- Eine Regel steht auf einer Seite einmal im Text; die Figur zeigt sie, die Bildunterschrift wiederholt sie nicht.
- Pflichtfragen deuten und wenden an („Zwischen welchen Karten steht ein Komma?“), sie wiederholen nicht den Text der Seite.
- Meldungen verweisen nicht auf eine Checkliste, die auf der Seite noch nicht steht.
