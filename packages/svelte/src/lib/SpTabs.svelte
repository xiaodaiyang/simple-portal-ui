<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpTabsProps } from '../types';

  let {
    items = [],
    value = $bindable(''),
    pills = false,
    'aria-label': ariaLabel = 'Tabs',
    class: className = '',
    style,
    onchange
  }: SpTabsProps = $props();

  const uid = $props.id();
  let listEl: HTMLDivElement | undefined = $state();

  const activeValue = $derived(value === '' ? (items[0]?.value ?? '') : value);

  const classes = $derived(
    ['spui-tabs', pills ? 'spui-tabs--pills' : '', className].filter(Boolean).join(' ')
  );

  function select(next: string) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || !items.length) return;
    let nextIndex = index;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    const next = items[nextIndex];
    if (!next) return;
    event.preventDefault();
    select(next.value);
    const buttons = listEl?.querySelectorAll<HTMLButtonElement>('.spui-tab');
    buttons?.[nextIndex]?.focus();
  }
</script>

<div
  bind:this={listEl}
  class={classes}
  {style}
  role="tablist"
  aria-label={ariaLabel}
>
  {#each items as item, index (item.value)}
    <button
      type="button"
      class="spui-tab{item.value === activeValue ? ' is-active' : ''}"
      role="tab"
      id={`spui-tab-${uid}-${index}`}
      aria-selected={item.value === activeValue}
      tabindex={item.value === activeValue ? 0 : -1}
      onclick={() => select(item.value)}
      onkeydown={(event) => handleKeydown(event, index)}
    >
      {#if item.icon}
        <SpIcon name={item.icon} size={20} />
      {/if}
      <span>{item.label}</span>
    </button>
  {/each}
</div>
