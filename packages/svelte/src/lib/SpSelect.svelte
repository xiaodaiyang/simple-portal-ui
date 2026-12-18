<script lang="ts">
  import { tick } from 'svelte';
  import SpIcon from './SpIcon.svelte';
  import type { SpSelectProps, SelectOption } from '../types';

  interface Option {
    label: string;
    value: string;
  }

  let {
    options = [],
    value = $bindable(''),
    placeholder = 'Select an option',
    icon,
    size = 'md',
    label,
    disabled = false,
    id,
    fullWidth = false,
    class: className = '',
    style,
    'aria-label': ariaLabel,
    onchange
  }: SpSelectProps = $props();

  const uid = $props.id();
  const labelId = $derived(`spui-select-${uid}-label`);
  const listId = $derived(`spui-select-${uid}-list`);

  let open = $state(false);
  let rootEl: HTMLDivElement | undefined = $state();
  let toggleEl: HTMLButtonElement | undefined = $state();
  let menuEl: HTMLDivElement | undefined = $state();

  const normalized: Option[] = $derived(
    options.map((option: SelectOption) => (typeof option === 'string' ? { label: option, value: option } : option))
  );
  const selected = $derived(normalized.find((option) => option.value === value));

  const fieldClass = $derived(
    ['spui-field', size === 'lg' ? 'spui-field--lg' : '', className].filter(Boolean).join(' ')
  );
  const dropdownClass = $derived(
    [
      'spui-dropdown',
      size === 'lg' ? 'spui-dropdown--lg' : size === 'sm' ? 'spui-dropdown--sm' : '',
      fullWidth ? 'spui-w-100' : '',
      open ? 'is-open' : ''
    ]
      .filter(Boolean)
      .join(' ')
  );

  function optionButtons(): HTMLButtonElement[] {
    return Array.from(menuEl?.querySelectorAll<HTMLButtonElement>('.spui-dropdown__item') ?? []);
  }

  async function openMenu(focus: 'selected' | 'first' | 'last' | 'none' = 'selected') {
    if (disabled) return;
    open = true;
    if (focus === 'none') return;
    await tick();
    const buttons = optionButtons();
    if (!buttons.length) return;
    let index = normalized.findIndex((option) => option.value === value);
    if (focus === 'first' || index < 0) index = 0;
    if (focus === 'last') index = buttons.length - 1;
    buttons[Math.min(Math.max(index, 0), buttons.length - 1)]?.focus();
  }

  function close(focusToggle = false) {
    open = false;
    if (focusToggle) toggleEl?.focus();
  }

  function toggle() {
    if (open) close();
    else void openMenu('none');
  }

  function choose(option: Option) {
    open = false;
    toggleEl?.focus();
    if (value === option.value) return;
    value = option.value;
    onchange?.(option.value);
  }

  function handleToggleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) void openMenu(event.key === 'ArrowUp' ? 'last' : 'selected');
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    }
  }

  function handleMenuKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === 'Tab') {
      close(true);
      return;
    }
    const buttons = optionButtons();
    if (!buttons.length) return;
    const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1 + buttons.length) % buttons.length;
    else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = buttons.length - 1;
    else return;
    event.preventDefault();
    buttons[nextIndex]?.focus();
  }

  $effect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (rootEl && !rootEl.contains(event.target)) open = false;
    };
    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => document.removeEventListener('pointerdown', handlePointerDown, true);
  });
</script>

<div class={fieldClass} {style}>
  {#if label}
    <span class="spui-field__label" id={labelId}>{label}</span>
  {/if}
  <div class={dropdownClass} bind:this={rootEl}>
    <button
      bind:this={toggleEl}
      id={id}
      type="button"
      class="spui-dropdown__toggle"
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={listId}
      aria-labelledby={label ? labelId : undefined}
      aria-label={label ? undefined : ariaLabel}
      {disabled}
      onclick={toggle}
      onkeydown={handleToggleKeydown}
    >
      {#if icon}
        <SpIcon name={icon} size={20} />
      {/if}
      <span class="spui-dropdown__value{selected ? '' : ' is-placeholder'}">
        {selected ? selected.label : placeholder}
      </span>
      <SpIcon name="chevron-down" size={20} />
    </button>
    {#if open}
      <div
        bind:this={menuEl}
        class="spui-dropdown__menu is-open"
        id={listId}
        role="listbox"
        tabindex="-1"
        aria-labelledby={label ? labelId : undefined}
        onkeydown={handleMenuKeydown}
      >
        {#each normalized as option (option.value)}
          <button
            type="button"
            class="spui-dropdown__item{option.value === value ? ' is-selected' : ''}"
            role="option"
            aria-selected={option.value === value}
            tabindex="-1"
            data-value={option.value}
            onclick={() => choose(option)}
          >
            {option.label}
          </button>
        {/each}
      </div>
    {/if}
  </div>
</div>

<style>
  .spui-dropdown__toggle:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
</style>
