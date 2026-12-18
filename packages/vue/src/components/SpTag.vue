<script setup lang="ts">
import { computed } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpTone } from '../types';

const props = withDefaults(
  defineProps<{
    tone?: SpTone;
    size?: 'lg' | 'md' | 'sm';
    closable?: boolean;
  }>(),
  {
    tone: 'neutral',
    size: 'md',
    closable: false
  }
);

const emit = defineEmits<{
  close: [];
}>();

const classes = computed(() => [
  props.tone !== 'neutral' ? `spui-tag--${props.tone}` : '',
  props.size !== 'md' ? `spui-tag--${props.size}` : ''
]);
</script>

<template>
  <span class="spui-tag" :class="classes">
    <slot />
    <button
      v-if="closable"
      type="button"
      class="spui-tag__close"
      aria-label="Remove tag"
      @click.stop="emit('close')"
    >
      <SpIcon name="close" :size="12" />
    </button>
  </span>
</template>
