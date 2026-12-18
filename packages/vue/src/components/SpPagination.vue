<script setup lang="ts">
import { computed } from 'vue';
import SpIcon from './SpIcon.vue';

type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

const props = defineProps<{
  pageCount: number;
}>();

const emit = defineEmits<{
  change: [page: number];
}>();

const page = defineModel<number>('page', { required: true });

const total = computed(() => Math.max(1, Math.floor(props.pageCount) || 1));
const current = computed(() => Math.min(Math.max(1, Math.floor(page.value) || 1), total.value));

const items = computed<PageItem[]>(() => {
  const count = total.value;
  const active = current.value;
  if (count <= 7) {
    return Array.from({ length: count }, (_, index) => index + 1);
  }
  if (active <= 3) {
    return [1, 2, 3, 4, 'ellipsis-end', count];
  }
  if (active >= count - 2) {
    return [1, 'ellipsis-start', count - 3, count - 2, count - 1, count];
  }
  return [1, 'ellipsis-start', active - 1, active, active + 1, 'ellipsis-end', count];
});

function isEllipsis(item: PageItem): item is 'ellipsis-start' | 'ellipsis-end' {
  return typeof item !== 'number';
}

function go(next: number): void {
  const target = Math.min(Math.max(1, next), total.value);
  if (target === page.value) return;
  page.value = target;
  emit('change', target);
}
</script>

<template>
  <nav class="spui-pagination" aria-label="Pagination">
    <button
      type="button"
      class="spui-page-btn"
      aria-label="Previous page"
      :disabled="current <= 1"
      @click="go(current - 1)"
    >
      <SpIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(item, index) in items" :key="isEllipsis(item) ? `${item}-${index}` : item">
      <span
        v-if="isEllipsis(item)"
        class="spui-page-btn spui-page-btn--ellipsis"
        aria-hidden="true"
      >...</span>
      <button
        v-else
        type="button"
        class="spui-page-btn"
        :class="{ 'is-active': item === current }"
        :aria-current="item === current ? 'page' : undefined"
        :aria-label="`Page ${item}`"
        @click="go(item)"
      >
        {{ item }}
      </button>
    </template>
    <button
      type="button"
      class="spui-page-btn"
      aria-label="Next page"
      :disabled="current >= total"
      @click="go(current + 1)"
    >
      <SpIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>
