<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import { toastStore } from './toast.svelte.ts';
  import type { SpToastHostProps } from '../types';

  let { class: className = '', style }: SpToastHostProps = $props();
</script>

<div
  class="spui-toast-stack{className ? ` ${className}` : ''}"
  {style}
  aria-live="polite"
  aria-atomic="false"
>
  {#each toastStore.items as item (item.id)}
    <div
      class="spui-toast spui-toast--light spui-toast--{item.type}{item.leaving ? ' is-leaving' : ''}"
      role="status"
    >
      <SpIcon name={item.icon} size={20} class="spui-toast__icon" />
      <span class="spui-toast__text">{item.message}</span>
      <button
        type="button"
        class="spui-toast__close"
        aria-label="Dismiss"
        onclick={() => toastStore.dismiss(item.id)}
      >
        <SpIcon name="close" size={18} />
      </button>
    </div>
  {/each}
</div>
