import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/wiedergabe.yaml?raw";
import page from "../wiedergeben/kennzeichnen.yaml?raw";
import { check, describe, generate, reason, solution, urteile, wrong, type Props, type Texte } from "./Wiedergabe.ts";

const aussagen = parse(raw) as Props["aussagen"];
const blocks = (parse(page) as { blocks: { blocks: { component?: string; props?: { texte: Texte } }[] }[] }).blocks;
const texte = blocks.flatMap((s) => s.blocks ?? []).find((b) => b.component === "Wiedergabe")!.props!.texte;
const props: Props = { aussagen, texte };

test("Daten: je Aussage drei Fassungen pro Urteil; Zeichen und Weg passen zum Urteil", () => {
  for (const a of aussagen) {
    for (const u of urteile)
      expect(a.fassungen.filter((f) => f.art === u).length, `${a.id} ${u}`).toBeGreaterThanOrEqual(3);
    for (const f of a.fassungen) {
      expect(f.weg === "ohne", f.text).toBe(f.art === "unmarkiert");
      expect(f.text, f.text).not.toContain("„");
      expect(f.text).not.toContain(a.wort);
    }
    expect(new Set(a.fassungen.map((f) => f.text)).size).toBe(a.fassungen.length);
  }
});

test("viele Startwerte: Lösung richtig, falsch falsch, Fassungen verschieden, jedes Urteil kommt vor", () => {
  const zaehler: Record<string, number> = {};
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, props);
    expect(task.fassungen).toHaveLength(4);
    expect(new Set(task.fassungen.map((f) => f.text)).size).toBe(4);
    expect(new Set(task.fassungen.map((f) => f.art)).size).toBeGreaterThanOrEqual(2);
    expect(task.fassungen.some((f) => f.art === "veraendert")).toBe(true);
    for (const f of task.fassungen) zaehler[f.art] = (zaehler[f.art] ?? 0) + 1;
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toMatch(/Fassung \d/);
    expect(describe(task, props).solution.split("\n")).toHaveLength(4);
  }
  for (const u of urteile) expect(zaehler[u], u).toBeGreaterThan(350);
});

test("„Zeichen heißt korrekt“ reicht nie", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    const naiv = Object.fromEntries(task.fassungen.map((f) => [f.id, f.weg === "ohne" ? "unmarkiert" : "korrekt"]));
    expect(check(task, naiv)).toBe(false);
  }
});

test("die Rückmeldung nennt das Falsche, nicht die Lösung", () => {
  const task = generate(1, props);
  for (const f of task.fassungen) {
    for (const u of urteile.filter((u) => u !== f.art)) {
      const text = reason(task, { ...solution(task), [f.id]: u }, props)!;
      expect(text).not.toContain(texte.korrekt);
      expect(text).not.toContain(texte.veraendert);
      expect(text).not.toContain(texte.unmarkiert);
    }
  }
});
