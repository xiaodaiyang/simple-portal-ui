<script lang="ts">
  import type { SpSwitchProps } from '../types';

  let {
    checked = $bindable(false),
    label,
    size = 'md',
    disabled = false,
    id,
    name,
    value,
    'aria-label': ariaLabel,
    class: className = '',
    style,
    onchange
  }: SpSwitchProps = $props();

  const classes = $derived(
    [
      'spui-switch',
      size === 'lg' ? 'spui-switch--lg' : size === 'sm' ? 'spui-switch--sm' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );

  function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
    checked = event.currentTarget.checked;
    onchange?.(checked, event);
  }
</script>

<label class={classes} {style}>
  <input
    type="checkbox"
    role="switch"
    {id}
    {name}
    {value}
    checked={checked}
    {disabled}
    aria-label={ariaLabel}
    onchange={handleChange}
  />
  <span class="spui-switch__track"></span>
  {#if label}
    <span class="spui-switch__label">{label}</span>
  {/if}
</label>
