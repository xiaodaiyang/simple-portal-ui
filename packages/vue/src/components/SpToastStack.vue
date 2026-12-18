<script setup lang="ts">
import SpIcon from './SpIcon.vue';
import type { SpToastEntry } from '../types';

defineProps<{
  toasts: SpToastEntry[];
}>();

const emit = defineEmits<{
  dismiss: [id: number];
}>();
</script>

<template>
  <div v-if="toasts.length" class="spui-toast-stack" aria-live="polite">
    <div
      v-for="entry in toasts"
      :key="entry.id"
      class="spui-toast spui-toast--light"
      :class="[`spui-toast--${entry.type}`, { 'is-leaving': entry.leaving }]"
      role="status"
    >
      <span class="spui-toast__icon"><SpIcon :name="entry.icon" :size="20" /></span>
      <span class="spui-toast__text">{{ entry.message }}</span>
      <button
        type="button"
        class="spui-toast__close"
        aria-label="Dismiss"
        @click="emit('dismiss', entry.id)"
      >
        <SpIcon name="close" :size="18" />
      </button>
    </div>
  </div>
</template>
