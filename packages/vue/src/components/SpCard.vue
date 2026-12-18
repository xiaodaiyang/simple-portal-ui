<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
    flat?: boolean;
    bordered?: boolean;
    borderedShadow?: boolean;
    pad?: 'sm' | 'md' | 'lg';
  }>(),
  {
    flat: false,
    bordered: false,
    borderedShadow: false,
    pad: 'md'
  }
);

const classes = computed(() => [
  props.flat ? 'spui-card--flat' : '',
  props.bordered ? 'spui-card--bordered' : '',
  props.borderedShadow ? 'spui-card--bordered-shadow' : '',
  props.pad !== 'md' ? `spui-card--pad-${props.pad}` : ''
]);

const hasHeader = computed(() => Boolean(props.title || props.subtitle));
</script>

<template>
  <section class="spui-card" :class="classes">
    <div v-if="hasHeader || $slots.header || $slots.actions" class="spui-card__header">
      <slot name="header">
        <div>
          <h3 v-if="title" class="spui-card__title">{{ title }}</h3>
          <div v-if="subtitle" class="spui-card__subtitle">{{ subtitle }}</div>
        </div>
      </slot>
      <slot name="actions" />
    </div>
    <slot />
  </section>
</template>
