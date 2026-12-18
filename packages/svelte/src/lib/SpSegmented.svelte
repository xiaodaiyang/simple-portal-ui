<script lang="ts">
  import type { SpSegmentedProps, SegmentedItem } from '../types';

  interface Item {
    label: string;
    value: string;
  }

  let {
    items = [],
    value = $bindable(''),
    size = 'md',
    'aria-label': ariaLabel = 'Segmented control',
    class: className = '',
    style,
    onchange
  }: SpSegmentedProps = $props();

  let groupEl: HTMLDivElement | undefined = $state();

  const normalized: Item[] = $derived(
    items.map((item: SegmentedItem) => (typeof item === 'string' ? { label: item, value: item } : item))
  );
  const activeValue = $derived(value === '' ? (normalized[0]?.value ?? '') : value);

  const classes = $derived(
    [
      'spui-segmented',
      size === 'lg' ? 'spui-segmented--lg' : size === 'sm' ? 'spui-segmented--sm' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );

  function select(next: string) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || !normalized.length) return;
    let nextIndex = index;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + normalized.length) % normalized.length;
    else if (event.key === 'ArrowRight') nextIndex = (index + 1) % normalized.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = normalized.length - 1;
    const next = normalized[nextIndex];
    if (!next) return;
    event.preventDefault();
    select(next.value);
    const buttons = groupEl?.querySelectorAll<HTMLButtonElement>('.spui-segmented__item');
    buttons?.[nextIndex]?.focus();
  }
</script>

<div class={classes} {style} role="tablist" aria-label={ariaLabel} bind:this={groupEl}>
  {#each normalized as item, index (item.value)}
    <button
      type="button"
      class="spui-segmented__item{item.value === activeValue ? ' is-active' : ''}"
      role="tab"
      aria-selected={item.value === activeValue}
      tabindex={item.value === activeValue ? 0 : -1}
      data-value={item.value}
      onclick={() => select(item.value)}
      onkeydown={(event) => handleKeydown(event, index)}
    >
      {item.label}
    </button>
  {/each}
</div>
