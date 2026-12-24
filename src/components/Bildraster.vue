<!-- Zuerst gebaut in lernapps/deutsch-sachlich-schreiben (E20, lernapps/apps#1495). -->
<script setup lang="ts">
// Eine gezeichnete Szene mit 3 × 3 Feldern, darunter Sätze (stimmt / stimmt nicht) oder Dinge zum Verorten. Links und
// rechts zählen vom Betrachter aus. Erst nach einer richtigen Antwort werden die Felder beschriftet.
import { computed, ref, useId, watch } from "vue";
import { check, ebenen, generate, lageText, satzText, seiten, vollstaendig, type Answer } from "./Bildraster.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  dinge: {
    /** @verbatim */
    id: string;
    der: string;
    ein: string;
    tut: string;
  }[];
  art: "pruefen" | "legen";
  texte: {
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
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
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
function urteil(id: string, wert: string): void {
  gelegt.value = { ...gelegt.value, [id]: wert };
  melde();
}
function ort(id: string, teil: "e" | "s", wert: string): void {
  const alt = gelegt.value[id];
  gelegt.value = { ...gelegt.value, [id]: { ...(typeof alt === "object" ? alt : {}), [teil]: wert } };
  melde();
}
const gewaehlt = (id: string, teil: "e" | "s") => {
  const x = gelegt.value[id];
  return typeof x === "object" ? x[teil] : undefined;
};
const beschriftet = computed(() => props.checked && check(task.value, gelegt.value));

// Die Spalten stehen bei x, die Reihen bei y (Vordergrund unten); weiter hinten ist alles kleiner.
const x = [60, 180, 300];
const y = [292, 200, 122];
const groesse = [1, 0.75, 0.55];
const derVon = (id: string) => props.dinge.find((g) => g.id === id)?.der ?? id;
const worte = computed(() => task.value.dinge.map((d) => lageText(props, d)));
</script>

<template>
  <div class="br">
    <p class="br-auftrag">{{ art === "pruefen" ? texte.auftragPruefen : texte.auftragLegen }}</p>
    <svg class="br-bild" viewBox="0 0 360 300" role="img" :aria-label="`${texte.bildName} ${worte.join(' ')}`">
      <path class="br-horizont" d="M0 62 H360" />
      <path class="br-raster" d="M120 62 V300 M240 62 V300 M0 130 H360 M0 208 H360" />
      <g
        v-for="d in task.dinge"
        :key="d.id"
        class="br-ding"
        :transform="`translate(${x[d.s]} ${y[d.e]}) scale(${groesse[d.e]})`"
      >
        <template v-if="d.id === 'baum'">
          <path d="M0 0 V-30" />
          <circle cx="0" cy="-47" r="19" />
        </template>
        <template v-else-if="d.id === 'haus'">
          <path d="M-24 0 V-30 H24 V0 Z M-30 -28 L0 -54 L30 -28 M-7 0 V-17 H7 V0" />
        </template>
        <template v-else-if="d.id === 'hund'">
          <path d="M-20 0 H8 V-22 L-4 -18 C-18 -14 -20 -8 -20 0 M-20 -4 C-30 -6 -30 -16 -26 -20" />
          <path d="M8 -22 V-36 H20 L32 -30 V-24 H18 L16 0 H8 M10 -36 L6 -26" />
        </template>
        <template v-else-if="d.id === 'ball'">
          <circle cx="0" cy="-16" r="16" />
          <path d="M-16 -16 C-6 -6 6 -6 16 -16 M-11 -28 C-3 -18 3 -18 11 -28" />
        </template>
        <template v-else-if="d.id === 'bank'">
          <path d="M-32 -18 H32 M-32 -34 H32 M-26 -18 V0 M26 -18 V0 M-26 -34 V-18 M26 -34 V-18" />
        </template>
        <template v-else-if="d.id === 'zelt'">
          <path d="M-32 0 L0 -46 L32 0 Z M-9 0 L0 -26 L9 0 M0 -46 V-54 L12 -51 L0 -48" />
        </template>
        <template v-else>
          <circle cx="0" cy="-15" r="15" />
          <circle cx="0" cy="-39" r="10" />
          <path d="M-9 -49 H9 M-6 -49 V-59 H6 V-49 M-10 -28 L-22 -36 M10 -28 L22 -36" />
        </template>
      </g>
      <template v-if="beschriftet">
        <g class="br-schild">
          <text v-for="(s, i) in seiten" :key="s" :x="x[i]" y="20" text-anchor="middle">{{ texte[s] }}</text>
          <text v-for="(e, i) in ebenen" :key="e" x="6" :y="[222, 144, 78][i]">{{ texte[e] }}</text>
        </g>
      </template>
    </svg>
    <details class="br-worte">
      <summary>{{ texte.inWorten }}</summary>
      <ul>
        <li v-for="w in worte" :key="w">{{ w }}</li>
      </ul>
    </details>

    <template v-if="art === 'pruefen'">
      <fieldset v-for="(s, i) in task.saetze" :key="s.id" class="br-satz">
        <legend>{{ fuellen(texte.nummer, { n: i + 1 }) }}: {{ satzText(props, s) }}</legend>
        <div class="br-wahl">
          <label class="br-knopf" :class="{ 'br-gewaehlt': gelegt[s.id] === 'ja' }">
            <input
              type="radio"
              :name="`${name}-${s.id}`"
              :checked="gelegt[s.id] === 'ja'"
              @change="urteil(s.id, 'ja')"
            />
            {{ texte.stimmt }}
          </label>
          <label class="br-knopf" :class="{ 'br-gewaehlt': gelegt[s.id] === 'nein' }">
            <input
              type="radio"
              :name="`${name}-${s.id}`"
              :checked="gelegt[s.id] === 'nein'"
              @change="urteil(s.id, 'nein')"
            />
            {{ texte.falsch }}
          </label>
        </div>
      </fieldset>
    </template>
    <template v-else>
      <fieldset v-for="id in task.gefragt" :key="id" class="br-satz">
        <legend>{{ fuellen(texte.wo, { der: derVon(id) }) }}</legend>
        <div class="br-wahl" role="radiogroup" :aria-label="texte.ebene">
          <label v-for="e in ebenen" :key="e" class="br-knopf" :class="{ 'br-gewaehlt': gewaehlt(id, 'e') === e }">
            <input
              type="radio"
              :name="`${name}-${id}-e`"
              :checked="gewaehlt(id, 'e') === e"
              @change="ort(id, 'e', e)"
            />
            {{ texte[e] }}
          </label>
        </div>
        <div class="br-wahl" role="radiogroup" :aria-label="texte.seite">
          <label v-for="s in seiten" :key="s" class="br-knopf" :class="{ 'br-gewaehlt': gewaehlt(id, 's') === s }">
            <input
              type="radio"
              :name="`${name}-${id}-s`"
              :checked="gewaehlt(id, 's') === s"
              @change="ort(id, 's', s)"
            />
            {{ texte[s] }}
          </label>
        </div>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.br-auftrag {
  font-weight: 700;
}
.br-bild {
  display: block;
  width: 100%;
  max-width: 30rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.br-horizont {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.br-raster {
  fill: none;
  stroke: var(--page-muted);
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
.br-ding {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.br-schild text {
  fill: var(--page-accent);
  font-size: 13px;
  font-weight: 700;
}
.br-worte {
  margin: 0.4rem 0;
}
.br-satz {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.br-satz legend {
  padding: 0;
}
.br-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.br-knopf {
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
.br-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.br-knopf:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
</style>
