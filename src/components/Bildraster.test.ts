import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/bildraster.yaml?raw";
import page from "../bild/verorten.yaml?raw";
import {
  check,
  describe,
  ebenen,
  generate,
  reason,
  satzText,
  seiten,
  solution,
  wrong,
  type Props,
  type Texte,
} from "./Bildraster.ts";

const dinge = parse(raw) as Props["dinge"];
const blocks = (parse(page) as { blocks: { blocks: { component?: string; props?: { texte: Texte } }[] }[] }).blocks;
const texte = blocks.flatMap((s) => s.blocks ?? []).find((b) => b.component === "Bildraster")!.props!.texte;

test.each(["pruefen", "legen"] as const)("%s: viele Startwerte, Lösung richtig, falsch falsch", (art) => {
  const props: Props = { dinge, art, texte };
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, props);
    expect(new Set(task.dinge.map((d) => `${d.e}${d.s}`)).size).toBe(5);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeTruthy();
    expect(describe(task, props).task).not.toMatch(/\{|\}|undefined/);
  }
});

test("Sätze: wahr heißt, das Ding steht in diesem Feld; falsch heißt, nicht", () => {
  const props: Props = { dinge, art: "pruefen", texte };
  const zahl = { wahr: 0, spiegel: 0, ebene: 0 };
  for (let seed = 1; seed <= 1000; seed++) {
    const task = generate(seed, props);
    expect(task.saetze.some((s) => !s.stimmt)).toBe(true);
    expect(task.saetze.some((s) => s.stimmt)).toBe(true);
    for (const s of task.saetze) {
      const d = task.dinge.find((d) => d.id === s.ding)!;
      expect(d.e === s.e && d.s === s.s).toBe(s.stimmt);
      if (s.stimmt) zahl.wahr++;
      else if (d.e === s.e) {
        zahl.spiegel++;
        expect(s.s).toBe(2 - d.s);
      } else zahl.ebene++;
    }
  }
  expect(zahl.spiegel).toBeGreaterThan(300);
  expect(zahl.ebene).toBeGreaterThan(300);
});

test("Der Satz hat die erwartete Form", () => {
  const props: Props = { dinge, art: "pruefen", texte };
  expect(satzText(props, { id: "s1", ding: "baum", e: 0, s: 0, stimmt: true })).toBe(
    "Im Vordergrund links steht ein Baum.",
  );
});

test("Verorten: Ebene falsch und Seite falsch bekommen verschiedene Hinweise", () => {
  const props: Props = { dinge, art: "legen", texte };
  const task = generate(3, props);
  const id = task.gefragt[0]!;
  const d = task.dinge.find((d) => d.id === id)!;
  const seite = { ...solution(task), [id]: { e: ebenen[d.e]!, s: seiten[(d.s + 1) % 3]! } };
  expect(reason(task, seite, props)).not.toBe(reason(task, wrong(task), props));
});
