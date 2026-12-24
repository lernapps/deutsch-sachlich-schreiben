// Die Logik von Materialpruefer.vue: Sätze am Material prüfen. Zuerst gebaut in lernapps/deutsch-sachlich-schreiben
// (E20, lernapps/apps#1495). Wer kopiert, nennt diese Herkunft; Themen und Texte sind Daten.
//
// Jeder Satz hat eine Herkunft: steht im Material, widerspricht ihm, steht nicht drin, ist eine Wertung. Bei einem
// Textmaterial nennt das Kind zu „steht im Material“ auch die Zeile. Das Diagramm entsteht aus gezogenen Zahlen; die
// Sätze dazu werden aus diesen Zahlen gebaut, deshalb steht die Lösung vorher fest.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const herkuenfte = ["steht", "widerspricht", "fehlt", "wertung"] as const;
export type Herkunft = (typeof herkuenfte)[number];

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  quelle: string;
  zeilen: string[];
  saetze: { herkunft: string; text: string; zeilen?: number[] | undefined }[];
  absurd: string[];
  umfrageTitel: string;
  umfrageFrage: string;
  kategorien: string[];
}

export interface Texte {
  auftrag: string;
  steht: string;
  widerspricht: string;
  fehlt: string;
  wertung: string;
  herkunft: string;
  stelle: string;
  zeile: string;
  diagramm: string;
  anzahlSpalte: string;
  kategorieSpalte: string;
  befragte: string;
  satz: string;
  unbeantwortet: string;
  falschSteht: string;
  falschWiderspricht: string;
  falschFehlt: string;
  falschWertung: string;
  falschZeile: string;
  falschDiagramm: string;
  haeufigsteS: string;
  haeufigerS: string;
  vonS: string;
  wenigerHaelfteS: string;
  mehrHaelfteS: string;
  grundS: string;
  frueherS: string;
  besteS: string;
  schadeS: string;
  alterS: string;
  lehrerS: string;
  klugS: string;
  freudeS: string;
  wohnenS: string;
  morgenS: string;
  dummS: string;
  tollS: string;
  alleS: string;
  nurS: string;
  ganzeS: string;
}

export interface Props {
  themen: Thema[];
  /** Die Art des Materials: ein Text mit Zeilen oder ein Säulendiagramm. */
  art: "text" | "diagramm";
  /** Zahl der Sätze je Aufgabe. */
  anzahl?: number | undefined;
  texte: Texte;
}

export interface Satz {
  id: string;
  text: string;
  herkunft: Herkunft;
  /** Zeilen, die den Satz tragen (nur Text, nur „steht“ und „widerspricht“). */
  zeilen: number[];
  /** Die Balken, die den Satz tragen (nur Diagramm). */
  balken: string[];
}

export interface Task {
  art: "text" | "diagramm";
  thema: string;
  kategorien: string[];
  werte: number[];
  saetze: Satz[];
}

export type Answer = Record<string, { h: string; z?: number }>;

export const themaVon = (props: Props, id: string) => props.themen.find((t) => t.id === id);

/**
 * Vier verschiedene Werte ab 2, deren Summe gerade ist (damit „die Hälfte“ eine ganze Zahl ist). Meist
 * ist einer größer als die anderen zusammen, sonst wäre „mehr als die Hälfte“ fast immer falsch.
 */
function werteZiehen(n: number, next: () => number): number[] {
  for (;;) {
    const werte = Array.from({ length: n }, () => 2 + Math.floor(next() * 24));
    if (next() < 0.75) {
      const i = Math.floor(next() * n);
      werte[i] = werte.reduce((a, b) => a + b, 0) - (werte[i] as number) + 1 + Math.floor(next() * 12);
    }
    const summe = werte.reduce((a, b) => a + b, 0);
    if (new Set(werte).size === n && summe % 2 === 0) return werte;
  }
}

/** Die Herkunft je Satz: mindestens drei verschiedene, aber nicht immer jede genau einmal. */
function herkunftZiehen(n: number, next: () => number): Herkunft[] {
  const verschieden = Math.min(3, n);
  for (;;) {
    const wahl = Array.from({ length: n }, () => herkuenfte[Math.floor(next() * 4)] as Herkunft);
    // Mindestens zwei Sätze (bei vier) lassen sich nur mit dem Material entscheiden.
    const amMaterial = wahl.filter((h) => h === "steht" || h === "widerspricht").length;
    if (new Set(wahl).size >= verschieden && amMaterial >= Math.floor(n / 2)) return wahl;
  }
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const thema = props.themen[Math.floor(next() * props.themen.length)] as Thema;
  const n = props.anzahl ?? 4;
  const arten = herkunftZiehen(n, next);
  if (props.art === "text") {
    const genommen = new Set<string>();
    const zeilenBelegt = new Set<number>();
    const saetze: Satz[] = arten.map((herkunft, i) => {
      // Ab und zu (etwa jeder siebte Satz) ein absurder Satz, der nicht im Material steht.
      const absurd =
        herkunft === "fehlt" && next() < 0.3 ? mischen(thema.absurd, next).find((t) => !genommen.has(t)) : undefined;
      if (absurd !== undefined) {
        genommen.add(absurd);
        return { id: `s${i + 1}`, text: absurd, herkunft, zeilen: [], balken: [] };
      }
      const vorrat = mischen(
        thema.saetze.filter((s) => s.herkunft === herkunft && !genommen.has(s.text)),
        next,
      );
      // Zwei Sätze zur selben Zeile würden sich gegenseitig verraten.
      const s =
        vorrat.find((s) => !(s.zeilen ?? []).some((z) => zeilenBelegt.has(z))) ??
        (vorrat[0] as Thema["saetze"][number]);
      genommen.add(s.text);
      for (const z of s.zeilen ?? []) zeilenBelegt.add(z);
      return { id: `s${i + 1}`, text: s.text, herkunft, zeilen: [...(s.zeilen ?? [])], balken: [] };
    });
    return { art: "text", thema: thema.id, kategorien: [], werte: [], saetze };
  }

  const kategorien = thema.kategorien;
  const werte = werteZiehen(kategorien.length, next);
  const gesamt = werte.reduce((a, b) => a + b, 0);
  const paare = mischen(
    kategorien.map((k, i) => ({ k, v: werte[i] as number })),
    next,
  );
  const max = [...paare].sort((a, b) => b.v - a.v)[0] as { k: string; v: number };
  const t = props.texte;
  const benutzt = new Set<string>();
  const schablonen = new Set<string>();
  const saetze: Satz[] = arten.map((herkunft, i) => {
    let text = "";
    let balken: string[] = [];
    for (let versuch = 0; versuch < 50; versuch++) {
      const [a, b] = mischen(paare, next) as [{ k: string; v: number }, { k: string; v: number }];
      const wahr = herkunft === "steht";
      const form = Math.floor(next() * 4);
      // Jede Schablone ohne Zahlenbezug höchstens einmal je Aufgabe.
      const meinung = (v: string[]) => {
        const frei = v.filter((x) => !schablonen.has(x));
        const x = frei[Math.floor(next() * frei.length)] as string;
        schablonen.add(x);
        return x;
      };
      if (herkunft === "fehlt") {
        const v = [t.grundS, t.frueherS, t.alterS, t.lehrerS, t.wohnenS, t.morgenS, t.alleS];
        text = fuellen(meinung(v), { a: a.k });
        balken = [];
      } else if (herkunft === "wertung") {
        const v = [t.besteS, t.schadeS, t.klugS, t.freudeS, t.dummS, t.tollS, t.nurS, t.ganzeS];
        text = fuellen(meinung(v), { a: a.k, n: a.v });
        balken = [];
      } else if (form === 0) {
        const x = wahr ? max : (paare.find((p) => p.k !== max.k) as { k: string; v: number });
        text = fuellen(t.haeufigsteS, { a: x.k });
        balken = wahr ? [x.k] : [x.k, max.k];
      } else if (form === 1) {
        const [gross, klein] = a.v > b.v ? [a, b] : [b, a];
        text = fuellen(t.haeufigerS, wahr ? { a: gross.k, b: klein.k } : { a: klein.k, b: gross.k });
        balken = [gross.k, klein.k];
      } else if (form === 2) {
        text = fuellen(t.vonS, { n: wahr ? a.v : b.v, gesamt, a: a.k });
        balken = [a.k];
      } else {
        // Oft die größte Antwort, damit „mehr als die Hälfte“ so oft stimmt wie „weniger“.
        const x = max.v * 2 > gesamt && next() < 0.75 ? max : a;
        if (x.v * 2 === gesamt) continue;
        const weniger = x.v * 2 < gesamt;
        text = fuellen(weniger === wahr ? t.wenigerHaelfteS : t.mehrHaelfteS, { a: x.k });
        balken = [x.k];
      }
      if (!benutzt.has(text)) break;
    }
    benutzt.add(text);
    return { id: `s${i + 1}`, text, herkunft, zeilen: [], balken };
  });
  return { art: "diagramm", thema: thema.id, kategorien: [...kategorien], werte, saetze };
}

const brauchtZeile = (task: Task, h: string) => task.art === "text" && h === "steht";

export const vollstaendig = (task: Task, a: Answer) =>
  task.saetze.every((s) => {
    const x = a[s.id];
    return x !== undefined && (!brauchtZeile(task, x.h) || x.z !== undefined);
  });

const passt = (task: Task, s: Satz, x: Answer[string] | undefined) =>
  x !== undefined && x.h === s.herkunft && (!brauchtZeile(task, s.herkunft) || s.zeilen.includes(x.z ?? -1));

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return task.saetze.every((s) => passt(task, s, answer[s.id]));
}

export function solution(task: Task): Answer {
  return Object.fromEntries(
    task.saetze.map((s) => [
      s.id,
      brauchtZeile(task, s.herkunft) ? { h: s.herkunft, z: s.zeilen[0] as number } : { h: s.herkunft },
    ]),
  );
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  const s = task.saetze[0] as Satz;
  antwort[s.id] = { h: s.herkunft === "fehlt" ? "wertung" : "fehlt" };
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const i = task.saetze.findIndex((s) => !passt(task, s, answer[s.id]));
  const s = task.saetze[i];
  if (s === undefined) return undefined;
  const t = props.texte;
  const werte = {
    n: i + 1,
    zahl: task.saetze.filter((x) => !passt(task, x, answer[x.id])).length,
    ort: s.zeilen.map((z) => fuellen(t.zeile, { z })).join(", "),
    balken: s.balken.map((b) => `„${b}“`).join(" und "),
  };
  if (brauchtZeile(task, s.herkunft) && answer[s.id]?.h === "steht") return fuellen(t.falschZeile, werte);
  if (task.art === "diagramm" && s.balken.length > 0) return fuellen(t.falschDiagramm, werte);
  const vorlage = {
    steht: t.falschSteht,
    widerspricht: t.falschWiderspricht,
    fehlt: t.falschFehlt,
    wertung: t.falschWertung,
  };
  return fuellen(vorlage[s.herkunft], werte);
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte;
  const thema = themaVon(props, task.thema) as Thema;
  const material =
    task.art === "text"
      ? [
          `**${thema.titel}** (${thema.quelle})`,
          "",
          ...thema.zeilen.map((z, i) => `- ${fuellen(t.zeile, { z: i + 1 })}: ${z}`),
        ]
      : [
          `**${thema.umfrageTitel}**: ${thema.umfrageFrage}`,
          "",
          ...task.kategorien.map((k, i) => `- ${k}: ${task.werte[i]}`),
        ];
  return {
    task: [t.auftrag, "", ...material, "", ...task.saetze.map((s, i) => `${i + 1}. ${s.text}`)].join("\n"),
    solution: task.saetze
      .map((s, i) => {
        const stelle =
          s.zeilen.length > 0 && s.herkunft === "steht" ? `, ${fuellen(t.zeile, { z: s.zeilen[0] as number })}` : "";
        return `${i + 1}. ${s.text} → ${t[s.herkunft]}${stelle}`;
      })
      .join("\n"),
  };
}

export const about = {
  task: "Neben einem Material (Text mit Zeilen oder Säulendiagramm) stehen Sätze. Das Kind wählt zu jedem Satz die Herkunft und bei „steht im Material“ die Zeile.",
  answer: "Je Satz eine Herkunft, bei Textmaterial zu „steht im Material“ eine Zeile.",
  correct: "Richtig, wenn jede Herkunft stimmt und jede gewählte Zeile den Satz trägt.",
  mistakes: [
    "Etwas aus dem eigenen Wissen als „steht im Material“ gewählt.",
    "Eine Zahl oder ein Wort verwechselt und „steht“ statt „widerspricht“ gewählt.",
    "Eine Meinung als Tatsache gewählt.",
  ],
};
