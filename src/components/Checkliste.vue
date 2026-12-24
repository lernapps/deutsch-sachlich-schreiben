<!-- Kopie in lernapps/deutsch-sachlich-schreiben (E20) aus deutsch-schreiben-planen-beschreiben (work, Commit 006c1c7), src/components/Checkliste.vue.
Erweiterung dieser App (E20): Schalter `alle`, siehe Checkliste.ts. -->
<!-- K-02 Wachsende Checkliste. Kopie in lernapps/deutsch-schreiben-planen-beschreiben aus deutsch-satzzeichen (work,
Commit 4377148); zuerst gebaut in lernapps/deutsch-satzzeichen (src/components/Checkliste.vue) nach
docs/konzepte/K-02-checkliste.md im Branch konzepte/deutsch von lernapps/app-templates. Erweiterung dieser App (E10):
Der Text kommt aus Mustertexten mit Mängelkatalog statt aus dem Satzbaukasten; ein Plan kann mit angezeigt werden. -->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { type Antwort, generate, type Urteil } from "./Checkliste.ts";

const props = defineProps<{
  /** Die Fragen der Liste (src/data/checkfragen.yaml). */
  fragen: { id: string; nr: number; text: string; kapitel: number; hinweis: string }[];
  /** Mustertexte mit Mängelkatalog. */
  vorlagen: {
    /** @verbatim */
    id: string;
    auftrag: string;
    plan?: string;
    fragen: string[];
    saetze: string[];
    maengel: {
      frage: string;
      satz: number;
      text: string;
      neu?: boolean;
      offen?: string[];
      hinweis?: string;
      grund?: string;
    }[];
    varianten?: { satz: number; text: string }[];
  }[];
  /** Die Liste gilt bis zu diesem Kapitel; die Fragen des Kapitels sind „neu“. */
  bisKapitel: number;
  /** Die Mustertexte dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string;
  /** Die Texte der App für Kinder (src/data/meldungen.yaml). */
  texte: { id: string; text: string }[];
  /** Die Aufgabennummer, die der Explainer gibt. */
  seed: number;
  /** Ob das Kind bei „nicht erfüllt“ alle betroffenen Sätze zeigen muss; dann auch 0 oder 2 Mängel. */
  alle?: boolean;
  /** Ob der Explainer die Antwort geprüft hat. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();

const t = (key: string, werte: Record<string, string> = {}) =>
  (props.texte.find((x) => x.id === key)?.text ?? key).replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? "");
const task = computed(() => generate(props.seed, props));
const urteile = ref<Record<string, Urteil>>({});

function melde(): void {
  const alle = task.value.fragen.every((f) => {
    const u = urteile.value[f.id];
    return !!u && (u.urteil === "erfuellt" || (props.alle ? !!u.stellen?.length : typeof u.stelle === "number"));
  });
  emit("answer", alle ? { ...urteile.value } : undefined);
}
function waehle(id: string, urteil: "erfuellt" | "nicht-erfuellt"): void {
  urteile.value = {
    ...urteile.value,
    [id]:
      urteil === "erfuellt"
        ? { urteil }
        : { urteil, stelle: urteile.value[id]?.stelle, stellen: urteile.value[id]?.stellen },
  };
  melde();
}
function zeige(id: string, satz: number): void {
  const alt = urteile.value[id]?.stellen ?? [];
  const stellen = alt.includes(satz) ? alt.filter((s) => s !== satz) : [...alt, satz].sort((a, b) => a - b);
  urteile.value = {
    ...urteile.value,
    [id]: props.alle ? { urteil: "nicht-erfuellt", stellen } : { urteil: "nicht-erfuellt", stelle: satz },
  };
  melde();
}
const ist = (id: string, satz: number) =>
  props.alle ? !!urteile.value[id]?.stellen?.includes(satz) : urteile.value[id]?.stelle === satz;
// Nur eine neue Aufgabennummer setzt die Eingaben zurück: Ein neu berechnetes `task` (etwa weil die Runtime Props neu
// übergibt) darf die Wahl des Kindes nicht löschen.
watch(
  () => props.seed,
  () => {
    urteile.value = {};
    emit("answer", undefined);
  },
);
</script>

<template>
  <div class="checkliste">
    <p class="cl-auftrag">{{ t(alle ? "chk.alle.auftrag" : "chk.auftrag") }}</p>
    <p>{{ task.auftrag }}</p>
    <p v-if="task.plan" class="cl-plan">{{ t("chk.plan") }} {{ task.plan }}</p>
    <ol class="cl-saetze" :aria-label="t('chk.saetze')">
      <li v-for="(s, i) in task.saetze" :key="i" class="cl-satz">
        <span class="cl-nr">{{ t("chk.satz", { satz: String(i + 1) }) }}</span> {{ s }}
      </li>
    </ol>
    <fieldset v-for="f in task.fragen" :key="f.id" class="cl-pruefen">
      <legend>
        <span class="cl-nr">{{ f.nr }}.</span> {{ f.text }}
      </legend>
      <div class="cl-urteile" role="group">
        <label class="cl-urteil" :class="{ 'cl-gewaehlt': urteile[f.id]?.urteil === 'erfuellt' }">
          <input
            type="radio"
            :name="`urteil-${f.id}`"
            :checked="urteile[f.id]?.urteil === 'erfuellt'"
            @change="waehle(f.id, 'erfuellt')"
          />
          {{ t(alle ? "chk.alle.erfuellt" : "chk.erfuellt") }}
        </label>
        <label class="cl-urteil" :class="{ 'cl-gewaehlt': urteile[f.id]?.urteil === 'nicht-erfuellt' }">
          <input
            type="radio"
            :name="`urteil-${f.id}`"
            :checked="urteile[f.id]?.urteil === 'nicht-erfuellt'"
            @change="waehle(f.id, 'nicht-erfuellt')"
          />
          {{ t(alle ? "chk.alle.nicht-erfuellt" : "chk.nicht-erfuellt") }}
        </label>
      </div>
      <div v-if="urteile[f.id]?.urteil === 'nicht-erfuellt'" class="cl-stelle">
        <span>{{ t(alle ? "chk.stellen.zeigen" : "chk.stelle.zeigen") }}</span>
        <button
          v-for="(s, i) in task.saetze"
          :key="i"
          type="button"
          class="cl-knopf"
          :class="{ 'cl-gewaehlt': ist(f.id, i + 1) }"
          :aria-pressed="ist(f.id, i + 1)"
          :aria-label="`${t('chk.satz', { satz: String(i + 1) })}: ${s}`"
          @click="zeige(f.id, i + 1)"
        >
          <span v-if="ist(f.id, i + 1)" aria-hidden="true">➜ </span>{{ t("chk.satz", { satz: String(i + 1) }) }}
        </button>
        <p v-if="urteile[f.id]?.stelle || urteile[f.id]?.stellen?.length" class="cl-text">
          {{
            t("chk.stelle.text", { satz: urteile[f.id]?.stellen?.join(", ") ?? String(urteile[f.id]?.stelle ?? "") })
          }}
        </p>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.cl-saetze {
  padding-left: 0;
  list-style: none;
}
.cl-plan {
  padding: 0.3rem 0.6rem;
  border-left: 4px solid var(--page-accent);
}
.cl-auftrag {
  font-weight: 700;
}
.cl-satz {
  margin: 0.3rem 0;
  font-size: 1.1rem;
}
.cl-nr {
  font-weight: 700;
}
.cl-pruefen {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
}
.cl-pruefen legend {
  padding: 0;
}
.cl-urteile,
.cl-stelle {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.cl-urteil,
.cl-knopf {
  min-height: 44px;
  padding: 0 0.8rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.cl-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.cl-urteil:focus-within,
.cl-knopf:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.cl-text {
  margin: 0;
}
</style>
