<script setup lang="ts">
import { computed, ref } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpTone } from '../types';

const props = withDefaults(
  defineProps<{
    tone?: SpTone;
    light?: boolean;
    dismissible?: boolean;
  }>(),
  {
    tone: 'primary',
    light: false,
    dismissible: false
  }
);

const emit = defineEmits<{
  dismiss: [];
}>();

const visible = ref(true);

const ICONS: Record<SpTone, string> = {
  primary: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'info'
};

const classes = computed(() => [`spui-alert--${props.tone}`, props.light ? 'spui-alert--light' : '']);
const iconName = computed(() => ICONS[props.tone] ?? 'info');

function dismiss(): void {
  visible.value = false;
  emit('dismiss');
}
</script>

<template>
  <div v-if="visible" class="spui-alert" :class="classes" role="status">
    <SpIcon :name="iconName" :size="20" />
    <span class="spui-alert__text"><slot /></span>
    <button
      v-if="dismissible"
      type="button"
      class="spui-alert__close"
      aria-label="Dismiss"
      @click="dismiss"
    >
      <SpIcon name="close" :size="18" />
    </button>
  </div>
</template>
