<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpButtonProps } from '../types';

  let {
    variant = 'primary',
    size = 'lg',
    icon,
    iconOnly = false,
    block = false,
    loading = false,
    disabled = false,
    type = 'button',
    id,
    name,
    value,
    form,
    title,
    'aria-label': ariaLabel,
    'aria-expanded': ariaExpanded,
    'aria-haspopup': ariaHasPopup,
    'aria-controls': ariaControls,
    class: className = '',
    style,
    onclick,
    children
  }: SpButtonProps = $props();

  const isDisabled = $derived(disabled || loading);
  const iconName = $derived(loading ? 'loader' : icon);
  const iconSize = $derived(size === 'lg' ? 24 : 20);
  const classes = $derived(
    [
      'spui-btn',
      `spui-btn--${variant}`,
      `spui-btn--${size}`,
      icon && !iconOnly ? 'spui-btn--icon' : '',
      iconOnly ? 'spui-btn--icon-only' : '',
      block ? 'spui-btn--block' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );
</script>

<button
  {id}
  {type}
  {name}
  {value}
  {form}
  {title}
  class={classes}
  {style}
  disabled={isDisabled}
  aria-label={ariaLabel}
  aria-expanded={ariaExpanded}
  aria-haspopup={ariaHasPopup}
  aria-controls={ariaControls}
  aria-busy={loading ? 'true' : undefined}
  onclick={onclick}
>
  {#if iconName}
    <SpIcon name={iconName} size={iconSize} class={loading ? 'spui-btn__loader' : ''} />
  {/if}
  {#if !iconOnly}
    {@render children?.()}
  {/if}
</button>

<style>
  :global(.spui-btn__loader) {
    animation: spui-spin 0.8s linear infinite;
  }
</style>
