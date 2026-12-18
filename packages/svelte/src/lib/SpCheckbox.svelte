<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpCheckboxProps } from '../types';

  let {
    checked = $bindable(false),
    label,
    disabled = false,
    indeterminate = false,
    id,
    name,
    value,
    'aria-label': ariaLabel,
    class: className = '',
    style,
    onchange
  }: SpCheckboxProps = $props();

  let inputEl: HTMLInputElement | undefined = $state();

  $effect(() => {
    if (inputEl) inputEl.indeterminate = indeterminate;
  });

  function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
    checked = event.currentTarget.checked;
    onchange?.(checked, event);
  }
</script>

<label class="spui-check{className ? ` ${className}` : ''}" {style}>
  <input
    bind:this={inputEl}
    type="checkbox"
    {id}
    {name}
    {value}
    checked={checked}
    {disabled}
    aria-label={ariaLabel}
    onchange={handleChange}
  />
  <span class="spui-check__box"><SpIcon name="check" size={14} /></span>
  {#if label}
    <span class="spui-check__label">{label}</span>
  {/if}
</label>
