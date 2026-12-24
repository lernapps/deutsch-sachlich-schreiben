---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch als Muttersprache, Gymnasium. Grundlage ist die Lernlandkarte Deutsch (`lernapps.net/apps/map/deutsch.json`),
Strang `deutsch/schreiben`, und der Bauauftrag lernapps/apps#1495 (Überblick #488). Titel und Texte nennen keine
Klassenstufe.

## Competencies

| Kapitel (Ordner) | Bausteine | Seiten |
|---|---|---|
| `brief` | formeller-brief | teile, ton-und-form, brief-pruefen |
| `bild` | bildbeschreibung | verorten, aufbau, sehen-und-wirkung |
| `material` | informierender-text-aus-material | herkunft, material-ordnen, text-schreiben |
| `wiedergeben` | paraphrasieren | sinn-behalten, kennzeichnen, eigene-wiedergabe |
| `inhaltsangabe` | basissatz, inhaltsangabe | basissatz, handlung, maengel, schreiben |

Jedes Kapitel beginnt mit der Recap-Seite `das-brauchst-du` für die Voraussetzungen von außen.

## Content structure

Jede Seite: Einstiegsaufgabe vor der Erklärung · Regel mit Beispiel, Gegenbeispiel und typischem Fehler · Übungen von
leicht zu schwer. Pflichtübung ist eine feste Frage. Jedes Kapitel endet mit `open-task` (Prüfpunkte, Musterlösung) und
der Checkliste. Abschnitts-ids: `einstieg`, `regel`, `beispiel`, `uebung`, `rueckblick`.

## Terminology

„du“. „Checkliste der Sachlichkeit“, „Schreibfahrplan“, „Basissatz“, „Inhaltsangabe“, „Wirkung“, „Herkunft“ (eines
Satzes: steht im Material, widerspricht ihm, steht nicht drin, ist eine Wertung). Fachwörter beim ersten Auftreten
erklären und als `definition` ins Glossar. Einfache Sprache.

## Exercise patterns

- Eine Frage (`single-choice`, `multiple-choice`, `matching`) je Seite als Pflichtübung; vier Optionen, plausible
  Ablenker aus demselben Satz oder Text, Position der richtigen Option wechselt.
- Komponenten mit generierten Aufgaben: `Materialpruefer`, `Bildraster`, `Wiedergabe`, `Basissatz`, `Checkliste`,
  `Schreibfahrplan`, `Sortieren`, `Ordnen`, `MarkingExercise`. Daten in `src/data/`.
- Offene Aufgabe: `open-task` der Laufzeit.
- Absurde Sätze nur in generierten Übungen, etwa einer von sieben.

## Figures

Eigene Zeichnungen als SVG (CC0). Gemälde nur gemeinfrei, Reproduktion an der Quelle als gemeinfrei gekennzeichnet,
Nachweis am Bild. Jede Figur hat `alt` und Bildunterschrift; die Figur einer Aufgabe verrät die Lösung nicht.

## Sources

Lernlandkarte; Amtliches Regelwerk des Rats für deutsche Rechtschreibung; für die Briefform frei zugängliche
Darstellungen (DIN 5008 ungeprüft, keine Maße); Tatsachen in Sachtexten nur mit geprüfter Quelle. Literarische Texte
gemeinfrei, alte Schreibung behutsam modernisiert, ohne Wörter zu ändern.

## Adding a chapter or round

Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`, eine Frage in
`src/data/checkfragen.yaml`, Runden in den Datendateien, dann `npx --no -- lernapps check`, dann Commit.

## Rules learned from mistakes

None yet.
