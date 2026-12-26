import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/material.yaml?raw";
import page from "../material/herkunft.yaml?raw";
import {
  check,
  describe,
  generate,
  herkuenfte,
  reason,
  solution,
  wrong,
  type Props,
  type Texte,
} from "./Materialpruefer.ts";

const themen = parse(raw) as Props["themen"];
const blocks = (parse(page) as { blocks: { blocks: { component?: string; props?: { texte: Texte } }[] }[] }).blocks;
const texte = blocks.flatMap((s) => s.blocks ?? []).find((b) => b.component === "Materialpruefer")!.props!.texte;

test("Daten: jedes Thema hat zu jeder Herkunft Sätze, jede genannte Zeile gibt es", () => {
  for (const t of themen) {
    for (const h of herkuenfte) expect(t.saetze.filter((s) => s.herkunft === h).length).toBeGreaterThanOrEqual(3);
    for (const s of t.saetze) {
      if (s.herkunft === "steht" || s.herkunft === "widerspricht") expect(s.zeilen?.length).toBeGreaterThan(0);
      for (const z of s.zeilen ?? []) expect(z).toBeLessThanOrEqual(t.zeilen.length);
    }
  }
});

test.each(["text", "diagramm"] as const)(
  "%s: viele Startwerte, Lösung richtig, falsch falsch, Sätze verschieden",
  (art) => {
    const props: Props = { themen, art, texte };
    const zaehler: Record<string, number> = {};
    for (let seed = 1; seed <= 500; seed++) {
      const task = generate(seed, props);
      expect(new Set(task.saetze.map((s) => s.text)).size).toBe(task.saetze.length);
      expect(new Set(task.saetze.map((s) => s.herkunft)).size).toBeGreaterThanOrEqual(3);
      for (const s of task.saetze) {
        zaehler[s.herkunft] = (zaehler[s.herkunft] ?? 0) + 1;
        expect(s.text).not.toMatch(/\{|\}/);
      }
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toMatch(/Satz 1/);
      expect(describe(task, props).solution).toContain(task.saetze[0]!.text);
      expect(describe(task, props).solution.split("\n")).toHaveLength(4);
    }
    for (const h of herkuenfte) expect(zaehler[h]).toBeGreaterThan(300);
  },
);

test("Diagrammsätze stimmen mit den Zahlen überein", () => {
  const props: Props = { themen, art: "diagramm", texte };
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, props);
    const wert = (k: string) => task.werte[task.kategorien.indexOf(k)]!;
    const gesamt = task.werte.reduce((a, b) => a + b, 0);
    const max = Math.max(...task.werte);
    for (const s of task.saetze) {
      if (s.balken.length === 0) continue;
      const namen = [...s.text.matchAll(/„([^“]+)“/g)].map((m) => m[1]!);
      let wahr: boolean;
      if (s.text.startsWith("Am häufigsten")) wahr = wert(namen[0]!) === max;
      else if (s.text.includes("häufiger genannt")) wahr = wert(namen[0]!) > wert(namen[1]!);
      else if (s.text.startsWith("Weniger als")) wahr = wert(namen[0]!) * 2 < gesamt;
      else if (s.text.startsWith("Mehr als")) wahr = wert(namen[0]!) * 2 > gesamt;
      else wahr = Number(s.text.split(" ")[0]) === wert(namen[0]!);
      expect(wahr, s.text).toBe(s.herkunft === "steht");
    }
  }
});

test("Zeile: jede tragende Zeile zählt, eine andere nicht", () => {
  const props: Props = { themen, art: "text", texte };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    const s = task.saetze.find((s) => s.herkunft === "steht");
    if (s === undefined) continue;
    const falsch = { ...solution(task), [s.id]: { h: "steht", z: (s.zeilen[0]! % 5) + 1 } };
    expect(check(task, falsch)).toBe(false);
    expect(reason(task, falsch, props)).toBeDefined();
  }
});

test("Hälfte-Sätze sind nicht am Wortlaut zu erraten", () => {
  const props: Props = { themen, art: "diagramm", texte };
  const zahl: Record<string, number[]> = { Mehr: [0, 0], Weniger: [0, 0] };
  for (let seed = 1; seed <= 3000; seed++) {
    for (const s of generate(seed, props).saetze) {
      const wort = /^(Mehr|Weniger) als/.exec(s.text)?.[1];
      if (wort !== undefined) zahl[wort]![s.herkunft === "steht" ? 0 : 1]! += 1;
    }
  }
  for (const [wahr, falsch] of Object.values(zahl) as [number, number][]) {
    expect(wahr / (wahr + falsch)).toBeGreaterThan(0.25);
    expect(wahr / (wahr + falsch)).toBeLessThan(0.75);
  }
});
