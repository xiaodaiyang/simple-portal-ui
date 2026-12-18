<script setup lang="ts">
import { computed } from 'vue';
import type { SpSegmentedItem, SpSize } from '../types';

const props = withDefaults(
  defineProps<{
    items: Array<SpSegmentedItem | string>;
    size?: SpSize;
  }>(),
  { size: 'md' }
);

const emit = defineEmits<{
  change: [value: string];
}>();

const model = defineModel<string>({ default: '' });

const normalized = computed<SpSegmentedItem[]>(() =>
  props.items.map((item) => (typeof item === 'string' ? { label: item, value: item } : item))
);

const sizeClass = computed(() => (props.size !== 'md' ? `spui-segmented--${props.size}` : ''));

function select(value: string): void {
  if (model.value === value) return;
  model.value = value;
  emit('change', value);
}
</script>

<template>
  <div class="spui-segmented" :class="sizeClass" role="tablist">
    <button
      v-for="item in normalized"
      :key="item.value"
      type="button"
      role="tab"
      class="spui-segmented__item"
      :class="{ 'is-active': item.value === model }"
      :aria-selected="item.value === model ? 'true' : 'false'"
      :tabindex="item.value === model ? 0 : -1"
      @click="select(item.value)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
