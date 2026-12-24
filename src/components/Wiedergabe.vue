<!-- Zuerst gebaut in lernapps/deutsch-sachlich-schreiben (E20, lernapps/apps#1495). -->
<script setup lang="ts">
// Eine Aussage, darunter Fassungen. Je Fassung drei Urteile, gleich viele bei jeder, nichts vorgewählt.
import { computed, ref, useId, watch } from "vue";
import { aussageVon, generate, urteile, vollstaendig, type Answer } from "./Wiedergabe.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  aussagen: {
    /** @verbatim */
    id: string;
    sprecher: string;
    wort: string;
    fassungen: {
      /** @verbatim */
      art: string;
      /** @verbatim */
      weg: string;
      text: string;
      notiz: string;
    }[];
  }[];
  anzahl?: number;
  texte: {
    auftrag: string;
    sagt: string;
    fassung: string;
    korrekt: string;
    unmarkiert: string;
    veraendert: string;
    unbeantwortet: string;
    falschZeichen: string;
    falschSinn: string;
    falschOhne: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const aussage = computed(() => aussageVon(props, task.value.aussage));
const gewaehlt = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    gewaehlt.value = {};
    emit("answer", undefined);
  },
);

function waehle(id: string, urteil: string): void {
  gewaehlt.value = { ...gewaehlt.value, [id]: urteil };
  emit("answer", vollstaendig(task.value, gewaehlt.value) ? { ...gewaehlt.value } : undefined);
}
</script>

<template>
  <div class="wg">
    <p class="wg-auftrag">{{ texte.auftrag }}</p>
    <p class="wg-aussage">
      <strong>{{ fuellen(texte.sagt, { sprecher: aussage?.sprecher ?? "" }) }}</strong> „{{ aussage?.wort }}“
    </p>
    <fieldset v-for="(f, i) in task.fassungen" :key="f.id" class="wg-fassung">
      <legend>{{ fuellen(texte.fassung, { n: i + 1 }) }}: {{ f.text }}</legend>
      <div class="wg-wahl">
        <label v-for="u in urteile" :key="u" class="wg-knopf" :class="{ 'wg-gewaehlt': gewaehlt[f.id] === u }">
          <input type="radio" :name="`${name}-${f.id}`" :checked="gewaehlt[f.id] === u" @change="waehle(f.id, u)" />
          {{ texte[u] }}
        </label>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.wg-auftrag {
  font-weight: 700;
}
.wg-aussage {
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.wg-fassung {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.wg-fassung legend {
  padding: 0;
}
.wg-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.wg-knopf {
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
.wg-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.wg-knopf:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
</style>
