<script setup lang="ts">
import type { SpSize } from '../types';

withDefaults(
  defineProps<{
    label?: string;
    size?: SpSize;
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    size: 'md',
    disabled: false
  }
);

const emit = defineEmits<{
  change: [checked: boolean];
}>();

const model = defineModel<boolean>({ default: false });

function onChange(event: Event): void {
  const checked = (event.target as HTMLInputElement).checked;
  model.value = checked;
  emit('change', checked);
}
</script>

<template>
  <label class="spui-switch" :class="size !== 'md' ? `spui-switch--${size}` : ''">
    <input
      type="checkbox"
      role="switch"
      :checked="model"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @change="onChange"
    />
    <span class="spui-switch__track" />
    <span v-if="label || $slots.default" class="spui-switch__label"><slot>{{ label }}</slot></span>
  </label>
</template>
