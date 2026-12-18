<script setup lang="ts">
import { computed } from 'vue';
import type { SpProgressTone } from '../types';

const props = withDefaults(
  defineProps<{
    value: number;
    tone?: SpProgressTone;
    size?: 'md' | 'sm';
  }>(),
  {
    tone: 'primary',
    size: 'md'
  }
);

const clamped = computed(() => Math.min(100, Math.max(0, Number(props.value) || 0)));
const classes = computed(() => [
  props.tone !== 'primary' ? `spui-progress--${props.tone}` : '',
  props.size === 'sm' ? 'spui-progress--sm' : ''
]);
const barStyle = computed<Record<string, string>>(() => ({ '--spui-value': `${clamped.value}%` }));
</script>

<template>
  <div
    class="spui-progress"
    :class="classes"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="clamped"
  >
    <div class="spui-progress__bar" :style="barStyle" />
  </div>
</template>
