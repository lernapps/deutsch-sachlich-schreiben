---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 6 }
---

# Plan: deutsch-sachlich-schreiben, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Die Kinder prüfen, ordnen und schreiben sachliche Texte (Brief, Bildbeschreibung, informierender Text, Paraphrase,
Inhaltsangabe) und lernen, sich an Material, Bild und Text zu halten (Leitidee aus lernapps/apps#1495).

## Key decisions

- `scope`: ja, weil die Kapitel mit `open-task` enden.
- Archetyp `explainer`, Format 2, `strand: deutsch/schreiben`: Seiten erklären, darauf folgen Übungen (Issue #1495).
- Checkliste der Sachlichkeit hat genau fünf Fragen; E10s Fragen stehen als „gelten weiter“ daneben (Antwort Orchestrator).
- Selbsteinschätzung je Kapitel, vier Aufgaben (20 in der App, Obergrenze der Skill).
- Fragen allgemein formuliert, Formspezifisches im Hinweis; letzte offene Aufgabe prüft eine neue Form (Antwort Orchestrator).
- Briefform aus frei zugänglichen Darstellungen und Amtlichem Regelwerk; DIN 5008 ungeprüft, keine Maße (Antwort Orchestrator).

## Notes

Karte (`map/deutsch.yaml`, gelesen): alle sechs Richtstufe 7-8, Strang `deutsch/schreiben`.

| Kapitel | Baustein(e) | setzt voraus (Recap) |
|---|---|---|
| 1 Sachlicher Brief und E-Mail | formeller-brief | schreibziel-und-adressat |
| 2 Ein Bild beschreiben | bildbeschreibung | gegenstand-beschreiben |
| 3 Informierender Text aus Material | informierender-text-aus-material | bericht, diagramme-lesen, quellen-pruefen |
| 4 Fremde Aussagen wiedergeben | paraphrasieren | indirekte-rede |
| 5 Basissatz und Inhaltsangabe | basissatz, inhaltsangabe | kernaussagen-wiedergeben, handlung-erschliessen, indirekte-rede |

Didaktik: eine wachsende Checkliste der Sachlichkeit (K-02, eine Frage je Kapitel) und der Schreibfahrplan (K-01).
Vorbilder: E10 (`deutsch-schreiben-planen-beschreiben`), E12 (`deutsch-lesestrategien`), E04 (`deutsch-satzzeichen`).

Weg und Fehlvorstellung je Baustein (selbst herleiten, dann Regel):

- formeller-brief: zwei Fassungen an denselben Empfänger vergleichen, Teile legen. Fehler: Chatton; Komma/Großschreibung nach der Anrede; Punkt nach Gruß oder Betreff.
- bildbeschreibung: erst verorten, dann ordnen, dann Sehen von Schließen trennen. Fehler: links/rechts aus dem Bild heraus; Deutung als Tatsache.
- informierender-text-aus-material: jeden Satz am Material belegen. Fehler: Weltwissen statt Material; Wert falsch gelesen; Meinung.
- paraphrasieren: Sinn vergleichen, dann kennzeichnen. Fehler: Sinn verändert; nur abgeschrieben; Sprecher fehlt.
- basissatz: Bausteine aus der Werkkarte zusammensetzen. Fehler: Handlung statt Thema; Angabe fehlt.
- inhaltsangabe: Schritte ordnen, Mängel finden. Fehler: Präteritum, wörtliche Rede, Spannung, Wertung, Nacherzählung.

Seiten je Kapitel (in Klammern die Voraussetzungen von außen; die Recap-Seite steht am Kapitelanfang):

- `brief`: `das-brauchst-du` (schreibziel-und-adressat) · `teile` · `ton-und-form` · `brief-pruefen`
- `bild`: `das-brauchst-du` (gegenstand-beschreiben) · `verorten` · `aufbau` · `sehen-und-wirkung`
- `material`: `das-brauchst-du` (bericht, diagramme-lesen, quellen-pruefen) · `herkunft` · `material-ordnen` · `text-schreiben`
- `wiedergeben`: `das-brauchst-du` (indirekte-rede) · `sinn-behalten` · `kennzeichnen` · `eigene-wiedergabe`
- `inhaltsangabe`: `das-brauchst-du` (kernaussagen-wiedergeben, handlung-erschliessen, indirekte-rede) · `basissatz` · `handlung` · `maengel` · `schreiben`

Umfang: die sechs Bausteine mit Recap-Seiten; nur Deutsch. Nicht hier: Leserbrief, Bewerbung, Sachtext zusammenfassen
(Issue, Abgrenzung). Eigene Texte prüft das Kind selbst; die App speichert und sendet keine Texte.

Quellen: Karte, KMK-Zuordnung in `lernapps/apps` `.vibe/research-deutsch.md` (gelesen: Zeilen zu den sechs Bausteinen).
Amtliches Regelwerk, Verbformen, Lizenzen von Texten und Bildern: noch zu prüfen, vor dem jeweiligen Kapitel.
DIN 5008: ungeprüft (kostenpflichtig).

Musterseite (material/herkunft), Lernenden- und Fachprüfung: mehrdeutige Sätze ersetzt, Wertung einheitlich erklärt,
„Herkunft“ und „belegt“ erklärt, Diagrammsätze nicht mehr am Wortlaut erratbar („mehr/weniger als die Hälfte“,
mehr Vorlagen), Aufgabe zum Deuten der Zahlen ergänzt. Offen: Schreiben übt erst die offene Aufgabe am Kapitelende.

Ganze App: Prüfer als Kind (7-8) und Fachprüfung Deutsch, je zwei Durchgänge, dazu der Fable-Prüfer; Funde behoben.
Erledigt u. a.: zweite gültige Lösungen (Ordnen, Fassungen), an Oberflächenmerkmalen erratbare Sätze, Regeln vor ihrer
Erklärung, fehlende Bilder an Aufgaben, Satzfehler. Bildschirme bei 360 px und 1280 px angesehen (Übersichten), die
Selbsteinschätzung einmal durchlaufen.

Offen: In `brief-pruefen` steckt in jedem Mustertext genau ein Fehler (eine Frage, kopierte Komponente ohne fehlerfreie
Texte). Die Selbsteinschätzung fragt 20 Aufgaben, fünf Seiten erscheinen als „Nicht abgefragt“. DIN 5008, die Maße der
Gemälde an den Museen und der Hebel-Wortlaut am Scan sind ungeprüft („Versicherung geben“ nach Gutenberg, Wikisource hat
„gehen“). Tastatur- und Touch-Bedienung der Übungen nicht von Hand getestet. Die Recap-Seiten verlinken die
Lernlandkarte als externe Seite.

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
      Creator: Orchestrator: Ja zu allen drei Vorschlägen. Weiter mit init und Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #1495: „Ich schreibe sachlich: Ich halte mich an das, was im Material, im Bild oder im Text steht, kennzeichne
  fremde Aussagen und lasse meine Meinung weg, wo sie nicht gefragt ist.“
- Learners: Issue #1495: Deutsch als Muttersprache am Gymnasium, Richtstufe 7-8; baut auf E10, E12, E13, E14, E17.
- Model and focus: die Apps aus Welle 1 und E10/E12; viele Übungen, möglichst generiert (Issue, Regeln).
- Hurdles: Issue: Wertung in der Beschreibung, Angabe nicht im Material, fremde Aussage ohne Kennzeichnung,
  Präteritum oder wörtliche Rede in der Inhaltsangabe, unpassende Anrede.
- Content: ich, aus den Quellen (Regeln Nr. 4); literarische Texte und Bilder nur gemeinfrei.
- Amount: Issue: 5 Kapitel, 6 Bausteine, alle in der ersten Fassung.
- Languages: Regeln: „Nur Deutsch.“
- Look and feel: ruhig wie ein Arbeitsblatt (Explainer-Laufzeit).
- Terms: „Checkliste der Sachlichkeit“, „Schreibfahrplan“, „Basissatz“; Fachwörter nach den KMK-Standards (Regeln Nr. 2).
- Finding the app: „Inhaltsangabe schreiben“, „sachlicher Brief“, „Bildbeschreibung“, „informierender Text“, „paraphrasieren“ (guess)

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
      Creator: Orchestrator: Ja zum Plan E20. Weiter mit der Musterseite material/herkunft.

### Content method

Seitenbau: Einstiegsaufgabe · Regel mit Beispiel, Gegenbeispiel, typischem Fehler · Übungen leicht → schwer. Jedes
Kapitel endet mit einer offenen Aufgabe (`open-task` der Laufzeit, Prüfpunkte und Musterlösung) und der Checkliste.

| Seite | neuer Schritt | Übungen (leicht → schwer) |
|---|---|---|
| brief/teile | Teile und Reihenfolge von Brief und E-Mail | Frage · `Ordnen` E-Mail · `Ordnen` Brief · Zuordnung |
| brief/ton-und-form | Ton zum Empfänger; Komma, Kleinschreibung, kein Punkt | Fragen · `Sortieren` sachlich/privat · Form prüfen |
| brief/brief-pruefen | Schreibfahrplan, Frage 1 | `Schreibfahrplan` · `Checkliste` · offene E-Mail |
| bild/verorten | drei Ebenen, links/rechts vom Betrachter | Frage · `Bildraster` · Frage |
| bild/aufbau | Angaben, Gesamteindruck, Bereiche, Farben, Wirkung | Fragen zum Gemälde · `Ordnen` |
| bild/sehen-und-wirkung | Sehen gegen Schließen, Frage 2 | `Sortieren` · `Checkliste` · offene Bildbeschreibung |
| material/herkunft | vier Herkünfte eines Satzes | Frage · `Materialpruefer` (Text, dann Diagramm) · Frage |
| material/material-ordnen | Gliederung, Diagramm in Worte | `Sortieren` · `Materialpruefer` · Fragen |
| material/text-schreiben | Frage 3 | `Schreibfahrplan` · `Checkliste` · offener Text aus 3 Materialien |
| wiedergeben/sinn-behalten | Paraphrase behält den Sinn | Fragen (fest) · `Sortieren` |
| wiedergeben/kennzeichnen | Redeeinleitung, „laut“, Konjunktiv I | Frage · `Wiedergabe` |
| wiedergeben/eigene-wiedergabe | Frage 4 | `Checkliste` · offene Paraphrase |
| inhaltsangabe/basissatz | fünf Bausteine; Thema statt Handlung | Frage · `Basissatz` · Thema wählen |
| inhaltsangabe/handlung | Schritte knapp, in Reihenfolge | Erzählung (K-16) · Markierübung · `Ordnen` |
| inhaltsangabe/maengel | Präsens, Perfekt, keine Rede, keine Wertung | Fragen · `Checkliste` (Frage 5) |
| inhaltsangabe/schreiben | alle fünf Fragen | offene Inhaltsangabe · `Checkliste` · offene Prüfung einer neuen Form (E-Mail an einen Verein) |

Figuren: eigene SVG; Gemälde gemeinfrei (Wikimedia Commons, Nachweis je Bild), Vorschlag Bruegel „Jäger im Schnee“
(1565) und ein zweites zum selbst Beschreiben. Erzählungen gemeinfrei, Vorschlag Hebel „Der kluge Richter“ (Vorbild)
und Grimm „Der alte Großvater und der Enkel“ (selbst zusammenfassen). Beide Angaben noch an der Quelle zu prüfen.

Daten: `checkfragen.yaml` (fünf Fragen + E10-Fragen als „gelten weiter“), `checktexte.yaml` (Mustertexte mit
Mängelkatalog), `schreibformen.yaml`, `ordnen.yaml`, `sortieren.yaml`, `material.yaml`, `bildraster.yaml`,
`wiedergabe.yaml`, `werkkarten.yaml`, `meldungen.yaml`; Texte in `src/texts/`.

Komponenten: Kopien `Checkliste`, `ChecklisteAnzeige`, `Sortieren`, `Ordnen`, `Zufall` (E10, work 006c1c7);
`Schreibfahrplan`, `SchreibfahrplanAnzeige` (E09, work 5dc692d); K-16-Hüllen `TextReader`, `MarkingExercise` (E12).
Neu und eigen: `Materialpruefer`, `Bildraster` (beide im Issue), `Wiedergabe` und `Basissatz` (generierte Aufgaben, die
das Issue verlangt und die kein Block kann: Die Sätze entstehen aus Listen). Sie speichern nichts.
Keine prüft eigene Texte der Kinder; das tut das Kind mit Prüfpunkten und Musterlösung.

Ablauf je Seite (Einstieg · Wechsel · Ertrag · Situation): Jede Seite beginnt mit einer Aufgabe vor der Erklärung,
wechselt zwischen Ansehen, Lesen und Tun und endet mit dem, was das Kind jetzt kann. Eine Rahmengeschichte gibt es nicht
(Issue); jede Übung nennt den Empfänger:

| Seite | Einstieg | Empfänger oder Anlass | Ertrag |
|---|---|---|---|
| brief/teile · ton-und-form · brief-pruefen | zwei Nachrichten vergleichen · passende Anrede wählen · Fahrplan legen | Schulleitung, Verein | eigene E-Mail |
| bild/verorten · aufbau · sehen-und-wirkung | wo steht was? · welche Angabe fehlt? · Satz sehen oder deuten? | Klasse, die das Bild nicht sieht | eigene Bildbeschreibung |
| material/herkunft · material-ordnen · text-schreiben | woher weiß der Satz das? · wohin gehört es? · Weg legen | Leser der Schülerzeitung | eigener Text aus Material |
| wiedergeben/sinn-behalten · kennzeichnen · eigene-wiedergabe | gleich oder anders? · wer spricht? · Text prüfen | Klasse | eigene Paraphrase |
| inhaltsangabe/basissatz · handlung · maengel · schreiben | Thema raten · lesen und markieren · Mangel finden · Basissatz | Klasse, die die Geschichte nicht kennt | eigene Inhaltsangabe und Prüfung einer neuen Form |

Weiteres Kapitel später: Ordner in `src/`, Eintrag in `app.yaml`, Frage in `checkfragen.yaml`, Runden in den Daten.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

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
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite material/herkunft mit Materialpruefer bauen (Erklärung, Beispiel, Gegenbeispiel, generierte Sätze zu Text und Diagramm); zeigt die vier Herkünfte.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die übrigen Seiten folgen diesem Muster. Am Ende der Seite einen Schritt ergänzen, in dem das Kind selbst formuliert.
- [x] Gemeinsames kopieren: Checkliste, Sortieren, Ordnen, Schreibfahrplan, K-16-Hüllen, Daten der fünf Fragen.
- [x] Kapitel brief bauen: Recap, teile, ton-und-form, brief-pruefen.
- [x] Kapitel bild bauen: Recap, verorten (Bildraster), aufbau, sehen-und-wirkung; Gemälde mit Nachweis.
- [x] Kapitel material fertigstellen: Recap, material-ordnen, text-schreiben.
- [x] Kapitel wiedergeben bauen: Recap, sinn-behalten, kennzeichnen (Wiedergabe), eigene-wiedergabe.
- [x] Kapitel inhaltsangabe bauen: Recap, basissatz (Basissatz), handlung (K-16), maengel, schreiben.
- [x] Zwei Prüfer (Kind Klasse 7-8, fachlich Deutsch mit Regelwerk), Funde beheben; danach Fable-Prüfer, Funde beheben.
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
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
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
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

Commit: Explore, Plan und Code abgeschlossen; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen beantwortet
(die ersten drei von der Orchestrator-Session, die Freigabe vom Creator, über sie weitergegeben). Vorschau-PR nach
`main` gemergt. Katalogeintrag offen, macht nicht diese Session.

### Creator turns after the plan

1, von der Orchestrator-Session weitergegeben: Freigabe zum Veröffentlichen.

### Where I had to guess

- „Finding the app“: Suchwörter selbst gewählt.
- Freigegebene Aufgabenzahl der Selbsteinschätzung: 25 statt etwa 15 bis 20, weil jede Seite eine Frage bekommt.
- Checkliste (K-02) um fehlerfreie Texte erweitert, weil die kopierte Komponente keine kennt.
- Hebel: heutige Schreibung und Absätze behalten, nur den Wortlaut am Scan der Erstausgabe geprüft.
- DIN 5008 und Gemäldemaße an den Museen ungeprüft gelassen.
