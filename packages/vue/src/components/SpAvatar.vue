<script setup lang="ts">
import { computed } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpAvatarSize, SpAvatarTone } from '../types';

const AVATAR_TONES: Record<SpAvatarTone, [string, string]> = {
  blue: ['#ecf2ff', '#1e5eff'],
  grey: ['#e6e9f4', '#5a607f'],
  green: ['#daf9ec', '#06a561'],
  red: ['#fde7ea', '#f0142f'],
  yellow: ['#fff9e1', '#f99600'],
  purple: ['#f0e9ff', '#7b4dff'],
  cyan: ['#e0f8ff', '#0aa5d8']
};

const props = withDefaults(
  defineProps<{
    name?: string;
    tone?: SpAvatarTone;
    size?: SpAvatarSize;
    icon?: string;
  }>(),
  {
    tone: 'blue',
    size: 48
  }
);

const initials = computed(() => {
  const words = (props.name ?? '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
});

const palette = computed(() => AVATAR_TONES[props.tone] ?? AVATAR_TONES.blue);

const avatarStyle = computed<Record<string, string>>(() => ({
  '--spui-avatar-size': `${props.size}px`,
  '--spui-avatar-bg': palette.value[0],
  '--spui-avatar-fg': palette.value[1]
}));

const iconSize = computed(() => Math.round(props.size * 0.52));
</script>

<template>
  <span
    class="spui-avatar"
    :class="[`spui-avatar--${size}`, `spui-avatar--${tone}`]"
    :style="avatarStyle"
    aria-hidden="true"
  >
    <SpIcon v-if="icon" :name="icon" :size="iconSize" />
    <template v-else>{{ initials }}</template>
  </span>
</template>
