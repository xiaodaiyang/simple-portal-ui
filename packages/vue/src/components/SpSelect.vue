<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import SpIcon from './SpIcon.vue';
import type { SpNormalizedOption, SpSelectOption, SpSize } from '../types';
import { nextId } from '../utils/uid';

const props = withDefaults(
  defineProps<{
    options: SpSelectOption[];
    placeholder?: string;
    icon?: string;
    size?: SpSize;
    label?: string;
    disabled?: boolean;
    id?: string;
    ariaLabel?: string;
  }>(),
  {
    size: 'md',
    disabled: false
  }
);

const emit = defineEmits<{
  change: [value: string];
}>();

const model = defineModel<string>({ default: '' });

const baseId = nextId('spui-select');
const toggleId = computed(() => props.id ?? `${baseId}-toggle`);
const menuId = `${baseId}-menu`;

const rootRef = ref<HTMLElement | null>(null);
const toggleRef = ref<HTMLButtonElement | null>(null);
const open = ref(false);
const activeIndex = ref(-1);
const typedQuery = ref('');
let typeTimer: ReturnType<typeof setTimeout> | undefined;

const normalized = computed<SpNormalizedOption[]>(() =>
  props.options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option
  )
);

const selected = computed(() => normalized.value.find((option) => option.value === model.value));
const displayLabel = computed(() => selected.value?.label ?? props.placeholder ?? '');
const toggleLabel = computed(() => {
  if (!props.ariaLabel) return undefined;
  return displayLabel.value ? `${props.ariaLabel}: ${displayLabel.value}` : props.ariaLabel;
});

const sizeClass = computed(() => (props.size === 'lg' || props.size === 'sm' ? `spui-dropdown--${props.size}` : ''));

function openMenu(index?: number): void {
  if (props.disabled) return;
  open.value = true;
  if (index !== undefined) {
    activeIndex.value = index;
  } else {
    const current = normalized.value.findIndex((option) => option.value === model.value);
    activeIndex.value = current >= 0 ? current : 0;
  }
}

function closeMenu(restoreFocus = false): void {
  if (!open.value) return;
  open.value = false;
  activeIndex.value = -1;
  if (restoreFocus) void nextTick(() => toggleRef.value?.focus());
}

function toggleMenu(): void {
  if (open.value) closeMenu();
  else openMenu();
}

function select(option: SpNormalizedOption): void {
  model.value = option.value;
  emit('change', option.value);
  closeMenu(true);
}

function moveActive(step: number): void {
  const total = normalized.value.length;
  if (!total) return;
  const current = activeIndex.value < 0 ? 0 : activeIndex.value;
  activeIndex.value = (current + step + total) % total;
}

function onToggleKeydown(event: KeyboardEvent): void {
  if (props.disabled) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (!open.value) {
      openMenu(event.key === 'ArrowUp' ? normalized.value.length - 1 : 0);
    } else {
      moveActive(event.key === 'ArrowDown' ? 1 : -1);
    }
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (open.value && activeIndex.value >= 0) {
      const option = normalized.value[activeIndex.value];
      if (option) select(option);
    } else {
      toggleMenu();
    }
  } else if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    event.stopPropagation();
    closeMenu();
  } else if (event.key === 'Home' && open.value) {
    event.preventDefault();
    activeIndex.value = 0;
  } else if (event.key === 'End' && open.value) {
    event.preventDefault();
    activeIndex.value = normalized.value.length - 1;
  } else if (event.key === 'Tab') {
    closeMenu();
  } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
    typedQuery.value += event.key.toLowerCase();
    if (typeTimer) clearTimeout(typeTimer);
    typeTimer = setTimeout(() => {
      typedQuery.value = '';
    }, 500);
    const match = normalized.value.findIndex((option) =>
      option.label.toLowerCase().startsWith(typedQuery.value)
    );
    if (match >= 0) {
      if (open.value) activeIndex.value = match;
      else {
        model.value = normalized.value[match]!.value;
        emit('change', normalized.value[match]!.value);
      }
    }
  }
}

function onDocumentClick(event: MouseEvent): void {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    closeMenu();
  }
}

function onDocumentKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && open.value) {
    event.stopPropagation();
    closeMenu(true);
  }
}

watch(open, (isOpen) => {
  if (typeof document === 'undefined') return;
  if (isOpen) {
    document.addEventListener('mousedown', onDocumentClick, true);
    document.addEventListener('keydown', onDocumentKeydown, true);
  } else {
    document.removeEventListener('mousedown', onDocumentClick, true);
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }
});

onMounted(() => {
  if (open.value) {
    document.addEventListener('mousedown', onDocumentClick, true);
    document.addEventListener('keydown', onDocumentKeydown, true);
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('mousedown', onDocumentClick, true);
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }
  if (typeTimer) clearTimeout(typeTimer);
});
</script>

<template>
  <div v-if="label" class="spui-field">
    <label class="spui-field__label" :for="toggleId">{{ label }}</label>
    <div
      ref="rootRef"
      class="spui-dropdown"
      :class="[sizeClass, { 'is-open': open }]"
    >
      <button
        :id="toggleId"
        ref="toggleRef"
        type="button"
        class="spui-dropdown__toggle"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="menuId"
        :aria-activedescendant="open && activeIndex >= 0 ? `${menuId}-${activeIndex}` : undefined"
        :aria-label="toggleLabel"
        :disabled="disabled"
        @click="toggleMenu"
        @keydown="onToggleKeydown"
      >
        <SpIcon v-if="icon" :name="icon" :size="20" />
        <span class="spui-dropdown__value" :class="{ 'is-placeholder': !selected }">{{ displayLabel }}</span>
        <SpIcon name="chevron-down" :size="20" />
      </button>
      <div :id="menuId" class="spui-dropdown__menu" role="listbox" :aria-labelledby="toggleId">
        <button
          v-for="(option, index) in normalized"
          :id="`${menuId}-${index}`"
          :key="option.value"
          type="button"
          class="spui-dropdown__item"
          :class="{ 'is-selected': option.value === model, 'is-active': index === activeIndex && open }"
          role="option"
          :aria-selected="option.value === model ? 'true' : 'false'"
          tabindex="-1"
          @click="select(option)"
          @mousemove="activeIndex = index"
        >
          {{ option.label }}
        </button>
      </div>
    </div>
  </div>
  <div
    v-else
    ref="rootRef"
    class="spui-dropdown"
    :class="[sizeClass, { 'is-open': open }]"
  >
    <button
      :id="toggleId"
      ref="toggleRef"
      type="button"
      class="spui-dropdown__toggle"
      role="combobox"
      aria-haspopup="listbox"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="menuId"
      :aria-activedescendant="open && activeIndex >= 0 ? `${menuId}-${activeIndex}` : undefined"
      :aria-label="toggleLabel"
      :disabled="disabled"
      @click="toggleMenu"
      @keydown="onToggleKeydown"
    >
      <SpIcon v-if="icon" :name="icon" :size="20" />
      <span class="spui-dropdown__value" :class="{ 'is-placeholder': !selected }">{{ displayLabel }}</span>
      <SpIcon name="chevron-down" :size="20" />
    </button>
    <div :id="menuId" class="spui-dropdown__menu" role="listbox" :aria-labelledby="toggleId">
      <button
        v-for="(option, index) in normalized"
        :id="`${menuId}-${index}`"
        :key="option.value"
        type="button"
        class="spui-dropdown__item"
        :class="{ 'is-selected': option.value === model, 'is-active': index === activeIndex && open }"
        role="option"
        :aria-selected="option.value === model ? 'true' : 'false'"
        tabindex="-1"
        @click="select(option)"
        @mousemove="activeIndex = index"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>
