<script setup lang="ts">
import { computed } from 'vue';
import type { SpProgressTone } from '../types';

const props = withDefaults(
  defineProps<{
    value: number;
    size?: number;
    tone?: SpProgressTone;
    label?: string;
  }>(),
  {
    size: 112,
    tone: 'primary'
  }
);

const clamped = computed(() => Math.min(100, Math.max(0, Number(props.value) || 0)));
const text = computed(() => props.label ?? `${Math.round(clamped.value)}%`);
const classes = computed(() => (props.tone !== 'primary' ? `spui-ring--${props.tone}` : ''));
const ringStyle = computed<Record<string, string>>(() => ({
  '--spui-ring-value': String(clamped.value),
  '--spui-ring-size': `${props.size}px`
}));
</script>

<template>
  <div
    class="spui-ring"
    :class="classes"
    :style="ringStyle"
    :data-spui-ring-label="text"
    role="img"
    :aria-label="`Progress: ${text}`"
  />
</template>
