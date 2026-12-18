<script setup lang="ts">
import { computed, ref } from 'vue';
import SpIcon from './SpIcon.vue';

const props = withDefaults(
  defineProps<{
    value?: number;
    max?: number;
    readonly?: boolean;
  }>(),
  {
    max: 5,
    readonly: false
  }
);

const emit = defineEmits<{
  change: [value: number];
}>();

const model = defineModel<number>();
const internal = ref<number>(props.value ?? 0);
const hover = ref<number | null>(null);

const current = computed(() => model.value ?? props.value ?? internal.value);
const display = computed(() => hover.value ?? current.value);
const stars = computed(() => Array.from({ length: Math.max(1, Math.floor(props.max)) }, (_, index) => index + 1));

function isFull(position: number): boolean {
  return position <= Math.floor(display.value);
}

function isHalf(position: number): boolean {
  return position === Math.ceil(display.value) && display.value % 1 >= 0.5;
}

function select(value: number): void {
  if (props.readonly) return;
  internal.value = value;
  model.value = value;
  emit('change', value);
}
</script>

<template>
  <span
    class="spui-rating"
    role="group"
    :aria-label="`Rating: ${current} out of ${max}`"
    @mouseleave="hover = null"
  >
    <button
      v-for="star in stars"
      :key="star"
      type="button"
      class="spui-rating__star"
      :class="{ 'is-full': isFull(star), 'is-half': isHalf(star) }"
      :disabled="readonly"
      :aria-label="`${star} star${star === 1 ? '' : 's'}`"
      :aria-pressed="star === current ? 'true' : 'false'"
      @mouseenter="readonly ? undefined : (hover = star)"
      @focus="readonly ? undefined : (hover = star)"
      @blur="hover = null"
      @click="select(star)"
    >
      <SpIcon name="star" :size="20" />
    </button>
  </span>
</template>
