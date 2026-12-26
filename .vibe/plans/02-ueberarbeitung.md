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
failedChecks: { checks-pass: 1 }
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

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Die Kinder verstehen auf jeder Seite, wozu sie da ist und wie ihre Teile zusammenhängen, und schreiben offene Aufgaben, die sie am Inhalt selbst prüfen können (Nachtrag 7 der Epic-Regeln, lernapps/apps#488).

## Key decisions

- Alle 16 Inhaltsseiten werden umgebaut, die 5 Recap-Seiten bekommen nur einen ersten Absatz: überall fehlten Anschluss und Wozu, Erklärungen standen doppelt, Checklisten prüften die Form.
- Branch `ueberarbeitung` statt `increment/02-…` (Vorgabe des Auftrags).
- Kein Tooling-Update in diesem Branch: dafür ist der offene PR #3 des Updaters da.
- Geprüfte Fakten, Quellen, Komponenten und Generatoren bleiben; neue Lagen und Texte sind ausgedacht.

## Notes

Bestand (alle Seiten im Quelltext gelesen): Kein Bedarf an neuen Bausteinen oder neuen Fachtatsachen. Seitenaufbau jetzt:
Anschluss und Wozu · Fund · eine Erklärung im Fließtext mit höchstens einem „Merke“ (Definitionskarte nur für ein neues Fachwort, keine Box „Typischer Fehler“) · Üben · offene Aufgabe mit Lage, Adressat, Material, Prüfpunkten zum Inhalt und Musterlösung.

Herkunft eines Satzes: „Wertung“ und „steht nicht drin“ überschneiden sich. Die Erklärung sagt die Reihenfolge der Fragen (erst: lobt, tadelt oder rät er?).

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
- [x] (skipped: kein neuer Stoff; Lagen und Fehler stehen im ersten Plan und in Nachtrag 7) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen, Inhaltsleitfaden deckt alles) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Übungsart) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter: Ein Platz ist frei. Bau nach dem freigegebenen Plan bis Fertig ohne Zwischenstopp.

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
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter, bau nach dem freigegebenen Plan bis Fertig ohne Zwischenstopp.

### Content method

| Seite | Fund am Anfang | Neue offene Aufgabe (Lage, Material) |
|---|---|---|
| brief/teile | zwei Nachrichten: welche Zeile sagt das Thema? | aus Jonas Notizen die ganze Mail an die Bücherei bauen, Unpassendes weglassen |
| brief/ton-und-form | gleiche Bitte, zwei Töne | Platz gesperrt: wütenden Entwurf an den Platzwart neu schreiben, Grund vom Aushang beachten |
| brief/brief-pruefen | Form stimmt, Ton nicht (neue Frage) | Probetraining: nur fragen, was nicht auf dem Aushang steht |
| bild/verorten | Ballon links oder rechts | eigene Zeichnung (neu, SVG) für Mia zum Nachzeichnen beschreiben |
| bild/aufbau | welcher erste Satz | Audioguide: Tims ungeordneten Anfang zum „Wanderer“ verbessern |
| bild/sehen-und-wirkung | worauf kannst du zeigen | Bildbeschreibung für blinde Besucher eines Museums |
| material/herkunft | darf der Satz in den Artikel? | als Redaktion vier Sätze eines Entwurfs behalten oder streichen, begründen |
| material/material-ordnen | Zettelchaos | Elternbrief Sportfest aus Zetteln mit Unwichtigem ordnen |
| material/text-schreiben | „die meisten“ bei 24 von 60? (neue Frage) | Artikel Bücherei mit einer unsicheren vierten Quelle |
| wiedergeben/sinn-behalten | gleich oder anders | falsche Weitergabe einer Trainerin berichtigen (meistens, nur bei, vielleicht) |
| wiedergeben/kennzeichnen | wessen Meinung | Zeitungsentwurf: wo klingt Fremdes wie Eigenes? |
| wiedergeben/eigene-wiedergabe | Timos Satz | zwei Personen, die sich widersprechen, wiedergeben |
| inhaltsangabe/basissatz | welcher erste Satz | zu einer kurzen erfundenen Geschichte selbst das Thema finden |
| inhaltsangabe/handlung | im Text markieren | neue kurze Geschichte auf die nötigen Schritte kürzen |
| inhaltsangabe/maengel | was stört | Zusammenfassung mit richtigen und falschen Sätzen redigieren |
| inhaltsangabe/schreiben | die Geschichte | Grimm-Inhaltsangabe und E-Mail an den Verein, Prüfpunkte mit Inhalt |

Recap-Seiten: erster Absatz mit Anschluss und Wozu.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: der offene PR #3 des Updaters bringt das Update getrennt) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] (skipped: scope steht seit der ersten Version und bleibt) Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] brief (formeller-brief): teile, ton-und-form, brief-pruefen, Recap-Absatz; die Hauptsession schreibt selbst, ohne Sub-Agenten
- [x] bild (bildbeschreibung): verorten mit neuer Zeichnung, aufbau, sehen-und-wirkung, Recap-Absatz; die Hauptsession schreibt selbst, ohne Sub-Agenten
- [x] material (informierender-text-aus-material): herkunft, material-ordnen, text-schreiben, Recap-Absatz; die Hauptsession schreibt selbst, ohne Sub-Agenten
- [x] wiedergeben (paraphrasieren): sinn-behalten, kennzeichnen, eigene-wiedergabe, Recap-Absatz; die Hauptsession schreibt selbst, ohne Sub-Agenten
- [x] inhaltsangabe (basissatz, inhaltsangabe): vier Seiten, Recap-Absatz; die Hauptsession schreibt selbst, ohne Sub-Agenten
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] (skipped: die Lernendenprüfung macht der Fable-Prüfer am Ende (Vorgabe des Auftrags)) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: macht der Fable-Prüfer am Ende) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: kein neues Muster; Fachprüfung im Fable-Durchgang) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Bau nach dem freigegebenen Plan bis Fertig ohne Zwischenstopp.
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
      Creator: Orchestrator: Gemergt (PR #4). Creator, darin zitiert: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Stand und Rückschau kommen als PR, nicht als Push auf main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Gemergt (PR #4). Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig.
- [x] (skipped: Plan kommt als PR auf main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit: abgeschlossen. Checkpoints Recherche, Plan und Musterseite von der Orchestrator-Session beantwortet. PR #4 von ihr gemergt, mit Freigabe des Creators (über sie weitergegeben). Lauf „Pages“ grün, neuer Inhalt unter der Adresse der App geprüft. Katalogeintrag unverändert.


### Creator turns after the plan

0; alle Rückmeldungen kamen von der Orchestrator-Session.


### Where I had to guess

- Neue Lagen, Geschichten und die Zeichnung `park.svg` selbst erfunden.
- Lernenden- und Fachprüfung in einem Durchgang (Fable); nach dessen Funden keine zweite Prüfung.
- Nicht geändert: zwei Karten im Schreibfahrplan, die der Prüfer als Kleinigkeit nannte; Kennungen einiger Übungen.

