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
