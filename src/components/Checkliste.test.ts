import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rawFragen from "../data/checkfragen.yaml?raw";
import rawTexte from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type PropsCheckliste } from "./Checkliste.ts";

const dateien = import.meta.glob("../data/checktexte*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const fragen = parse(rawFragen) as PropsCheckliste["fragen"];
const texte = parse(rawTexte) as PropsCheckliste["texte"];

test("die Liste hat fünf Fragen, eine je Kapitel", () => {
  expect(fragen.map((f) => f.kapitel)).toEqual([1, 2, 3, 4, 5]);
});

test("Mustertexte: jeder Mangel trifft eine geprüfte Frage; Lösung richtig, falsch falsch", () => {
  for (const raw of Object.values(dateien)) {
    for (const v of parse(raw) as PropsCheckliste["vorlagen"]) {
      for (const m of v.maengel) {
        expect(v.fragen, v.id).toContain(m.frage);
        expect(m.satz, v.id).toBeLessThanOrEqual(v.saetze.length + 1);
      }
      const d: PropsCheckliste = { fragen, vorlagen: [v], bisKapitel: 5, texte };
      for (let seed = 1; seed <= 100; seed++) {
        const task = generate(seed, d);
        expect(task.maengel.length, v.id).toBeGreaterThan(0);
        expect(check(task, solution(task))).toBe(true);
        expect(check(task, wrong(task))).toBe(false);
        expect(reason(task, wrong(task), d)).toBeDefined();
        expect(describe(task, d).solution.length).toBeGreaterThan(0);
      }
    }
  }
});

test("mit `alle`: 0, 1 und 2 Mängel; nur genau die betroffenen Sätze zählen", () => {
  const vorlagen = parse(dateien["../data/checktexte-brief.yaml"] as string) as PropsCheckliste["vorlagen"];
  const d: PropsCheckliste = { fragen, vorlagen, bisKapitel: 1, texte, alle: true };
  const zahlen = new Set<number>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, d);
    zahlen.add(task.maengel.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), d)).toBeDefined();
    if (task.maengel.length === 2) {
      const eins = { ton: { urteil: "nicht-erfuellt" as const, stellen: [task.maengel[0]!.satz] } };
      expect(check(task, eins)).toBe(false);
      expect(reason(task, eins, d)).toContain("weiterer Satz");
    }
  }
  expect([...zahlen].sort((a, b) => a - b)).toEqual([0, 1, 2]);
});
