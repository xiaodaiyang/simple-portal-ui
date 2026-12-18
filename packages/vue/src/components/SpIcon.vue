<script setup lang="ts">
import { computed } from 'vue';
import { icons } from '@simple-portal-ui/core/icons';

const props = withDefaults(
  defineProps<{
    name: string;
    size?: number;
  }>(),
  { size: 24 }
);

const SOLID_ICONS = new Set([
  'google',
  'facebook',
  'apple',
  'paypal',
  'github',
  'twitter',
  'linkedin',
  'instagram',
  'youtube'
]);

const body = computed(() => icons[props.name] ?? icons.dot);
const isSolid = computed(() => SOLID_ICONS.has(props.name));
</script>

<template>
  <svg
    class="spui-icon"
    :class="{ 'spui-icon--solid': isSolid }"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    v-html="body"
  />
</template>
