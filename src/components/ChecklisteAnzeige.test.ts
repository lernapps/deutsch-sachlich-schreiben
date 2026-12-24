// Kopie aus deutsch-schreiben-planen-beschreiben (work, Commit 006c1c7), angepasst: Checkliste der Sachlichkeit.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import checkfragen from "../data/checkfragen.yaml?raw";
import meldungen from "../data/meldungen.yaml?raw";

const fragen = parse(checkfragen) as { id: string; nr: number; text: string; kapitel: number; hinweis: string }[];
const texte = parse(meldungen) as { id: string; text: string }[];

test("die Liste wächst um eine Frage je Kapitel", () => {
  expect(fragen.map((f) => f.nr)).toEqual(fragen.map((_, i) => i + 1));
  expect(fragen.map((f) => f.kapitel)).toEqual(fragen.map((_, i) => i + 1));
});

test("jede Frage hat Text und Hinweis, und die Texte der Anzeige stehen in den Meldungen", () => {
  for (const f of fragen) {
    expect(f.text.endsWith("?")).toBe(true);
    expect(f.hinweis.length).toBeGreaterThan(10);
  }
  for (const id of ["chk.liste", "chk.neu", "chk.hinweis"]) expect(texte.some((t) => t.id === id)).toBe(true);
});
