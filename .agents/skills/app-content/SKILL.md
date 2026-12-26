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

Jede Inhaltsseite (Vorbild: Kapitel „Wandel“ in `lernapps/deutsch-sprache-und-wirkung`):

1. erster Block `text`: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu die Seite da ist;
2. `einstieg`: ein Fund oder Rätsel, an dem das Kind selbst etwas bemerkt (bei `brief-pruefen` und `text-schreiben`
   eine Frage; bei `maengel` und `basissatz` ebenso);
3. `regel`: eine zusammenhängende Erklärung im Fließtext, die genau den Fund erklärt, höchstens ein „Merke“;
   Definitionskarte nur für ein neues Fachwort; keine Boxen „Beispiel“ oder „Typischer Fehler“, die dasselbe noch
   einmal sagen (eine Tabelle oder Abbildung nur, wenn sie Neues zeigt);
4. `uebung`: von leicht zu schwer, mindestens vier;
5. offene Aufgabe: Lage mit Adressat und gedrucktem Material (`material`: `text` oder `figure`), mehr verlangt als
   die Aufgaben davor (auswählen, unterscheiden, urteilen). 3 bis 5 Prüfpunkte nennen den **Inhalt**, der an diesem
   Material drinstehen muss; die Musterlösung erfüllt genau diese Punkte.

Abschnitts-ids meist `einstieg`, `regel`, `uebung`, `schreiben`; die Prüfpunkte verweisen darauf. Recap-Seiten beginnen
mit Anschluss und Wozu. Die Checkliste der Sachlichkeit wächst je Kapitel um eine Frage (`ChecklisteAnzeige`,
`bisKapitel` = 1 bis 5). Die letzte Aufgabe der App prüft eine E-Mail an einen Verein mit allen fünf Fragen.

## Terminology

„du“. „Checkliste der Sachlichkeit“, „Schreibfahrplan“, „Basissatz“, „Inhaltsangabe“, „Wirkung“, „Herkunft“ (eines
Satzes: steht im Material, widerspricht ihm, steht nicht drin, ist eine Wertung). Fachwörter beim ersten Auftreten
erklären und als `definition` ins Glossar. Einfache Sprache.

## Exercise patterns

- Eine Frage (`single-choice`, `multiple-choice`, `matching`) je Seite als Pflichtübung; vier Optionen, plausible
  Ablenker aus demselben Satz oder Text, Position der richtigen Option wechselt.
- `Checkliste` mit `alle: true` (in `brief-pruefen`): 0, 1 oder 2 Mängel, das Kind zeigt alle. Sonst immer 1 oder 2,
  je Frage höchstens einer: Eine Übung mit nur einer Frage braucht `alle`, dazu `varianten` (weitere gute Sätze, sonst
  erkennt man die guten wieder und fast nie ist ein Text fehlerfrei) und je Mangel einen `hinweis`.
- Komponenten mit generierten Aufgaben: `Materialpruefer`, `Bildraster`, `Wiedergabe`, `Basissatz`, `Checkliste`,
  `Schreibfahrplan`, `Sortieren`, `Ordnen`, `MarkingExercise` (Text in `src/texts/`). Daten in `src/data/`, je Kapitel
  eigene Dateien (`checktexte-<kapitel>.yaml`, `sortieren-<kapitel>.yaml`, `ordnen-`, `schreibformen-`); dazu
  `material.yaml`, `bildraster.yaml`, `wiedergabe.yaml`, `werkkarten.yaml` (erfundene Werke). Eigene Komponenten:
  Materialpruefer, Bildraster, Wiedergabe, Basissatz; die übrigen sind unveränderte Kopien (Herkunft im Dateikopf).
- Offene Aufgabe: `open-task` der Laufzeit. Erfundene Geschichten und Entwürfe als „ausgedacht“ kennzeichnen.
- Absurde Sätze nur in generierten Übungen, etwa einer von sieben.

## Figures

Eigene Zeichnungen als SVG (CC0), darunter `park.svg` (Figur, Bank, Hund, Sonne, Baum zum Verorten). Gemälde nur gemeinfrei, Reproduktion an der Quelle als gemeinfrei gekennzeichnet,
Nachweis am Bild. Jede Figur hat `alt` und Bildunterschrift; die Figur einer Aufgabe verrät die Lösung nicht.

## Sources

Bilder: Bruegel „Die Jäger im Schnee“ und Friedrich „Wanderer über dem Nebelmeer“ (Wikimedia Commons, gemeinfrei).
Texte: Hebel „Der kluge Richter“ (1811), Grimm „Der alte Großvater und der Enkel“ (1857, Wikisource). Hebel: Wortlaut nach Wikisource, am Scan der Erstausgabe
(Tübingen: Cotta 1811, S. 58 bis 60, MDZ bsb11940338) nur an „Versicherung geben“ korrigiert; „Taler“ statt „Thlr.“,
Absätze und heutige Schreibung sind nicht aus dem Druck.
Lernlandkarte; Amtliches Regelwerk des Rats für deutsche Rechtschreibung; für die Briefform frei zugängliche
Darstellungen (DIN 5008 ungeprüft, keine Maße); Tatsachen in Sachtexten nur mit geprüfter Quelle. Literarische Texte
gemeinfrei, alte Schreibung behutsam modernisiert, ohne Wörter zu ändern.

## Adding a chapter or round

Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`, eine Frage in
`src/data/checkfragen.yaml`, Runden in den Datendateien, 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment`
sagt (jede Inhaltsseite bekommt mindestens eine Frage; die Recap-Seiten nicht), dann
`npx --no -- lernapps check`, dann Commit.

## Rules learned from mistakes

- Jede Aussage, die ein Prüftext oder eine Musterlösung macht, muss in der Vorlage stehen.
- Ordnen-Aufgaben nur mit einer möglichen Folge: Jeder Satz knüpft erkennbar an den davor an.
- Optionen gleich lang und gleich vollständig; kein Wort der Aufgabe verrät die Zuordnung.
- Wörter in alten Texten vor dem Lesen erklären.
- Prüfpunkte nie nur zur Form („nennt Ebene und Seite“), sondern was bei diesem Material stehen muss.
- Die Vitest-Tests der Komponenten lesen die Seiten: Top-Level-Blöcke ohne `blocks` müssen sie aushalten. Vor lokalen
  Checks `node_modules/.vite` löschen.
- Zeichen in YAML-Flows (Komma in `{ text: … }`) nur in Anführungszeichen.
