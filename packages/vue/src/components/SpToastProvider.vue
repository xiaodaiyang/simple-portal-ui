<script setup lang="ts">
import { onBeforeUnmount, provide } from 'vue';
import SpToastStack from './SpToastStack.vue';
import { TOAST_INJECTION_KEY, createToastStore } from '../composables/useToast';

const store = createToastStore();
provide(TOAST_INJECTION_KEY, store.api);

onBeforeUnmount(() => {
  store.dispose();
});
</script>

<template>
  <slot />
  <Teleport to="body">
    <SpToastStack :toasts="store.toasts" @dismiss="store.dismiss" />
  </Teleport>
</template>
