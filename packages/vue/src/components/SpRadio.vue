<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string;
    name?: string;
    value: string;
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    disabled: false
  }
);

const emit = defineEmits<{
  change: [value: string];
}>();

const model = defineModel<string>({ default: '' });

function onChange(): void {
  model.value = props.value;
  emit('change', props.value);
}
</script>

<template>
  <label class="spui-radio">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="model === value"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @change="onChange"
    />
    <span class="spui-radio__dot" />
    <span v-if="label || $slots.default" class="spui-radio__label"><slot>{{ label }}</slot></span>
  </label>
</template>
