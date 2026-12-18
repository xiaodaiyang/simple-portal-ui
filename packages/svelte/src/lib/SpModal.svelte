<script lang="ts">
  import { tick } from 'svelte';
  import SpIcon from './SpIcon.svelte';
  import { lockScroll, unlockScroll } from './scroll-lock';
  import type { SpModalProps } from '../types';

  let {
    open = $bindable(false),
    title,
    subtitle,
    size,
    'aria-label': ariaLabel,
    class: className = '',
    style,
    onclose,
    children,
    footer
  }: SpModalProps = $props();

  const uid = $props.id();
  const titleId = $derived(`spui-modal-${uid}-title`);

  let dialogEl: HTMLDivElement | undefined = $state();

  const sizeCss = $derived(typeof size === 'number' ? `${size}px` : size);
  const dialogStyle = $derived(sizeCss ? `width:${sizeCss};max-width:min(${sizeCss}, 100%);` : '');

  // Moves the modal to <body> so it is never clipped by transformed ancestors.
  function portal(node: HTMLElement) {
    document.body.appendChild(node);
    return {
      destroy() {
        node.remove();
      }
    };
  }

  function requestClose() {
    if (!open) return;
    open = false;
    onclose?.();
  }

  function focusableElements(): HTMLElement[] {
    if (!dialogEl) return [];
    return Array.from(
      dialogEl.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function focusInitial() {
    if (!dialogEl) return;
    const preferred = dialogEl.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])'
    );
    const target = preferred ?? focusableElements()[0] ?? dialogEl;
    target.focus();
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      requestClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusableElements();
    if (!items.length) {
      event.preventDefault();
      dialogEl?.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !(dialogEl && active instanceof Node && dialogEl.contains(active))) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  $effect(() => {
    if (!open || typeof document === 'undefined') return;

    lockScroll();
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.addEventListener('keydown', handleKeydown, true);

    tick().then(() => {
      if (open) focusInitial();
    });

    return () => {
      document.removeEventListener('keydown', handleKeydown, true);
      unlockScroll();
      if (previous && previous.isConnected) previous.focus();
    };
  });
</script>

{#if open}
  <div
    class="spui-modal is-open{className ? ` ${className}` : ''}"
    role="dialog"
    aria-modal="true"
    aria-labelledby={title ? titleId : undefined}
    aria-label={!title ? ariaLabel : undefined}
    {style}
    use:portal
  >
    <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
    <div class="spui-modal__overlay" aria-hidden="true" onclick={requestClose}></div>
    <div class="spui-modal__dialog" bind:this={dialogEl} style={dialogStyle} tabindex="-1">
      <div class="spui-modal__header">
        <div>
          {#if title}
            <h2 class="spui-modal__title" id={titleId}>{title}</h2>
          {/if}
          {#if subtitle}
            <p class="spui-modal__subtitle">{subtitle}</p>
          {/if}
        </div>
        <button type="button" class="spui-modal__close" aria-label="Close" onclick={requestClose}>
          <SpIcon name="close" size={20} />
        </button>
      </div>
      <div class="spui-modal__body">
        {@render children?.()}
      </div>
      {#if footer}
        <div class="spui-modal__footer">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
