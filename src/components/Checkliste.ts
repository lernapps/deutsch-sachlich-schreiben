// Kopie in lernapps/deutsch-sachlich-schreiben (E20) aus deutsch-schreiben-planen-beschreiben (work, Commit 006c1c7), src/components/Checkliste.ts.
// Erweiterung dieser App (E20), Schalter `alle`: Eine Aufgabe hat 0, 1 oder 2 Mängel, auch zweimal zur selben Frage,
// und bei „nicht erfüllt“ zeigt das Kind alle betroffenen Sätze. Ohne `alle` ist alles wie zuvor. Dazu: `varianten`
// (weitere gute Fassungen eines Satzes, damit gute Sätze nicht wiedererkannt werden) und `hinweis` je Mangel.
// K-02 Wachsende Checkliste. Kopie in lernapps/deutsch-schreiben-planen-beschreiben aus deutsch-satzzeichen (work,
// Commit 4377148); zuerst gebaut in lernapps/deutsch-satzzeichen (src/components/Checkliste.ts), nach
// docs/konzepte/K-02-checkliste.md im Branch konzepte/deutsch von lernapps/app-templates.
// Erweiterung dieser App (E10): Statt Sätzen aus dem Satzbaukasten liegen Mustertexte mit einem Mängelkatalog als Daten
// vor. Eine Aufgabe baut in einen Mustertext ein oder zwei Mängel ein (je Frage höchstens einen, je Satz höchstens
// einen). Antwortform, Prüfung und Rückmeldung sind unverändert.
import { zufall } from "./Zufall.ts";

export interface Frage {
  id: string;
  nr: number;
  text: string;
  kapitel: number;
  hinweis: string;
}
export interface Mangelstelle {
  frage: string;
  /** Der Satz (ab 1), den der Mangel ersetzt. */
  satz: number;
  text: string;
  /** Der Text wird vor dem Satz eingefügt, statt ihn zu ersetzen. */
  neu?: boolean | undefined;
  /** Fragen, bei denen jedes Urteil über diesen Satz gilt. */
  offen?: string[] | undefined;
  /** Sagt nach einem übersehenen Mangel, worauf zu achten ist. */
  hinweis?: string | undefined;
  /** Sagt in der Lösung, warum der Satz nicht passt. */
  grund?: string | undefined;
}
export interface Vorlage {
  /** @verbatim */
  id: string;
  auftrag: string;
  plan?: string | undefined;
  /** Die Fragen (Kennungen), die für diesen Text geprüft werden. @verbatim */
  fragen: string[];
  saetze: string[];
  maengel: Mangelstelle[];
  /** Weitere gute Fassungen einzelner Sätze (Stelle ab 1). */
  varianten?: { satz: number; text: string }[] | undefined;
}
export interface PropsCheckliste {
  fragen: Frage[];
  vorlagen: Vorlage[];
  bisKapitel: number;
  auswahl?: string | undefined;
  texte: { id: string; text: string }[];
  alle?: boolean | undefined;
}

export interface Mangel {
  frage: string;
  satz: number;
  hinweis?: string | undefined;
  grund?: string | undefined;
}
export interface Aufgabe {
  modus: string;
  auftrag: string;
  plan?: string | undefined;
  saetze: string[];
  fragen: Frage[];
  maengel: Mangel[];
  /** Fragen mit Sätzen, bei denen jedes Urteil gilt. */
  offen: Mangel[];
  alle?: boolean | undefined;
}
export type Urteil = {
  urteil: "erfuellt" | "nicht-erfuellt";
  stelle?: number | undefined;
  stellen?: number[] | undefined;
};
export type Antwort = Record<string, Urteil>;

export function generate(seed: number, d: PropsCheckliste): Aufgabe {
  const next = zufall(seed * 9973 + 5);
  const ganz = (n: number) => Math.floor(next() * n);
  const nur = (d.auswahl ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const vorlagen = nur.length === 0 ? d.vorlagen : d.vorlagen.filter((v) => nur.includes(v.id));
  // Mit `alle` folgen Vorlage und Mängelzahl aus der Nummer: Die Runtime nimmt nur die ersten Nummern, sie sollen
  // gleichmäßig verteilt sein.
  const vorlage = vorlagen[d.alle ? (seed - 1) % vorlagen.length : ganz(vorlagen.length)] as Vorlage;
  const fragen = d.fragen.filter((f) => f.kapitel <= d.bisKapitel && vorlage.fragen.includes(f.id));
  const wieviele = d.alle ? Math.floor((seed - 1) / vorlagen.length) % 3 : 1 + ganz(2);
  let frei = vorlage.maengel.filter((m) => fragen.some((f) => f.id === m.frage));
  const gewaehlt: Mangelstelle[] = [];
  while (gewaehlt.length < wieviele && frei.length > 0) {
    // Erst die Frage wählen, dann die Stelle, damit keine Frage überwiegt.
    const ids = [...new Set(frei.map((m) => m.frage))];
    const id = ids[ganz(ids.length)] as string;
    const passend = frei.filter((m) => m.frage === id);
    // Mit `alle` geht der erste Mangel reihum, damit jeder unter den ersten Nummern vorkommt.
    const reihum = d.alle && gewaehlt.length === 0;
    const runde = Math.floor((seed - 1) / (vorlagen.length * 3));
    const m = (reihum ? frei[(runde * 2 + wieviele - 1) % frei.length] : passend[ganz(passend.length)]) as Mangelstelle;
    gewaehlt.push(m);
    frei = frei.filter((x) => (d.alle || x.frage !== m.frage) && x.satz !== m.satz);
  }
  // Ersetzen und Einfügen nach der Stelle im guten Text; die Nummern folgen dem fertigen Text.
  const gut = vorlage.saetze.map((satz, i) => {
    const andere = (vorlage.varianten ?? []).filter((v) => v.satz === i + 1);
    return andere.length === 0 ? satz : ([satz, ...andere.map((v) => v.text)][ganz(andere.length + 1)] as string);
  });
  const teile = gut.flatMap((satz, i) => {
    const hier = gewaehlt.filter((m) => m.satz === i + 1);
    const ersatz = hier.find((m) => !m.neu);
    return [
      ...hier.filter((m) => m.neu).map((m) => ({ text: m.text, mangel: m })),
      { text: ersatz?.text ?? satz, mangel: ersatz },
    ];
  });
  for (const m of gewaehlt) if (m.satz > vorlage.saetze.length) teile.push({ text: m.text, mangel: m });
  const stelle = (m: Mangelstelle) => teile.findIndex((x) => x.mangel === m) + 1;
  return {
    modus: "pruefen",
    alle: d.alle,
    auftrag: vorlage.auftrag,
    plan: vorlage.plan,
    saetze: teile.map((x) => x.text),
    fragen,
    maengel: gewaehlt
      .map((m) => ({
        frage: m.frage,
        satz: stelle(m),
        ...(m.hinweis ? { hinweis: m.hinweis } : {}),
        ...(m.grund ? { grund: m.grund } : {}),
      }))
      .sort((a, b) => a.satz - b.satz),
    offen: gewaehlt.flatMap((m) =>
      (m.offen ?? []).filter((f) => fragen.some((x) => x.id === f)).map((frage) => ({ frage, satz: stelle(m) })),
    ),
  };
}

const strittig = (task: Aufgabe, frage: string, u: Urteil) =>
  u.urteil === "nicht-erfuellt" && task.offen.some((m) => m.frage === frage && m.satz === u.stelle);
const stellenVon = (task: Aufgabe, frage: string) => task.maengel.filter((m) => m.frage === frage).map((m) => m.satz);

/** Die gezeigten Sätze eines Urteils. */
const gezeigt = (u: Urteil) => u.stellen ?? (typeof u.stelle === "number" ? [u.stelle] : []);
/** Mit `alle`: genau die Sätze mit Mangel; sonst: einer davon. */
const trifft = (task: Aufgabe, u: Urteil, stellen: number[]) => {
  const hat = gezeigt(u);
  return task.alle
    ? hat.length === stellen.length && stellen.every((s) => hat.includes(s))
    : stellen.includes(u.stelle ?? -1);
};

const gueltig = (task: Aufgabe, answer: unknown): answer is Antwort =>
  typeof answer === "object" &&
  answer !== null &&
  task.fragen.every((f) => {
    const u = (answer as Antwort)[f.id];
    return (
      !!u &&
      (u.urteil === "erfuellt" ||
        (u.urteil === "nicht-erfuellt" && (task.alle ? gezeigt(u).length > 0 : typeof u.stelle === "number")))
    );
  });

export function check(task: Aufgabe, answer: Antwort | undefined): boolean {
  if (!gueltig(task, answer)) return false;
  return task.fragen.every((f) => {
    const stellen = stellenVon(task, f.id);
    const u = answer[f.id] as Urteil;
    if (strittig(task, f.id, u)) return true;
    if (stellen.length === 0) return u.urteil === "erfuellt";
    return u.urteil === "nicht-erfuellt" && trifft(task, u, stellen);
  });
}

export const solution = (task: Aufgabe): Antwort =>
  Object.fromEntries(
    task.fragen.map((f) => {
      const s = stellenVon(task, f.id);
      if (s.length === 0) return [f.id, { urteil: "erfuellt" }];
      return [f.id, task.alle ? { urteil: "nicht-erfuellt", stellen: s } : { urteil: "nicht-erfuellt", stelle: s[0] }];
    }),
  ) as Antwort;

/** Typische falsche Antwort: ein Mangel wird übersehen („erfüllt“). */
export function wrong(task: Aufgabe): Antwort {
  const a = solution(task);
  const f = task.fragen.find((x) => stellenVon(task, x.id).length > 0);
  if (f) a[f.id] = { urteil: "erfuellt" };
  // Fehlerfreier Text: Die typische falsche Antwort findet trotzdem etwas.
  else if (task.alle && task.fragen[0]) a[task.fragen[0].id] = { urteil: "nicht-erfuellt", stellen: [1] };
  return a;
}

const text = (d: Pick<PropsCheckliste, "texte">, id: string, werte: Record<string, string> = {}) =>
  (d.texte.find((t) => t.id === id)?.text ?? id).replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? `{${k}}`);

export function reason(task: Aufgabe, answer: Antwort | undefined, d: PropsCheckliste): string | undefined {
  if (!gueltig(task, answer)) return undefined;
  for (const f of task.fragen) {
    const stellen = stellenVon(task, f.id);
    const u = answer[f.id] as Urteil;
    const werte = { nr: String(f.nr), hinweis: f.hinweis, satz: String(u.stelle ?? "") };
    if (strittig(task, f.id, u)) continue;
    if (stellen.length === 0 && u.urteil === "nicht-erfuellt")
      return text(d, task.alle ? "chk.alle.zuviel" : "chk.zuviel", werte);
    const tipp = task.maengel.find((m) => m.frage === f.id && !gezeigt(u).includes(m.satz))?.hinweis;
    const mit = (s: string) => (tipp ? `${s} ${tipp}` : s);
    if (stellen.length > 0 && u.urteil === "erfuellt")
      return task.alle ? mit(text(d, "chk.alle.uebersehen", werte)) : text(d, "chk.uebersehen", werte);
    if (stellen.length > 0 && !trifft(task, u, stellen)) {
      if (!task.alle) return text(d, "chk.stelle", werte);
      const falsch = gezeigt(u).find((s) => !stellen.includes(s));
      if (falsch === undefined) return mit(text(d, "chk.fehlt", werte));
      return text(d, "chk.stelle.falsch", { ...werte, satz: String(falsch) });
    }
  }
  return undefined;
}

export const unanswered = (d: PropsCheckliste, _lang?: string) =>
  text(d, d.alle ? "chk.alle.unanswered" : "chk.unanswered");

/** Mit `alle`: Urteil und Gründe in Sätzen. */
function inWorten(task: Aufgabe, saetze: number[]): string {
  if (saetze.length === 0) return "Jeder Satz passt.";
  const kopf = `Satz ${saetze.join(" und ")} ${saetze.length === 1 ? "passt" : "passen"} nicht.`;
  const gruende = task.maengel.filter((m) => saetze.includes(m.satz) && m.grund);
  return [kopf, ...gruende.map((m) => `Satz ${m.satz}: ${m.grund}`)].join(" ");
}

export function describe(task: Aufgabe, d: PropsCheckliste, _lang?: string) {
  const aufgabe = [
    text(d, task.alle ? "chk.alle.auftrag" : "chk.auftrag"),
    task.auftrag,
    ...(task.plan ? [`${text(d, "chk.plan")} ${task.plan}`] : []),
    ...task.saetze.map((s, i) => `Satz ${i + 1}: ${s}`),
    ...task.fragen.map((f) => `Frage ${f.nr}: ${f.text}`),
  ].join("\n");
  const loesung = task.alle
    ? inWorten(
        task,
        task.maengel.map((m) => m.satz),
      )
    : task.fragen
        .map((f) => {
          const s = stellenVon(task, f.id)[0];
          return s === undefined
            ? `Frage ${f.nr}: erfüllt`
            : `Frage ${f.nr}: nicht erfüllt, Satz ${stellenVon(task, f.id).join(" und ")}`;
        })
        .join("; ");
  return { task: aufgabe, solution: loesung };
}

export const show = (answer: Antwort, task: Aufgabe, _d?: PropsCheckliste, _lang?: string): string =>
  task.alle
    ? inWorten(
        task,
        task.fragen.flatMap((f) => (answer[f.id]?.urteil === "nicht-erfuellt" ? gezeigt(answer[f.id] as Urteil) : [])),
      )
    : task.fragen
        .map((f) => {
          const u = answer[f.id];
          return `Frage ${f.nr}: ${u?.urteil === "nicht-erfuellt" ? `nicht erfüllt, Satz ${gezeigt(u).join(" und ") || "?"}` : "erfüllt"}`;
        })
        .join("; ");

export const about = {
  task: "Das Kind liest einen kurzen Text aus mehreren Sätzen und prüft ihn Frage für Frage mit der Schreib-Checkliste. Zu jeder Frage urteilt es „erfüllt“ oder „nicht erfüllt“. Bei „nicht erfüllt“ zeigt es den Satz, in dem es den Mangel findet (bei manchen Übungen alle solchen Sätze). Danach drückt es „Prüfen“.",
  answer: "Je Frage ein Urteil und bei „nicht erfüllt“ die Nummer des Satzes (bei manchen Übungen alle Nummern).",
  correct:
    "Bei jeder Frage stimmt das Urteil. Bei „nicht erfüllt“ zeigt das Kind einen Satz, in dem der Mangel zu dieser Frage wirklich steht (bei manchen Übungen genau alle solchen Sätze).",
  mistakes: [
    "Einen Mangel übersehen und die Frage mit „erfüllt“ beantwortet.",
    "Aus Vorsicht „nicht erfüllt“ gewählt, obwohl die Frage erfüllt ist.",
    "Richtig „nicht erfüllt“ gewählt, aber den falschen Satz gezeigt.",
  ],
};

export const template = (d: PropsCheckliste, _lang?: string) => text(d, "chk.template", { text: "{Text}" });
export const params = (task: Aufgabe, _d?: PropsCheckliste, _lang?: string) => ({
  Text: task.saetze.map((s, i) => `Satz ${i + 1}: ${s}`).join(" "),
});

/** Die Antworten zu den typischen Fehlern von `about`, in dieser Reihenfolge (undefined: kein Beispiel). */
export function mistakes(task: Aufgabe, _d?: PropsCheckliste): (Antwort | undefined)[] {
  const uebersehen = wrong(task);
  const g = task.fragen.find((x) => stellenVon(task, x.id).length === 0);
  let zuviel: Antwort | undefined;
  if (g)
    zuviel = {
      ...solution(task),
      [g.id]: { urteil: "nicht-erfuellt", ...(task.alle ? { stellen: [1] } : { stelle: 1 }) },
    };
  const f = task.fragen.find((x) => stellenVon(task, x.id).length > 0);
  let stelle: Antwort | undefined;
  if (f) {
    const richtig = stellenVon(task, f.id);
    const andere = task.saetze.map((_, i) => i + 1).find((s) => !richtig.includes(s));
    if (andere)
      stelle = {
        ...solution(task),
        [f.id]: { urteil: "nicht-erfuellt", ...(task.alle ? { stellen: [andere] } : { stelle: andere }) },
      };
  }
  return [uebersehen, zuviel, stelle];
}
