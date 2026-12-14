---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 1
failedChecks: { app-content-guide: 1, checks-pass: 1 }
---

# Plan: deutsch-satzzeichen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Kinder setzen Satzzeichen, indem sie den Satz untersuchen: Wo endet er, wer spricht, was steht gleichrangig, wo beginnt ein neuer Satz? Sie setzen Zeichen als „Zaun“ zwischen Satzglied-Karten, finden Fehler und prüfen am Ende einen Text mit der wachsenden Komma-Checkliste.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`: Kinder brauchen Erklärung, Modell (Karten, Zaun) und viele generierte Übungen; keine Echtzeit, daher nicht `interactive`.
- Strang-App `deutsch/schreiben`, Format 2, nur Deutsch (Muttersprache, Regeln des Epics #488).
- Auftrag steht im Issue lernapps/apps#1476; der Orchestrator beantwortet fachliche Fragen, der Mensch Freigabe/Rechte/Stil.
- Komponenten: `SatzKarten` (Kopie aus deutsch-saetze-bauen@work, neuer Modus `zeichen` in `SatzKartenZeichen.ts`), `Satzbaukasten` (Kopie, Baupläne neu als YAML-Daten), `Checkliste` (K-02, hier zuerst gebaut), später `Fehlertext` (Kopie von E03, noch nicht bereit).
- Baureihenfolge (Orchestrator): zuerst, was den Kern nicht braucht: Aufzählung (Musterseite), wörtliche Rede (Begleitsatz vorn/hinten), Komma bei Nebensatz hinten. Dann Fragen/Aufforderung/Nebensatz vorn, sobald E02 sie pusht. Fehlertext zuletzt.
- Kann-Regel (Komma vor „und/oder“ zwischen Hauptsätzen): `check` nimmt beide Fassungen.
- Keine Klassenstufe in Titeln und Texten (Nachtrag 1).

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

Strang `deutsch/schreiben`. Kapitel und Kompetenzen (Karte, Stufe 5-6):
1. `satzschlusszeichen` (Schritt 2, verlangt `satzarten`)
2. `woertliche-rede-zeichensetzen` (Schritt 3, verlangt `satzschlusszeichen`)
3. `komma-aufzaehlung` (Schritt 1, keine Voraussetzung)
4. `komma-satzreihe-satzgefuege` (Schritt 5, verlangt `satzreihe-und-satzgefuege` und `komma-aufzaehlung`)
Recap: `deutsch/satzarten` (Kap. 1), `deutsch/satzreihe-und-satzgefuege` (Kap. 4).

Didaktik: Zaun zwischen Karten; jede Regel ist eine Frage an den Satz; Fragen sammeln sich in der Komma-Checkliste (4 Fragen, 1 pro Kapitel).
Quellen: Amtliches Regelwerk des Rats für deutsche Rechtschreibung (Zeichensetzung §§ 67-79 Komma, §§ 88-95 Anführungszeichen u. a.) – an der Quelle zu prüfen (Stand: noch ungeprüft).
Umfang: Übungsvorrat über Generatoren; keine Texte Dritter, Beispielsätze selbst erzeugt. Nicht hier: Einschübe, Infinitivgruppen (E18), Erzählen mit Rede (E11).
Geprüft von Karte: Kapitel 3 ist auf der Karte unabhängig; Kapitel 1->2 und 3->4 sind in Reihenfolge.

Regelwerk geprüft (Amtliches Regelwerk des Rats für deutsche Rechtschreibung, Fassung 2024, rechtschreibrat.com/DOX/RfdR_Amtliches-Regelwerk_2024.pdf):
- § 67 Punkt, § 68 Ausrufezeichen („besonderer Nachdruck“; „Komm bitte morgen!“): Aufforderung darf Punkt oder Ausrufezeichen haben -> `check` nimmt beide (Entscheidung, mit Orchestrator abstimmen). § 69 Fragezeichen.
- § 70 Komma bei Reihungen (Wörter, Wortgruppen, Sätze ohne Konjunktion); § 71 kein Komma vor „und, oder, sowie, beziehungsweise, sowohl … als auch, weder … noch, entweder … oder“; § 71 E2 Komma vor „aber, doch, jedoch, sondern“; § 71 E3 zwischen Hauptsätzen mit „und/oder“ darf (nicht muss) ein Komma stehen („besser mit Komma“).
- § 70 E2 Adjektivreihen („neue, umweltfreundliche Verfahren“) sind Deutungsfrage -> der Generator reiht nur Nomengruppen und Adverbiale, nie zwei Adjektive.
- „denn“ gehört nicht zu den wiederholbaren Konjunktionen -> Komma vor „denn“ Pflicht (Ableitung aus § 70/§ 71 E2, nicht wörtlich im Regelwerk benannt; ungeprüft, ob eine Zeile es nennt).
- § 73 Komma bei Nebensätzen, eingeschoben links und rechts; hier nur finite Nebensätze mit Konjunktion (weil, dass, wenn, als, ob, obwohl).
- § 79 E1 Direkte Rede: Begleitsatz vorn -> Doppelpunkt, Rede mit Satzzeichen innerhalb der „“ („Er fragte: „Kommst du?““); Begleitsatz hinten -> Komma nach dem schließenden “, Punkt der Rede entfällt, ? und ! bleiben („Du kommst jetzt!“, rief sie.); Begleitsatz eingeschoben -> Komma links und rechts, zweiter Redeteil klein („Ich werde“, versicherte sie, „bald wiederkommen.“). Ist der Begleitsatz vorn und ein Ausrufe-/Fragezeichen der Rede steht, bleibt es innerhalb.
Typografie: deutsche Anführungszeichen „ “.

Kompetenzzeilen (wie das Kind dorthin kommt; welcher Fehler die Rückmeldung fängt):
1. Satzschluss: Kind fragt den Satz (will wissen/mitteilen/auffordern), setzt dann das Zeichen. Fehler: Punkt nach Frage; Fragezeichen bei indirekter Frage („Er fragt, ob …“ -> Punkt) – Grenzfall.
2. Wörtliche Rede: Kind verschiebt den Begleitsatz und zieht die Zeichen nach. Fehler: Punkt in der Rede vor Begleitsatz hinten; fehlender Doppelpunkt; Komma vor „“ statt danach.
3. Aufzählung: „und“-Probe zwischen gleichrangigen Karten. Fehler: Komma vor „und“; fehlendes Komma ohne „und“; Komma nach dem vorletzten Glied.
4. Satzreihe/Satzgefüge: zähle gebeugte Verben (Pfosten). Fehler: Komma vor „und“ als Pflicht gewertet (beide gelten!); fehlendes zweites Komma beim eingeschobenen Nebensatz; Komma in „und“ zwischen Wörtern.

Umfang: In: vier Kapitel, nur Deutsch, Fehlertexte aus generierten Sätzen. Out (siehe `scope.out`): Einschübe/Apposition, Infinitiv- und Partizipgruppen (E18), Semikolon, Gedankenstrich, Anführungszeichen für Titel, Rechtschreibung. Datenbereich: Sätze mit Redeverben sagen/fragen/rufen/flüstern, Aufzählungen mit 2-5 Gliedern, Nebensätze mit weil/dass/wenn/als/ob/obwohl.
Sprache: Deutsch.

Seiten (Kapitelordner, Seiten-ids; Kompetenz; Voraussetzungen, die die App nicht übt):
- Kap. `satzende` · Recap `satzarten-wiederholen` (recap deutsch/satzarten) · `zeichen-am-ende` (satzschlusszeichen) · `saetze-trennen` (satzschlusszeichen; Text ohne Zeichen, Grenzfälle).
- Kap. `woertliche-rede` · `begleitsatz-vorn-hinten` (woertliche-rede-zeichensetzen) · `begleitsatz-mitte` (dito) · `zeichen-wandern` (dito; Begleitsatz verschieben, ?/! in der Rede). Braucht Kap. 1 (geübt).
- Kap. `aufzaehlung` · `gleichrangig` (komma-aufzaehlung; Wörter, „und“-Probe) · `wortgruppen-und-oder` (dito; Wortgruppen, „und/oder“, aber/sondern) · `aufzaehlung-fehler` (dito; Fehlertext, Checkliste Frage 3).
- Kap. `komma-saetze` · Recap `satzreihe-wiederholen` (recap deutsch/satzreihe-und-satzgefuege) · `pfosten-zaehlen` (komma-satzreihe-satzgefuege) · `satzreihe` (dito; mit „und/oder“: beide Antworten) · `satzgefuege` (dito; Nebensatz hinten/vorn/Mitte) · `text-pruefen` (dito; Fehlertext, Checkliste ganz).
Reihenfolge der Kapitel wie im Issue; gebaut wird zuerst Kap. 3 (Musterseite `gleichrangig`).
Ohne Kern-Erweiterungen baubar: Kap. 3, 2 (vorn/hinten/Mitte der Aussage), 4 (Nebensatz hinten, Satzreihe). Wartet auf E02: Fragen/Aufforderung (Kap. 1), Nebensatz vorn/Mitte (Kap. 4).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Recherche bestätigt. Weiter mit init und dem Plan; Kern-Erweiterungen nicht selbst bauen; Baupläne als YAML-Daten; zuerst Aufzählung, Rede vorn/hinten, Nebensatz hinten; Fehlertext zuletzt.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal / Learners / Content / Amount / Terms: gegeben durch Issue lernapps/apps#1476 (Orchestrator-Antwort), 4 Kapitel, Stufe 5-6, Begriffe Zaun, Karte, Pfosten, Komma-Checkliste.
- Look and feel: fixed by the archetype.
- Languages: nur Deutsch (Regeln des Epics).

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. (a)-(e) einverstanden, Reihenfolge wie im Issue, Musterseite aufzaehlung/gleichrangig, SatzbaukastenZeichen.ts ohne Kernänderung gut.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

**Pro Seite (Engagement):** Einstieg = zuerst eine Aufgabe („Setz die Zäune“), dann die Erklärung als Antwort; Wechsel zwischen Sehen, Tun, Lesen; Belohnung = am Kapitelende prüft das Kind einen Text mit der wachsenden Komma-Checkliste. Kein Alltagsanker, keine Geschichte (die Sprache ist der Gegenstand).

**Muster und Komponenten (Lernhandlung):**
- `SatzKarten`, Modus `zeichen` (Kopie aus deutsch-saetze-bauen@work, neues Modul `SatzKartenZeichen.ts`): Karten nebeneinander, dazwischen und am Ende Lücken als Knöpfe. Das Kind wählt je Lücke ein Zeichen (. ? ! , : „ “) oder lässt sie leer. Der Zaun ist das Modell: zwei Pfosten = zwei Sätze = ein Zaun. `check` vergleicht mit den Lücken des gebauten Satzes (`muss`/`darf`); Kann-Kommas gelten in beiden Fassungen. `reason` nennt die Lücke und die Frage der Checkliste. Kann nicht: freie Sätze eintippen. Warum eine Komponente: kein Block setzt Zeichen in Lücken.
- `Checkliste` (K-02, hier zuerst gebaut): `anzeigen` zeigt die Fragen bis zum Kapitel, die neue als „neu“; `pruefen` zeigt einen Text aus generierten Sätzen mit 1-3 Mängeln, das Kind urteilt je Frage und zeigt die Stelle. Kann nicht: eigene Texte prüfen.
- Je Seite eine feste Pflichtfrage zur Probe oder zum typischen Fehler (Nachtrag 2). Den Übungsvorrat liefern die Komponenten (`generated`-Blöcke können den Satzbaukasten nicht laden).
- `Fehlertext` (Kopie von E03) erst, wenn bereit: dann für Kap. 3 und 4 als Fehlertext-Übung.
- Abbildungen: Erklärfiguren (Karten mit Zaun, Pfosten) als selbst gezeichnete SVG in `src/images/` mit Alternativtext; zeigen, was nur im Text stünde. Die beweglichen Karten gibt es nur in der Komponente.

**Daten:** Wortlisten und Baupläne als YAML in `src/data/` (Kopie, Herkunft im Dateikopf), neue Baupläne dort ergänzt (`begleit`, Satzreihe, Satzgefüge hinten); `reason`-Vorlagen in `meldungen.yaml`; Checklistenfragen und Mängelkatalog in `komma-checkliste.yaml`. Modul mit Logik `SatzbaukastenZeichen.ts`: Aufzählung mit 2-5 Gliedern, Rede mit Begleitsatz vorn/hinten/Mitte, Lücken-Berechnung. `Satzbaukasten.ts` und `SatzKartenKern.ts` bleiben unverändert.

**Seiten (je eine Zeile):**
- `satzarten-wiederholen` (recap): Satzarten aus E02, kompakt, ohne Übung.
- `zeichen-am-ende`: Einstieg: drei Sätze ohne Zeichen. Zeichen am Ende setzen; Frage „Will der Satz etwas wissen, mitteilen oder auffordern?“. Belohnung: Zaun am Ende sitzt.
- `saetze-trennen`: Text ohne Satzzeichen in Sätze trennen; Grenzfälle (Aufforderung mit Punkt, Frage ohne Antwort).
- `begleitsatz-vorn-hinten`: Einstieg: Rede mit Begleitsatz; Doppelpunkt vorn, Komma hinten, Punkt der Rede entfällt. Wechsel: Zeichen setzen, dann Zeichen erklären.
- `begleitsatz-mitte`: zwei Kommas um den Begleitsatz; zweiter Redeteil klein.
- `zeichen-wandern`: Begleitsatz verschieben, Zeichen nachziehen; ?/! bleiben in der Rede.
- `gleichrangig` (Musterseite): Einstieg: Aufzählung ohne Kommas, Kind setzt; „und“-Probe; Wörter. Belohnung: Regel selbst formuliert.
- `wortgruppen-und-oder`: Wortgruppen; „und/oder“ ersetzt das Komma; vor „aber/sondern“ Komma.
- `aufzaehlung-fehler`: Fehlertext, zu viele und zu wenige Kommas; Checkliste Frage 3.
- `satzreihe-wiederholen` (recap): Satzreihe und Satzgefüge aus E02, kompakt.
- `pfosten-zaehlen`: Gebeugte Verben finden und zählen; Frage 4.
- `satzreihe`: zwei Hauptsätze; Komma Pflicht (ohne Konjunktion, aber, denn); bei „und/oder“ Kann-Komma, beide Antworten gelten.
- `satzgefuege`: Haupt- und Nebensatz; hinten, vorn, Mitte; Zaun auf beiden Seiten in der Mitte.
- `text-pruefen`: ganzer Text mit der vollen Checkliste (vier Fragen), Fehlertext.

Neue Regeln des Orchestrators (README der Konzepte, 2026-12-13): Eine Auswahl wird nie mit „✓“ markiert, sondern mit Rahmen oder „➜“. `reason` verrät die Lösung nicht: es nennt Regel, Probe oder Frage und was an der Wahl nicht passt; die Lösung zeigt „Lösung zeigen“.

Bereit zum Kopieren (Orchestrator, 22:28/22:37): `Fehlertext` aus lernapps/deutsch-zeitformen@e76c7f9 (Fehlertext.vue/.ts/.test.ts, Texte fehlertext.*, eigene `quelle` zeichen in generate); `SatzbaukastenSatzarten.ts` (`inSatzart`) aus lernapps/deutsch-saetze-bauen@b66f820 mit Feld `imperativ` in verben.yaml (Vue-Prop verben muss `imperativ?: string` deklarieren); Aufforderung: muss „!“ -> bei uns darf „.“ oder „!“. Nebensatz vorn steht noch aus.

Gesamtprüfung (Kind Kl. 5-6, alle Seiten, 360 px) und Fachprüfung (Deutsch, Regelwerk) – Funde und Änderungen:
- Fach: Regelwerk bestätigt für §§ 67-69, 70, 71 E1-E3, 73 E1, 79 E1. „denn“ nennt das Regelwerk nicht; die Pflicht zum Komma folgt aus § 70 (abgeleitet, so in app.yaml/tutor.rules und im Code vermerkt). Geändert: „Wer“-Sätze mit Verb im Plural (Fehler aus dem kopierten SatzbaukastenSatzarten.ts, hier im Generator übersprungen), „!“ bei Aussage als freiwillig (§ 68 E1), Nebensatz in der Mitte natürlicher (Hauptsatz mit Ortsadverb dahinter), „Mal“ als Befehlsform übersprungen, Rede nach dem Pfosten teilen, „Pfosten“ mit „eigenem Subjekt“ präzisiert, Definition Hauptsatz, Konjunktion nur „und/oder“ in der Regel ohne Komma, Kann-Komma in Frage 3 und aufzaehlung-fehler, Adjektivreihen als „später“ markiert (§ 70 E2), „ob“ als Einleitewort.
- Kind: Fehlertext auf dem Handy: Fokus und Scrollen zum Eingabefeld, Satznummern im Text, Auftragstext nennt den Fall „Zeichen zu viel“; Rückmeldungen ohne „Probe: und“ bei Kommas vor Nebensätzen; Zuordnung Begleitsatz (mehrdeutiger Distraktor ersetzt); Satzvorrat je Seite getrennt (zwei Hauptsätze nur Satzreihen); Fachwörter Hauptsatz/Nebensatz aus Kapitel 1 entfernt; Lückennummern sichtbar; Zeichenknöpfe „ und “ beschriftet; Fieldset-Legende ohne durchschnittenen Rahmen.
- Offen/gemeldet (nicht in dieser App behebbar): Zuordnungs-Optionen werden auf dem Handy abgeschnitten (Runtime); „Neue Aufgabe“ ist per Tab die erste Stelle (Runtime); `unanswered`-Text; Fehlertext zeigt nach „Prüfen“ mit falscher Antwort das Eingabefeld nicht mehr, ein erneutes Antippen nötig (Kopie aus deutsch-zeitformen, vermutlich Runtime-Neuaufbau).

Prüfbare Annahmen: `zeichen` hängt am Satzbaukasten-Kern (nur Hauptsatz-/`verbunden`-Baupläne); alles, was Verberst oder Nebensatz vorn braucht, wartet auf E02.


## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] (skipped: kein open-task, kein Material des Erstellers: scope ist optional und wird in der Abschlussaufgabe entschieden) Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Fundament kopieren: Satzbaukasten, SatzKarten (Kern, Schneiden, Umstellen), Wortarten, Daten-YAML und Tests aus deutsch-saetze-bauen@work mit Herkunft im Dateikopf; App mit lernapps create anlegen, Lesen der Strang- und Kompetenz-Ids; Gerüst baut.
- [x] SatzbaukastenZeichen.ts: Aufzählung mit 2-5 gleichrangigen Gliedern (Wörter oder Gruppen, mit und ohne und/oder) als Satz mit Karten und Lücken (muss/darf/keins) samt Test mit 1000 Seeds.
- [x] SatzKarten-Modus zeichen (SatzKartenZeichen.ts + Lücken-Knöpfe in SatzKarten.vue): generate, check, solution, wrong, reason (Meldungen als Vorlagen in meldungen.yaml), describe, about, Tests; Kann-Komma in beiden Fassungen.
- [x] Musterseite aufzaehlung/gleichrangig: Einstieg mit Aufgabe, und-Probe, Figur Zaun zwischen Karten, SatzKarten zeichen, Pflichtfrage; Lerntest und Fachprüfung der Seite.
<!-- tasks: pattern (4 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Die übrigen Seiten dürfen dem Muster folgen. Zweite Kartenaufgabe soll sich unterscheiden (reihe-gruppe oder oder-Aufzählungen). denn: Komma Pflicht, aus der Systematik des Regelwerks abgeleitet, in der Fachprüfung so nennen.
- [x] Checkliste (K-02) bauen: Checkliste.vue/.ts/.test.ts, Modi anzeigen und pruefen, Daten komma-checkliste.yaml (4 Fragen, Mängelkatalog); Seite aufzaehlung/wortgruppen-und-oder.
- [x] Kapitel aufzaehlung abschließen: Seite aufzaehlung-fehler (Checkliste pruefen, Frage 3); Fehlertext nur, wenn der Orchestrator ihn freigibt.
- [x] Kapitel woertliche-rede: SatzbaukastenZeichen um Rede mit Begleitsatz vorn/hinten/Mitte ergänzen, Baupläne begleit in YAML; Seiten begleitsatz-vorn-hinten, begleitsatz-mitte, zeichen-wandern; Frage 2 der Checkliste.
- [x] Kapitel komma-saetze: Satzreihe (und/oder Kann-Komma), Satzgefüge mit Nebensatz hinten; Seiten satzreihe-wiederholen (recap), pfosten-zaehlen, satzreihe, satzgefuege; Frage 4.
- [x] Kapitel satzende: Satzschlusszeichen mit Aussage; Fragen und Aufforderungen und Nebensatz vorn nach Push von E02 (neu kopieren, Orchestrator fragen); Seiten satzarten-wiederholen (recap), zeichen-am-ende, saetze-trennen; Frage 1.
- [x] Abschlussseite text-pruefen: ganzer Text mit der vollen Komma-Checkliste; Fehlertext (Kopie von E03), sobald bereit.
- [x] Erklärfiguren als SVG in src/images/ (Zaun, Pfosten, Begleitsatz-Stellungen) mit Alt-Text; Seiten verbessern.
- [x] Medien, Glossar (Zaun, Pfosten, Satzreihe, Satzgefüge, Aufzählung, wörtliche Rede, Begleitsatz), scope und tutor.rules.
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Checkpoints research, plan, Musterseite und Veröffentlichen bestätigt (durch den Orchestrator, Freigabe des Menschen zur Veröffentlichung); in Commit gemergt (344cb88), Deploy geprüft.

### Creator turns after the plan

Vier Nachrichten des Orchestrators nach dem Plan: Freigabe der Musterseite, Satzarten, Nebensatz, Fehlertext bereit; Benennung „Satzzeichen-Checkliste“; Freigabe zum Veröffentlichen.

### Where I had to guess

Seitenzahl je Kapitel (14 Seiten statt der Kapitel allein); Fehlertext-Eingabe als Wort mit Zeichen („Äpfel,“); „!“ bei Aussage als freiwillig (später mit dem Orchestrator bestätigt); Komma vor „denn“ aus § 70 abgeleitet (bestätigt); `anzeigen` der Checkliste als eigene Komponente (README-Regel); Selbsteinschätzung je Kapitel mit je 2 bis 4 Schritten.
