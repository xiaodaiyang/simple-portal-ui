<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpAccordionProps, AccordionValue } from '../types';

  let {
    items = [],
    single = false,
    value = $bindable<AccordionValue>([]),
    class: className = '',
    style,
    onchange
  }: SpAccordionProps = $props();

  const uid = $props.id();

  const openIndexes: number[] = $derived(
    Array.isArray(value) ? value : Number.isInteger(value) ? [value as number] : []
  );

  function isOpen(index: number): boolean {
    return openIndexes.includes(index);
  }

  function toggle(index: number) {
    const current = openIndexes;
    let next: number[];
    if (current.includes(index)) {
      next = current.filter((entry) => entry !== index);
    } else {
      next = single ? [index] : [...current, index].sort((a, b) => a - b);
    }
    value = next;
    onchange?.(next);
  }
</script>

<div class="spui-accordion{className ? ` ${className}` : ''}" {style}>
  {#each items as item, index (index)}
    <div class="spui-accordion__item{isOpen(index) ? ' is-open' : ''}">
      <button
        type="button"
        class="spui-accordion__trigger"
        id={`spui-accordion-${uid}-trigger-${index}`}
        aria-expanded={isOpen(index)}
        aria-controls={`spui-accordion-${uid}-panel-${index}`}
        onclick={() => toggle(index)}
      >
        <span>{item.title}</span>
        <SpIcon name="chevron-down" size={20} />
      </button>
      <div
        class="spui-accordion__panel"
        id={`spui-accordion-${uid}-panel-${index}`}
        role="region"
        aria-labelledby={`spui-accordion-${uid}-trigger-${index}`}
      >
        <div>
          <div class="spui-accordion__content">{item.content}</div>
        </div>
      </div>
    </div>
  {/each}
</div>
