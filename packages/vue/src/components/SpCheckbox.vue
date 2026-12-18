<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import SpIcon from './SpIcon.vue';

const props = withDefaults(
  defineProps<{
    label?: string;
    disabled?: boolean;
    indeterminate?: boolean;
    ariaLabel?: string;
  }>(),
  {
    disabled: false,
    indeterminate: false
  }
);

const emit = defineEmits<{
  change: [checked: boolean];
}>();

const model = defineModel<boolean>({ default: false });
const inputRef = ref<HTMLInputElement | null>(null);

watchEffect(() => {
  if (inputRef.value) {
    inputRef.value.indeterminate = Boolean(props.indeterminate) && !model.value;
  }
});

function onChange(event: Event): void {
  const checked = (event.target as HTMLInputElement).checked;
  model.value = checked;
  emit('change', checked);
}
</script>

<template>
  <label class="spui-check" :class="{ 'is-disabled': disabled }">
    <input
      ref="inputRef"
      type="checkbox"
      :checked="model"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @change="onChange"
    />
    <span class="spui-check__box"><SpIcon name="check" :size="14" /></span>
    <span v-if="label || $slots.default" class="spui-check__label"><slot>{{ label }}</slot></span>
  </label>
</template>
