<script lang="ts">
  import { onMount } from 'svelte';
  import { SpIcon, SpToastHost } from '@simple-portal-ui/svelte';
  import OrdersWorkspace from './views/OrdersWorkspace.svelte';
  import ComponentGallery from './views/ComponentGallery.svelte';

  type View = 'orders' | 'gallery';

  interface Anchor {
    id: string;
    label: string;
    icon: string;
  }

  let view = $state<View>('orders');
  let sidebarOpen = $state(false);
  let dark = $state(false);

  const anchors: Anchor[] = $derived(
    view === 'orders'
      ? [
          { id: 'overview', label: 'Overview', icon: 'layers' },
          { id: 'orders', label: 'Orders table', icon: 'list' },
          { id: 'toolbar', label: 'Toolbar', icon: 'filter' }
        ]
      : [
          { id: 'gallery-buttons', label: 'Buttons', icon: 'check-circle' },
          { id: 'gallery-inputs', label: 'Inputs and selection', icon: 'settings-sliders' },
          { id: 'gallery-feedback', label: 'Feedback', icon: 'bell' },
          { id: 'gallery-data', label: 'Data display', icon: 'grid' }
        ]
  );

  onMount(() => {
    try {
      const saved = localStorage.getItem('spui-theme');
      if (saved === 'dark' || saved === 'light') {
        dark = saved === 'dark';
        document.documentElement.setAttribute('data-spui-theme', saved);
      }
    } catch {
      // Storage can be unavailable in privacy-restricted contexts.
    }
  });

  function toggleTheme() {
    dark = !dark;
    const next = dark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-spui-theme', next);
    try {
      localStorage.setItem('spui-theme', next);
    } catch {
      // Ignore storage failures; the theme still applies for this session.
    }
  }

  function selectView(next: View) {
    view = next;
    sidebarOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpTo(id: string) {
    sidebarOpen = false;
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
</script>

<header class="spui-topbar">
  <button
    type="button"
    class="spui-topbar__icon-btn spui-topbar__toggle"
    aria-label="Toggle navigation"
    aria-expanded={sidebarOpen}
    onclick={() => (sidebarOpen = !sidebarOpen)}
  >
    <SpIcon name="menu" size={24} />
  </button>
  <a
    class="spui-topbar__brand"
    href="#top"
    onclick={(event) => {
      event.preventDefault();
      selectView('orders');
    }}
  >
    <span>Simple Portal</span>
  </a>
  <div class="spui-topbar__actions">
    <span class="spui-badge spui-badge--md">Svelte 5 binding</span>
  </div>
</header>

<div class="spui-shell">
  <aside class="spui-sidebar{sidebarOpen ? ' is-open' : ''}" aria-label="Sidebar">
    <nav class="spui-sidebar__nav" aria-label="Main navigation">
      <div class="spui-sidebar__label">Examples</div>
      <button
        type="button"
        class="spui-nav-item{view === 'orders' ? ' is-active' : ''}"
        aria-current={view === 'orders' ? 'page' : undefined}
        onclick={() => selectView('orders')}
      >
        <SpIcon name="list" size={22} /><span>Orders workspace</span>
      </button>
      <button
        type="button"
        class="spui-nav-item{view === 'gallery' ? ' is-active' : ''}"
        aria-current={view === 'gallery' ? 'page' : undefined}
        onclick={() => selectView('gallery')}
      >
        <SpIcon name="grid" size={22} /><span>Component gallery</span>
      </button>

      <div class="spui-sidebar__label">On this page</div>
      {#each anchors as anchor (anchor.id)}
        <button type="button" class="spui-nav-item" onclick={() => jumpTo(anchor.id)}>
          <SpIcon name={anchor.icon} size={22} /><span>{anchor.label}</span>
        </button>
      {/each}
    </nav>

    <div class="spui-sidebar__banner">
      <div class="spui-sidebar__banner-title">Svelte 5 binding</div>
      <div class="spui-sidebar__banner-text">Runes, snippets and bindable props.</div>
      <button
        type="button"
        class="spui-btn spui-btn--white spui-btn--sm"
        onclick={() => selectView('gallery')}
      >
        Open gallery
      </button>
    </div>
  </aside>

  <main class="spui-main" id="top">
    {#if view === 'orders'}
      <OrdersWorkspace {dark} onToggleTheme={toggleTheme} />
    {:else}
      <ComponentGallery {dark} onToggleTheme={toggleTheme} />
    {/if}
  </main>
</div>

<SpToastHost />
