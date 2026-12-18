<script setup lang="ts">
import { computed, ref } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpAccordionItem } from '../types';
import { nextId } from '../utils/uid';

const props = withDefaults(
  defineProps<{
    items: SpAccordionItem[];
    single?: boolean;
  }>(),
  { single: false }
);

const emit = defineEmits<{
  change: [openIndexes: number[]];
}>();

const model = defineModel<number[] | number>();

const baseId = nextId('spui-accordion');
const internal = ref<number[]>([]);

const openIndexes = computed<number[]>(() => {
  const value = model.value;
  if (value === undefined) return internal.value;
  return Array.isArray(value) ? value : [value];
});

function isOpen(index: number): boolean {
  return openIndexes.value.includes(index);
}

function toggle(index: number): void {
  const current = openIndexes.value;
  let next: number[];
  if (current.includes(index)) {
    next = current.filter((value) => value !== index);
  } else {
    next = props.single ? [index] : [...current, index];
  }
  internal.value = next;
  model.value = props.single ? (next[0] ?? -1) : next;
  emit('change', next);
}
</script>

<template>
  <div class="spui-accordion">
    <div
      v-for="(item, index) in items"
      :key="item.title"
      class="spui-accordion__item"
      :class="{ 'is-open': isOpen(index) }"
    >
      <button
        :id="`${baseId}-trigger-${index}`"
        type="button"
        class="spui-accordion__trigger"
        :aria-expanded="isOpen(index) ? 'true' : 'false'"
        :aria-controls="`${baseId}-panel-${index}`"
        @click="toggle(index)"
      >
        <span>{{ item.title }}</span>
        <SpIcon name="chevron-down" :size="20" />
      </button>
      <div
        :id="`${baseId}-panel-${index}`"
        class="spui-accordion__panel"
        role="region"
        :aria-labelledby="`${baseId}-trigger-${index}`"
      >
        <div>
          <div class="spui-accordion__content">{{ item.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
