<script lang="ts">
  import type { SpRadioProps } from '../types';

  let {
    checked = $bindable(false),
    label,
    name,
    value,
    disabled = false,
    id,
    'aria-label': ariaLabel,
    class: className = '',
    style,
    onchange
  }: SpRadioProps = $props();

  function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
    if (!event.currentTarget.checked) return;
    checked = true;
    onchange?.(true, event);
  }
</script>

<label class="spui-radio{className ? ` ${className}` : ''}" {style}>
  <input
    type="radio"
    {id}
    {name}
    {value}
    checked={checked}
    {disabled}
    aria-label={ariaLabel}
    onchange={handleChange}
  />
  <span class="spui-radio__dot"></span>
  {#if label}
    <span class="spui-radio__label">{label}</span>
  {/if}
</label>
