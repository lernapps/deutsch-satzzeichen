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

# Increment: fable-pruefung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners can do after this increment. -->

Die Funde der Fable-Prüfung (Nachtrag 4, vier Prüffragen) sind in der veröffentlichten App behoben oder mit Grund als offen genannt.

## Key decisions

<!-- One line each: decision and reason. Your own choice without the creator: mark "(guess)". -->

- Arbeit auf dem Branch `work` statt `increment/02-…`: so hat es der Orchestrator angeordnet.
- Keine Zwischen-Checkpoints: Der Auftrag nennt als Halt nur den Vorschau-PR; gemergt wird nicht.

## Notes

<!-- New competencies by chapter (ids of the strand), didactic approach, scope, sources and licences, open questions. -->

Fable-Bericht: 14 Funde an der App, 6 an Vorlage und Laufzeit (diese gehen an den Orchestrator). Keine neuen Kompetenzen.

- Offene Aufgaben (`open-task`) je Kapitel und eine am App-Ende (Fund 1).
- Satzreihe und Satzgefüge aus sinnvollen Satzpaaren (`src/data/satzpaare.yaml`): ohne Konjunktion, „und“ mit einem Subjekt, natürlicher Nebensatz in der Mitte, wenig Unsinn (Funde 3, 4a, 4b, 11).
- Wörtliche Rede: jede Karte ein Satzglied, Anfangslücke immer, auch leere Lücken; Ich- und Du-Sätze (Funde 5, 11).
- Aufzählung auch im Subjekt, Gegensatz mit „aber/doch/jedoch“, „keinen …, sondern“ (Funde 4c, 5, 12).
- Neu: Pfosten finden (Karten ohne Rahmen), Umbau-Aufgabe „vorher – jetzt“ (Funde 4d, 4e, 5).
- Text prüfen: Mängel zum Kapitelthema, höchstens einer am Satzende, neue Mängelarten (Funde 4f, 4g, 6).
- Feste Fragen: falsche Rückmeldung, Reihenfolge der Optionen, schwache Fragen, Begriff „Teilsatz“ (Funde 2, 7–10, 13, 14).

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
- [x] (skipped: Auftrag steht unter Answers; keine Fragen offen) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen, nur Korrekturen) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator (vom Creator gewünscht), kein Zwischen-Stopp vorgesehen: „Behebe seine Funde auf work. […] Leg einen Vorschau-PR nach main an […] Dann wartest du.“

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

- Auftrag (Orchestrator, vom Creator gewünscht): „Fable-Prüfung deiner veröffentlichten App … Behebe seine Funde auf `work` … Leg einen Vorschau-PR nach `main` an … Nicht mergen.“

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
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Funde und Vorgehen stehen im Plan; der Auftrag sieht den Bericht erst mit dem Vorschau-PR vor) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator (vom Creator gewünscht), kein Zwischen-Stopp vorgesehen: „Behebe seine Funde auf work. […] Leg einen Vorschau-PR nach main an […] Dann wartest du.“

### Content method

<!-- One line each: the guide's patterns, figures and components used, and where; anything new, what it does and
cannot. Something new goes into the guide in the slice that adds it. -->

- Kapitel 1: Frage `grenzfall-frage` neu (rhetorische Frage), `indirekte-frage` auf `saetze-trennen`, Umstellprobe als Beispiel, offene Aufgabe.
- Kapitel 2: Karten je Satzglied, Umbau-Aufgabe (`SatzKarten`, Feld `umbau`), Weglassprobe als Text und Frage, offene Aufgabe.
- Kapitel 3: Aufzählung im Subjekt, Gegensatz-Sätze aus `satzpaare.yaml`, Mängel gewichtet, offene Aufgabe.
- Kapitel 4: Plan-Art `paare`, Modus `pfosten` von `SatzKarten` (Pfosten antippen), Umbau-Aufgabe, offene Aufgaben für Kapitel und App.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch work laut Auftrag) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Werkzeug-Update kam mit dem Merge von main; lernapps check grün) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Gemeinsam: satzpaare.yaml und Generator (paare, Gegensatz, Subjekt-Aufzählung, Rede je Satzglied, Umbau, Modus pfosten, gewichtete Mängel); kein Sub-Agent
- [x] Kapitel satzende: Funde 2, 7, 8, 9, 14 und offene Aufgabe
- [x] Kapitel woertliche-rede: Funde 4e, 5, 9, 14 und offene Aufgabe
- [x] Kapitel aufzaehlung: Funde 4c, 4f, 9, 12, 13 und offene Aufgabe
- [x] Kapitel komma-saetze: Funde 3, 4a, 4b, 4d, 10 und offene Aufgaben (Kapitel und App)
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator (vom Creator gewünscht), kein Zwischen-Stopp vorgesehen: „Behebe seine Funde auf work. […] Leg einen Vorschau-PR nach main an […] Dann wartest du.“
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
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
