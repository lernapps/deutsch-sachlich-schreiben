// Die Logik von Bildraster.vue: in einem Bild mit 3 × 3 Feldern verorten. Zuerst gebaut in
// lernapps/deutsch-sachlich-schreiben (E20, lernapps/apps#1495). Wer kopiert, nennt diese Herkunft; die Dinge und die
// Texte sind Daten.
//
// Fünf Dinge stehen in fünf verschiedenen Feldern. Ebene 0 ist der Vordergrund (unten), Seite 0 ist links vom
// Betrachter aus. Art „pruefen“: vier Sätze, die stimmen oder nicht (ein falscher Satz vertauscht die Seite oder nennt
// eine andere Ebene). Art „legen“: zu drei Dingen Ebene und Seite wählen.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const ebenen = ["vorn", "mitte", "hinten"] as const;
export const seiten = ["links", "zentral", "rechts"] as const;
export type Ebene = (typeof ebenen)[number];
export type Seite = (typeof seiten)[number];

export interface Gegenstand {
  /** @verbatim */
  id: string;
  der: string;
  ein: string;
  tut: string;
}

export interface Texte {
  auftragPruefen: string;
  auftragLegen: string;
  satz: string;
  nummer: string;
  stimmt: string;
  falsch: string;
  vorn: string;
  mitte: string;
  hinten: string;
  links: string;
  zentral: string;
  rechts: string;
  ebene: string;
  seite: string;
  wo: string;
  bildName: string;
  inWorten: string;
  lage: string;
  unbeantwortet: string;
  falschSatz: string;
  falschSpiegel: string;
  falschEbene: string;
  falschSeite: string;
}

export interface Props {
  dinge: Gegenstand[];
  art: "pruefen" | "legen";
  texte: Texte;
}

export interface Ort {
  e: number;
  s: number;
}
export interface Ding extends Ort {
  id: string;
}
export interface Satz extends Ort {
  id: string;
  ding: string;
  stimmt: boolean;
}
export interface Task {
  art: "pruefen" | "legen";
  dinge: Ding[];
  saetze: Satz[];
  gefragt: string[];
}
export type Answer = Record<string, string | { e?: string; s?: string }>;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const felder = mischen(
    Array.from({ length: 9 }, (_, i) => ({ e: Math.floor(i / 3), s: i % 3 })),
    next,
  );
  const wahl = mischen(props.dinge, next).slice(0, 5);
  const dinge = wahl.map((g, i) => ({ id: g.id, ...(felder[i] as Ort) }));
  if (props.art === "legen") {
    return {
      art: "legen",
      dinge,
      saetze: [],
      gefragt: mischen(dinge, next)
        .slice(0, 3)
        .map((d) => d.id),
    };
  }
  const n = 1 + Math.floor(next() * 3);
  const falsche = new Set(mischen([0, 1, 2, 3], next).slice(0, n));
  const saetze = mischen(dinge, next)
    .slice(0, 4)
    .map((d, i) => {
      let { e, s } = d;
      const stimmt = !falsche.has(i);
      if (!stimmt) {
        // Meist der Spiegelfehler, sonst die Ebene. Die Mitte lässt sich nicht spiegeln.
        if (s !== 1 && next() < 0.6) s = 2 - s;
        else e = (e + 1 + Math.floor(next() * 2)) % 3;
      }
      return { id: `s${i + 1}`, ding: d.id, e, s, stimmt };
    });
  return { art: "pruefen", dinge, saetze, gefragt: [] };
}

const dingVon = (task: Task, id: string) => task.dinge.find((d) => d.id === id) as Ding;
const gegenstand = (props: Pick<Props, "dinge">, id: string) => props.dinge.find((g) => g.id === id) as Gegenstand;

/** Der Satz „Im Vordergrund links steht ein Baum.“ */
export function satzText(props: Props, satz: Satz): string {
  const g = gegenstand(props, satz.ding);
  return fuellen(props.texte.satz, {
    ebene: props.texte[ebenen[satz.e] as Ebene],
    seite: props.texte[seiten[satz.s] as Seite],
    tut: g.tut,
    ein: g.ein,
  });
}

/** Die Zeichnung in Worten: Spalte und Reihe, damit das Übersetzen in Ebene und Seite beim Kind bleibt. */
export function lageText(props: Props, d: Ding): string {
  return fuellen(props.texte.lage, { der: gegenstand(props, d.id).der, spalte: d.s + 1, reihe: 3 - d.e });
}

const paarVon = (x: Answer[string] | undefined) => (typeof x === "object" && x !== null ? x : {});

export const vollstaendig = (task: Task, a: Answer) =>
  task.art === "pruefen"
    ? task.saetze.every((s) => a[s.id] === "ja" || a[s.id] === "nein")
    : task.gefragt.every((id) => paarVon(a[id]).e !== undefined && paarVon(a[id]).s !== undefined);

const satzPasst = (s: Satz, x: Answer[string] | undefined) => x === (s.stimmt ? "ja" : "nein");
const lagePasst = (d: Ding, x: Answer[string] | undefined) =>
  paarVon(x).e === ebenen[d.e] && paarVon(x).s === seiten[d.s];

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return task.art === "pruefen"
    ? task.saetze.every((s) => satzPasst(s, answer[s.id]))
    : task.gefragt.every((id) => lagePasst(dingVon(task, id), answer[id]));
}

export function solution(task: Task): Answer {
  if (task.art === "pruefen") return Object.fromEntries(task.saetze.map((s) => [s.id, s.stimmt ? "ja" : "nein"]));
  return Object.fromEntries(
    task.gefragt.map((id) => {
      const d = dingVon(task, id);
      return [id, { e: ebenen[d.e] as string, s: seiten[d.s] as string }];
    }),
  );
}

/** Typisch falsch: beim ersten Satz das Gegenteil; beim Verorten die erste Ebene verwechselt. */
export function wrong(task: Task): Answer {
  const a = solution(task);
  if (task.art === "pruefen") {
    const s = task.saetze[0] as Satz;
    a[s.id] = s.stimmt ? "nein" : "ja";
  } else {
    const id = task.gefragt[0] as string;
    const d = dingVon(task, id);
    a[id] = { e: ebenen[(d.e + 1) % 3] as string, s: seiten[d.s] as string };
  }
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const t = props.texte;
  if (task.art === "pruefen") {
    const falsch = task.saetze.filter((s) => !satzPasst(s, answer[s.id]));
    const s = falsch[0];
    if (s === undefined) return undefined;
    const d = dingVon(task, s.ding);
    const spiegel = !s.stimmt && s.e === d.e;
    return fuellen(spiegel ? t.falschSpiegel : t.falschSatz, {
      zahl: falsch.length,
      n: task.saetze.indexOf(s) + 1,
    });
  }
  const id = task.gefragt.find((x) => !lagePasst(dingVon(task, x), answer[x]));
  if (id === undefined) return undefined;
  const d = dingVon(task, id);
  const vorlage = paarVon(answer[id]).e !== ebenen[d.e] ? t.falschEbene : t.falschSeite;
  return fuellen(vorlage, { der: gegenstand(props, id).der });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte;
  const bild = task.dinge.map((d) => `- ${lageText(props, d)}`);
  if (task.art === "pruefen") {
    return {
      task: [t.auftragPruefen, "", ...bild, "", ...task.saetze.map((s, i) => `${i + 1}. ${satzText(props, s)}`)].join(
        "\n",
      ),
      solution: task.saetze.map((s, i) => `${i + 1}. ${s.stimmt ? t.stimmt : t.falsch}`).join("\n"),
    };
  }
  return {
    task: [t.auftragLegen, "", ...bild, "", ...task.gefragt.map((id) => `- ${gegenstand(props, id).der}`)].join("\n"),
    solution: task.gefragt
      .map((id) => {
        const d = dingVon(task, id);
        const g = gegenstand(props, id);
        return `- ${satzText(props, { id, ding: g.id, e: d.e, s: d.s, stimmt: true })}`;
      })
      .join("\n"),
  };
}

export const about = {
  task: "Eine Zeichnung zeigt fünf Dinge in drei mal drei Feldern. Das Kind entscheidet bei Sätzen wie „Im Vordergrund links steht ein Baum.“, ob sie stimmen, oder wählt zu einem Ding Ebene und Seite.",
  answer: "Je Satz „stimmt“ oder „stimmt nicht“, oder je Ding eine Ebene und eine Seite.",
  correct: "Richtig, wenn jeder Satz richtig beurteilt ist oder jedes Ding im richtigen Feld liegt.",
  mistakes: ["Links und rechts vertauscht (aus dem Bild heraus gedacht) oder Vorder- und Hintergrund verwechselt."],
};
