---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Lernende verstehen auf jeder Seite, wozu sie das lernen und wie Fund, Erklärung und Übung zusammenhängen. Am Ende jedes Kapitels wenden sie die Zeichen an einer konkreten Lage an und prüfen ihre Antwort am Inhalt.

## Key decisions

- Branch `ueberarbeitung` statt `increment/03-…`: so hat es der Orchestrator angeordnet.
- Alle 12 Übungsseiten werden umgebaut, die 2 Wiederholungen bekommen Anschluss und Wozu. Generatoren, Komponenten, Aufgaben-ids und Quellen bleiben.
- Kein `scope`: Die Seiten behandeln die Regeln so weit wie bisher, die Abgrenzung steht im Issue (7-8: Einschübe, Infinitivgruppen).
- Lern- und Fachprüfung: Kapitelseiten selbst in den Screenshots angesehen; die Prüfung als Kind und fachlich übernimmt der Fable-Prüfer vor der Fertigmeldung (Auftrag, Schritt 6).
- Fable-Funde an Seiten und Daten behoben. In einem zweiten Pull Request in den eigenen Komponenten behoben: große Satzanfänge im Text-Modus, falsche Rückmeldung bei einem Anführungszeichen vor dem Begleitsatz, Lösung beim freiwilligen Komma, Screenreader-Beschriftung am Satzende. Offen als Funde an der Vorlage: gleiche Aufgaben bei gleichem Bauplan; die Laufzeit prüft die Formulierung der Checkpunkte nicht.

## Notes

Bestand: Alle 12 Übungsseiten beginnen mit einer Kartenaufgabe ohne Wozu und ohne Fund. Die Erklärung steht mehrfach (Text, Tabelle, Figur, Definitionen). Offene Aufgaben nur am Kapitelende, ohne Lage und Adressat, die Checklisten prüfen Regeln und Form statt den Inhalt am Material.

Keine neuen Kompetenzen (Nachtrag 7 aus #488). Ansatz je Seite:
1. Erster Absatz: Anschluss an die vorige Seite und Wozu an einer Lage aus dem Alltag.
2. Einstieg: ein Fund (meist zwei Schreibungen mit verschiedenem Sinn), an dem das Kind selbst etwas bemerkt.
3. Eine Erklärung im Fließtext, die den Fund erklärt, höchstens ein Merksatz. Definitionskarten nur für neue Fachwörter. Tabellen, die den Text wiederholen, entfallen.
4. Übung: erst die Kartenaufgaben, dann Fragen, die eine Begründung verlangen.
5. Kapitelende: offene Aufgabe mit Lage, Adressat, abgedrucktem Material, Checkliste mit Inhalt, Musterlösung.

Umfang: nur Texte, Fragen und offene Aufgaben in `src/`. Quellen wie bisher (Amtliches Regelwerk 2024, §§ 67-73, 75, 79); neu gestützt: § 79 (1) wörtliche Rede ist im Wortlaut Wiedergegebenes, § 75 E1 indirekte Rede ohne Doppelpunkt, § 69 E1 Frage in Aussageform mit Fragezeichen (gelesen in der Online-Fassung https://grammis.ids-mannheim.de/rechtschreibung/6198, nicht mit dem PDF verglichen).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] (skipped: Auftrag (Nachtrag 7) steht fest, keine neuen Kompetenzen) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen, Quellen aus dem Inhaltsleitfaden) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt, nur vorhandene Blöcke) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja zu Recherche und Plan. Die Funde sind gut, weil das Zeichen dort den Sinn entscheidet. Indirekte Rede mit „dass“ ohne Anführungszeichen ist richtig. Ja auch zu Kapitel 1 als Muster und dann dem Rest ohne Zwischenstopp. Ich prüfe am Ende alles in der Vorschau.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente und keine neue Art von Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Orchestrator hat den Plan schon bestätigt) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zu Recherche und Plan. Ja auch zu Kapitel 1 als Muster und dann dem Rest ohne Zwischenstopp. Ich prüfe am Ende alles in der Vorschau.

### Content method

- Keine neuen Komponenten, Generatoren oder Figurenarten. Fragen (`single-choice`, `multiple-choice`, `matching`, `true-false`, `number`), `SatzKarten`, `Checkliste`, `Fehlertext`, `ChecklisteAnzeige`, `open-task` wie bisher.
- Neuer Seitenaufbau (alle Übungsseiten): Anschluss und Wozu, `einstieg` mit Fund als Frage, `regel` als Fließtext mit höchstens einem Merksatz, `uebung`, am Kapitelende `rueckblick` und `schreiben`.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung laut Auftrag) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Werkzeug-Update liegt schon auf main (1a505fa)) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel satzende (Muster): zeichen-am-ende, saetze-trennen, Wiederholung; ohne Sub-Agent
- [x] Kapitel woertliche-rede: drei Seiten; ohne Sub-Agent
- [x] Kapitel aufzaehlung: drei Seiten; ohne Sub-Agent
- [x] Kapitel komma-saetze: vier Seiten, Wiederholung; ohne Sub-Agent
<!-- tasks: slices (4 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Ja auch zu Kapitel 1 als Muster und dann dem Rest ohne Zwischenstopp. Ich prüfe am Ende alles in der Vorschau.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: a push of main is not allowed here; the plan travels in the follow-up pull request) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Recherche und Plan bestätigt, Kapitel 1 als Muster freigegeben, veröffentlicht (Merge durch den Orchestrator), Folge-Korrekturen als zweiter Pull Request.

### Creator turns after the plan

Keine Nachricht des Creators; die Checkpoints hat der Orchestrator beantwortet (zwei Nachrichten: Plan und Muster; Folgeauftrag mit dem Ja zum Veröffentlichen).

### Where I had to guess

- Lagen und Material der Funde und offenen Aufgaben sind selbst erfunden.
- Die Regelstellen zu indirekter Rede und Frage in Aussageform stammen aus der Online-Fassung (grammis); nur § 79 ist am PDF nachgesehen.
