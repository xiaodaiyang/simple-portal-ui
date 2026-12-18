<script setup lang="ts">
import { computed } from 'vue';
import type { SpTone } from '../types';

const props = withDefaults(
  defineProps<{
    tone?: SpTone;
    solid?: boolean;
    dot?: boolean;
    size?: 'md' | 'sm';
  }>(),
  {
    tone: 'primary',
    solid: false,
    dot: false,
    size: 'sm'
  }
);

const classes = computed(() => [
  props.tone !== 'primary' ? `spui-badge--${props.tone}` : '',
  props.solid ? 'spui-badge--solid' : '',
  props.dot ? 'spui-badge--dot' : '',
  props.size === 'md' ? 'spui-badge--md' : ''
]);
</script>

<template>
  <span class="spui-badge" :class="classes"><slot /></span>
</template>
