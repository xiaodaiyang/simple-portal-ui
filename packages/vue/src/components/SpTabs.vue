<script setup lang="ts">
import { nextTick, ref } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpTabItem } from '../types';

const props = withDefaults(
  defineProps<{
    items: SpTabItem[];
    pills?: boolean;
  }>(),
  { pills: false }
);

const emit = defineEmits<{
  change: [value: string];
}>();

const model = defineModel<string>({ default: '' });

const tabRefs = ref<HTMLButtonElement[]>([]);

function setTabRef(el: unknown, index: number): void {
  if (el) tabRefs.value[index] = el as HTMLButtonElement;
}

function select(value: string): void {
  if (model.value === value) return;
  model.value = value;
  emit('change', value);
}

function onKeydown(event: KeyboardEvent, index: number): void {
  const total = props.items.length;
  if (!total) return;
  let next = -1;
  if (event.key === 'ArrowRight') next = (index + 1) % total;
  else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = total - 1;
  if (next < 0) return;
  event.preventDefault();
  const item = props.items[next];
  if (!item) return;
  select(item.value);
  void nextTick(() => tabRefs.value[next]?.focus());
}
</script>

<template>
  <div class="spui-tabs" :class="{ 'spui-tabs--pills': pills }" role="tablist">
    <button
      v-for="(item, index) in items"
      :key="item.value"
      :ref="(el) => setTabRef(el, index)"
      type="button"
      role="tab"
      class="spui-tab"
      :class="{ 'is-active': item.value === model }"
      :aria-selected="item.value === model ? 'true' : 'false'"
      :tabindex="item.value === model ? 0 : -1"
      @click="select(item.value)"
      @keydown="onKeydown($event, index)"
    >
      <SpIcon v-if="item.icon" :name="item.icon" :size="20" />
      <span>{{ item.label }}</span>
    </button>
  </div>
</template>
