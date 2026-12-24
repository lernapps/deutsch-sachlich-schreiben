// Die Logik von Wiedergabe.vue: Fassungen einer Aussage beurteilen. Zuerst gebaut in lernapps/deutsch-sachlich-schreiben
// (E20, lernapps/apps#1495). Wer kopiert, nennt diese Herkunft; Aussagen und Texte sind Daten.
//
// Eine Aufgabe zeigt, was jemand gesagt hat, und vier Fassungen davon. Jede Fassung hat genau ein Urteil: korrekt
// wiedergegeben (mit Zeichen für fremde Rede, gleicher Sinn), nicht als fremd erkennbar (kein Zeichen, gleicher Sinn)
// oder Sinn verändert (mit Zeichen, anderer Sinn). Jede Aufgabe hat mindestens eine veränderte Fassung, damit „ein
// Zeichen heißt korrekt“ nie reicht.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const urteile = ["korrekt", "unmarkiert", "veraendert"] as const;
export type Urteil = (typeof urteile)[number];

export interface Aussage {
  /** @verbatim */
  id: string;
  sprecher: string;
  wort: string;
  fassungen: { art: string; weg: string; text: string; notiz: string }[];
}

export interface Texte {
  auftrag: string;
  sagt: string;
  fassung: string;
  korrekt: string;
  unmarkiert: string;
  veraendert: string;
  unbeantwortet: string;
  falschZeichen: string;
  falschSinn: string;
  falschOhne: string;
}

export interface Props {
  aussagen: Aussage[];
  /** Zahl der Fassungen je Aufgabe. */
  anzahl?: number | undefined;
  texte: Texte;
}

export interface Fassung {
  id: string;
  art: Urteil;
  weg: string;
  text: string;
  notiz: string;
}

export interface Task {
  aussage: string;
  fassungen: Fassung[];
}

export type Answer = Record<string, string>;

export const aussageVon = (props: Props, id: string) => props.aussagen.find((a) => a.id === id);

/** Die Urteile der Aufgabe: mindestens eins „verändert“, mindestens zwei verschiedene. */
function urteileZiehen(n: number, next: () => number): Urteil[] {
  for (;;) {
    const wahl = Array.from({ length: n }, () => urteile[Math.floor(next() * urteile.length)] as Urteil);
    if (wahl.includes("veraendert") && new Set(wahl).size >= 2) return wahl;
  }
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed * 7919 + 11);
  const aussage = props.aussagen[Math.floor(next() * props.aussagen.length)] as Aussage;
  const wege = new Set<string>();
  const texte = new Set<string>();
  const fassungen = urteileZiehen(props.anzahl ?? 4, next).map((art, i) => {
    const vorrat = mischen(
      aussage.fassungen.filter((f) => f.art === art && !texte.has(f.text)),
      next,
    );
    // Möglichst verschiedene Wege (Einleitung, „laut“, Konjunktiv), damit kein Weg das Urteil verrät.
    const f = vorrat.find((x) => x.weg === "ohne" || !wege.has(x.weg)) ?? (vorrat[0] as Aussage["fassungen"][number]);
    wege.add(f.weg);
    texte.add(f.text);
    return { id: `f${i + 1}`, art, weg: f.weg, text: f.text, notiz: f.notiz };
  });
  return { aussage: aussage.id, fassungen };
}

export const vollstaendig = (task: Task, a: Answer) => task.fassungen.every((f) => a[f.id] !== undefined);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return task.fassungen.every((f) => answer[f.id] === f.art);
}

export function solution(task: Task): Answer {
  return Object.fromEntries(task.fassungen.map((f) => [f.id, f.art]));
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  const f = task.fassungen.find((x) => x.art === "veraendert") as Fassung;
  antwort[f.id] = "korrekt";
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const falsch = task.fassungen.filter((f) => answer[f.id] !== f.art);
  const f = falsch[0];
  if (f === undefined) return undefined;
  const werte = { n: task.fassungen.indexOf(f) + 1, zahl: falsch.length };
  const t = props.texte;
  if (f.art === "unmarkiert") return fuellen(t.falschOhne, werte);
  if (f.art === "veraendert" || answer[f.id] === "veraendert") return fuellen(t.falschSinn, werte);
  return fuellen(t.falschZeichen, werte);
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte;
  const a = aussageVon(props, task.aussage) as Aussage;
  return {
    task: [
      t.auftrag,
      "",
      `${fuellen(t.sagt, { sprecher: a.sprecher })} „${a.wort}“`,
      "",
      ...task.fassungen.map((f, i) => `${i + 1}. ${f.text}`),
    ].join("\n"),
    solution: task.fassungen.map((f, i) => `${i + 1}. ${f.text} → ${t[f.art]} (${f.notiz})`).join("\n"),
  };
}

export const about = {
  task: "Oben steht, was eine Person gesagt hat, darunter vier Fassungen davon. Das Kind wählt zu jeder Fassung: korrekt wiedergegeben, nicht als fremd erkennbar oder Sinn verändert. Dann drückt es „Prüfen“.",
  answer: "Je Fassung ein Urteil.",
  correct: "Richtig, wenn jedes Urteil stimmt: Korrekt ist eine Fassung mit Zeichen für fremde Rede und gleichem Sinn.",
  mistakes: [
    "Ein Zeichen für fremde Rede gesehen und den veränderten Sinn übersehen.",
    "Eine Fassung ohne Zeichen als korrekt gewertet, weil der Inhalt stimmt.",
    "Andere Wörter für einen veränderten Sinn gehalten.",
  ],
};
