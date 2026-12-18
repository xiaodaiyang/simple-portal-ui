<script setup lang="ts">
import { computed } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpSize } from '../types';
import { nextId } from '../utils/uid';

type InputValue = string | number;

const props = withDefaults(
  defineProps<{
    label?: string;
    size?: SpSize;
    type?: string;
    placeholder?: string;
    hint?: string;
    error?: string | boolean;
    success?: boolean;
    icon?: string;
    disabled?: boolean;
    readonly?: boolean;
    name?: string;
    id?: string;
    ariaLabel?: string;
  }>(),
  {
    size: 'md',
    type: 'text',
    error: false,
    success: false,
    disabled: false,
    readonly: false
  }
);

const emit = defineEmits<{
  input: [value: InputValue];
  change: [value: InputValue];
}>();

const model = defineModel<InputValue>({ default: '' });
const fallbackId = nextId('spui-input');
const inputId = computed(() => props.id ?? fallbackId);
const hasError = computed(() => Boolean(props.error));
const errorText = computed(() => (typeof props.error === 'string' ? props.error : ''));
const describedBy = computed(() => {
  if (hasError.value && errorText.value) return `${inputId.value}-error`;
  if (props.hint) return `${inputId.value}-hint`;
  return undefined;
});

const sizeClass = computed(() => (props.size === 'lg' || props.size === 'sm' ? `spui-input--${props.size}` : ''));
const isNumeric = computed(() => props.type === 'number' || props.type === 'range');

function toValue(raw: string): InputValue {
  if (!isNumeric.value) return raw;
  return raw === '' ? '' : Number(raw);
}

function onInput(event: Event): void {
  const value = toValue((event.target as HTMLInputElement).value);
  model.value = value;
  emit('input', value);
}

function onChange(event: Event): void {
  emit('change', toValue((event.target as HTMLInputElement).value));
}
</script>

<template>
  <div
    class="spui-field"
    :class="{
      'spui-field--error': hasError,
      'spui-field--lg': size === 'lg'
    }"
  >
    <label v-if="label" class="spui-field__label" :for="inputId">{{ label }}</label>
    <div class="spui-input-wrap">
      <span v-if="icon" class="spui-input-icon"><SpIcon :name="icon" :size="20" /></span>
      <input
        :id="inputId"
        class="spui-input"
        :class="[sizeClass, { 'spui-input--error': hasError, 'spui-input--success': success && !hasError }]"
        :type="type"
        :value="model"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :name="name"
        :aria-label="ariaLabel"
        :aria-invalid="hasError ? 'true' : undefined"
        :aria-describedby="describedBy"
        @input="onInput"
        @change="onChange"
      />
    </div>
    <span v-if="hasError && errorText" :id="`${inputId}-error`" class="spui-field__error">{{ errorText }}</span>
    <span v-else-if="hint" :id="`${inputId}-hint`" class="spui-field__hint">{{ hint }}</span>
  </div>
</template>
