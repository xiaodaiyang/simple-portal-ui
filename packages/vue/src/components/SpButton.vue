<script setup lang="ts">
import { computed } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpButtonVariant, SpSize } from '../types';

const props = withDefaults(
  defineProps<{
    variant?: SpButtonVariant;
    size?: SpSize;
    icon?: string;
    iconOnly?: boolean;
    block?: boolean;
    loading?: boolean;
    disabled?: boolean;
    type?: 'button' | 'submit';
  }>(),
  {
    variant: 'primary',
    size: 'lg',
    iconOnly: false,
    block: false,
    loading: false,
    disabled: false,
    type: 'button'
  }
);

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const iconName = computed(() => (props.loading ? 'loader' : props.icon));
const showIcon = computed(() => Boolean(iconName.value));

const classes = computed(() => [
  `spui-btn--${props.variant}`,
  props.size !== 'lg' ? `spui-btn--${props.size}` : '',
  props.iconOnly ? 'spui-btn--icon-only' : showIcon.value ? 'spui-btn--icon' : '',
  props.block ? 'spui-btn--block' : ''
]);

const iconSize = computed(() => (props.size === 'sm' ? 20 : 24));

function onClick(event: MouseEvent): void {
  if (props.disabled || props.loading) {
    event.preventDefault();
    return;
  }
  emit('click', event);
}
</script>

<template>
  <button
    class="spui-btn"
    :class="classes"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
    @click="onClick"
  >
    <SpIcon v-if="showIcon" :name="iconName as string" :size="iconSize" />
    <slot v-if="!iconOnly" />
  </button>
</template>
