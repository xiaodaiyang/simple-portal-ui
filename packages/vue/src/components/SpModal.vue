<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import SpIcon from './SpIcon.vue';
import { nextId } from '../utils/uid';
import { lockBodyScroll, unlockBodyScroll } from '../utils/scrollLock';

const props = defineProps<{
  title?: string;
  size?: number | string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const open = defineModel<boolean>('open', { default: false });

const titleId = nextId('spui-modal-title');
const dialogRef = ref<HTMLElement | null>(null);
let lastFocused: HTMLElement | null = null;

const dialogStyle = computed(() => {
  if (props.size === undefined) return undefined;
  return { maxWidth: typeof props.size === 'number' ? `${props.size}px` : props.size };
});

function close(): void {
  if (!open.value) return;
  open.value = false;
  emit('close');
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    event.stopPropagation();
    close();
    return;
  }
  if (event.key !== 'Tab' || !dialogRef.value) return;
  const focusables = Array.from(dialogRef.value.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
  if (focusables.length === 0) {
    event.preventDefault();
    dialogRef.value.focus();
    return;
  }
  const first = focusables[0]!;
  const last = focusables[focusables.length - 1]!;
  const active = document.activeElement;
  if (event.shiftKey && (active === first || active === dialogRef.value)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

function attach(): void {
  if (typeof document === 'undefined') return;
  document.addEventListener('keydown', onKeydown);
}

function detach(): void {
  if (typeof document === 'undefined') return;
  document.removeEventListener('keydown', onKeydown);
}

let active = false;

watch(
  open,
  (isOpen) => {
    if (typeof document === 'undefined') return;
    if (isOpen && !active) {
      active = true;
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      lockBodyScroll();
      attach();
      void nextTick(() => {
        const target = dialogRef.value?.querySelector<HTMLElement>('[data-autofocus]') ?? dialogRef.value;
        target?.focus();
      });
    } else if (!isOpen && active) {
      active = false;
      unlockBodyScroll();
      detach();
      lastFocused?.focus?.();
      lastFocused = null;
    }
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  if (active) {
    active = false;
    unlockBodyScroll();
    detach();
  }
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="spui-modal is-open" aria-hidden="false">
      <div class="spui-modal__overlay" @click="close" />
      <div
        ref="dialogRef"
        class="spui-modal__dialog"
        :style="dialogStyle"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? titleId : undefined"
        :aria-label="title ? undefined : 'Dialog'"
        tabindex="-1"
      >
        <div class="spui-modal__header">
          <div v-if="title || $slots.header" class="spui-modal__heading">
            <slot name="header">
              <h2 :id="titleId" class="spui-modal__title">{{ title }}</h2>
            </slot>
          </div>
          <button type="button" class="spui-modal__close" aria-label="Close" @click="close">
            <SpIcon name="close" :size="22" />
          </button>
        </div>
        <div class="spui-modal__body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="spui-modal__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
