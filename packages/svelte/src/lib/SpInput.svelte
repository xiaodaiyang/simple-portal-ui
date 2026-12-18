<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpInputProps } from '../types';

  let {
    label,
    size = 'md',
    type = 'text',
    value = $bindable(''),
    placeholder,
    hint,
    error,
    success = false,
    icon,
    disabled = false,
    readonly = false,
    required = false,
    name,
    id,
    fullWidth = false,
    autocomplete,
    inputmode,
    min,
    max,
    step,
    maxlength,
    'aria-label': ariaLabel,
    class: className = '',
    style,
    oninput,
    onchange,
    onkeydown,
    onfocus,
    onblur
  }: SpInputProps = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `spui-input-${uid}`);
  const hintId = $derived(`${inputId}-hint`);
  const errorId = $derived(`${inputId}-error`);

  const errorText = $derived(typeof error === 'string' ? error : '');
  const hasError = $derived(error === true || errorText !== '');
  const describedBy = $derived(errorText ? errorId : hint ? hintId : undefined);

  const fieldClass = $derived(
    [
      'spui-field',
      size === 'lg' ? 'spui-field--lg' : '',
      hasError ? 'spui-field--error' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );

  const inputClass = $derived(
    [
      'spui-input',
      size === 'lg' ? 'spui-input--lg' : size === 'sm' ? 'spui-input--sm' : '',
      hasError ? 'spui-input--error' : '',
      success && !hasError ? 'spui-input--success' : ''
    ]
      .filter(Boolean)
      .join(' ')
  );

  function handleInput(event: Event & { currentTarget: HTMLInputElement }) {
    value = event.currentTarget.value;
    oninput?.(value, event);
  }

  function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
    onchange?.(event.currentTarget.value, event);
  }
</script>

<div class={fieldClass} {style}>
  {#if label}
    <label class="spui-field__label" for={inputId}>{label}</label>
  {/if}
  <div class="spui-input-wrap{fullWidth ? ' spui-w-100' : ''}">
    {#if icon}
      <span class="spui-input-icon"><SpIcon name={icon} size={20} /></span>
    {/if}
    <input
      id={inputId}
      class={inputClass}
      {type}
      {name}
      value={value}
      {placeholder}
      {disabled}
      {readonly}
      {required}
      {autocomplete}
      {inputmode}
      {min}
      {max}
      {step}
      {maxlength}
      aria-label={ariaLabel}
      aria-invalid={hasError ? 'true' : undefined}
      aria-describedby={describedBy}
      oninput={handleInput}
      onchange={handleChange}
      {onkeydown}
      {onfocus}
      {onblur}
    />
  </div>
  {#if errorText}
    <span class="spui-field__error" id={errorId}>{errorText}</span>
  {:else if hint}
    <span class="spui-field__hint" id={hintId}>{hint}</span>
  {/if}
</div>
