<!-- Zuerst gebaut in lernapps/deutsch-sachlich-schreiben (E20, lernapps/apps#1495). -->
<script setup lang="ts">
// Material links, Sätze darunter. Je Satz vier Herkünfte, gleich viele bei jedem Satz, nichts vorgewählt; bei
// „steht im Material“ (nur Text) zusätzlich die Zeile.
import { computed, ref, useId, watch } from "vue";
import { generate, herkuenfte, themaVon, vollstaendig, type Answer } from "./Materialpruefer.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  themen: {
    /** @verbatim */
    id: string;
    titel: string;
    quelle: string;
    zeilen: string[];
    saetze: {
      /** @verbatim */
      herkunft: string;
      text: string;
      zeilen?: number[];
    }[];
    absurd: string[];
    umfrageTitel: string;
    umfrageFrage: string;
    kategorien: string[];
  }[];
  art: "text" | "diagramm";
  anzahl?: number;
  texte: {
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
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const thema = computed(() => themaVon(props, task.value.thema));
const gelegt = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    emit("answer", undefined);
  },
);

function melde(): void {
  emit("answer", vollstaendig(task.value, gelegt.value) ? { ...gelegt.value } : undefined);
}
function waehle(id: string, h: string): void {
  gelegt.value = { ...gelegt.value, [id]: { h } };
  melde();
}
function zeile(id: string, wert: string): void {
  const z = Number(wert);
  gelegt.value = { ...gelegt.value, [id]: z > 0 ? { h: "steht", z } : { h: "steht" } };
  melde();
}

const hoch = computed(() => Math.max(1, ...task.value.werte));
const gesamt = computed(() => task.value.werte.reduce((a, b) => a + b, 0));
</script>

<template>
  <div class="mp">
    <p class="mp-auftrag">{{ texte.auftrag }}</p>
    <div v-if="task.art === 'text'" class="mp-material">
      <p>
        <strong>{{ thema?.titel }}</strong> <span class="mp-quelle">{{ thema?.quelle }}</span>
      </p>
      <ol class="mp-zeilen">
        <li v-for="(z, i) in thema?.zeilen" :key="i">
          <span class="mp-nr">{{ fuellen(texte.zeile, { z: i + 1 }) }}</span> {{ z }}
        </li>
      </ol>
    </div>
    <figure v-else class="mp-material">
      <figcaption>
        <strong>{{ thema?.umfrageTitel }}</strong
        >: {{ thema?.umfrageFrage }}
        <span class="mp-quelle">{{ fuellen(texte.befragte, { gesamt }) }}</span>
      </figcaption>
      <table class="mp-balken">
        <thead>
          <tr>
            <th scope="col">{{ texte.kategorieSpalte }}</th>
            <th scope="col">{{ texte.anzahlSpalte }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(k, i) in task.kategorien" :key="k">
            <th scope="row">{{ k }}</th>
            <td>
              <span class="mp-saeule" :style="{ width: `${((task.werte[i] ?? 0) / hoch) * 70}%` }" aria-hidden="true" />
              {{ task.werte[i] }}
            </td>
          </tr>
        </tbody>
      </table>
    </figure>

    <fieldset v-for="(s, i) in task.saetze" :key="s.id" class="mp-satz">
      <legend>{{ fuellen(texte.satz, { n: i + 1 }) }}: {{ s.text }}</legend>
      <div class="mp-wahl">
        <label v-for="h in herkuenfte" :key="h" class="mp-knopf" :class="{ 'mp-gewaehlt': gelegt[s.id]?.h === h }">
          <input type="radio" :name="`${name}-${s.id}`" :checked="gelegt[s.id]?.h === h" @change="waehle(s.id, h)" />
          {{ texte[h] }}
        </label>
      </div>
      <label v-if="task.art === 'text' && gelegt[s.id]?.h === 'steht'" class="mp-stelle">
        {{ texte.stelle }}
        <select :value="gelegt[s.id]?.z ?? 0" @change="zeile(s.id, ($event.target as HTMLSelectElement).value)">
          <option :value="0">–</option>
          <option v-for="(_, j) in thema?.zeilen" :key="j" :value="j + 1">
            {{ fuellen(texte.zeile, { z: j + 1 }) }}
          </option>
        </select>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.mp-auftrag {
  font-weight: 700;
}
.mp-material {
  margin: 0 0 1rem;
  padding: 0 0.75rem 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.mp-quelle {
  color: var(--page-muted);
  font-size: 0.875rem;
}
.mp-zeilen {
  list-style: none;
  padding: 0;
}
.mp-zeilen li {
  padding-left: 3.25rem;
  text-indent: -3.25rem;
}
.mp-nr {
  display: inline-block;
  width: 3rem;
  text-indent: 0;
  color: var(--page-muted);
}
.mp-balken {
  width: 100%;
  border-collapse: collapse;
}
.mp-balken th,
.mp-balken td {
  text-align: left;
  padding: 0.25rem 0.5rem 0.25rem 0;
}
.mp-balken td {
  width: 65%;
}
.mp-saeule {
  display: inline-block;
  height: 1rem;
  margin-right: 0.4rem;
  vertical-align: middle;
  background: var(--page-accent);
}
.mp-satz {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.mp-satz legend {
  padding: 0;
}
.mp-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.mp-knopf {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  cursor: pointer;
}
.mp-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.mp-knopf:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.mp-stelle {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.mp-stelle select {
  min-height: 2.75rem;
}
</style>
