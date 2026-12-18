<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpTagProps } from '../types';

  let {
    tone = 'neutral',
    size = 'md',
    closable = false,
    closeLabel = 'Remove',
    class: className = '',
    style,
    onclose,
    children
  }: SpTagProps = $props();

  const classes = $derived(
    [
      'spui-tag',
      tone !== 'neutral' ? `spui-tag--${tone}` : '',
      size === 'lg' ? 'spui-tag--lg' : size === 'sm' ? 'spui-tag--sm' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );
</script>

<span class={classes} {style}>
  {@render children?.()}
  {#if closable}
    <button type="button" class="spui-tag__close" aria-label={closeLabel} onclick={onclose}>
      <SpIcon name="close" size={12} />
    </button>
  {/if}
</span>
