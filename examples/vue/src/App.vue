<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { SpAvatar, SpButton, SpIcon, SpTag, SpToastProvider } from '@simple-portal-ui/vue';
import OrdersWorkspace from './components/OrdersWorkspace.vue';
import ComponentGallery from './components/ComponentGallery.vue';

type ViewName = 'orders' | 'gallery';

const view = ref<ViewName>('orders');
const sidebarOpen = ref(false);

function setView(next: ViewName): void {
  view.value = next;
  sidebarOpen.value = false;
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' });
}

function goAnchor(hash: string): void {
  sidebarOpen.value = false;
  const scroll = (): void => {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  if (view.value !== 'orders') {
    view.value = 'orders';
    void nextTick(() => {
      window.setTimeout(scroll, 0);
    });
  } else {
    scroll();
  }
}
</script>

<template>
  <SpToastProvider>
    <header class="spui-topbar">
      <button
        class="spui-topbar__icon-btn spui-topbar__toggle"
        type="button"
        aria-label="Toggle navigation"
        :aria-expanded="sidebarOpen ? 'true' : 'false'"
        @click="sidebarOpen = !sidebarOpen"
      >
        <SpIcon name="menu" :size="24" />
      </button>
      <button
        class="spui-topbar__brand topbar-brand"
        type="button"
        aria-label="Simple Portal, open Orders"
        @click="setView('orders')"
      >
        <span>Simple Portal</span>
      </button>
      <div class="spui-topbar__actions topbar-actions">
        <SpTag tone="primary" size="md">Vue 3</SpTag>
        <span class="spui-topbar__user topbar-user">
          <SpAvatar name="X'eriya Ponald" :size="36" tone="purple" />
          <span class="spui-topbar__user-name">X'eriya Ponald</span>
        </span>
      </div>
    </header>

    <div v-if="sidebarOpen" class="sidebar-scrim" @click="sidebarOpen = false" />

    <div class="spui-shell">
      <aside class="spui-sidebar" :class="{ 'is-open': sidebarOpen }" aria-label="Sidebar">
        <nav class="spui-sidebar__nav" aria-label="Main navigation">
          <div class="spui-sidebar__label">Workspace</div>
          <button
            type="button"
            class="spui-nav-item"
            :class="{ 'is-active': view === 'orders' }"
            :aria-current="view === 'orders' ? 'page' : undefined"
            @click="setView('orders')"
          >
            <SpIcon name="list" :size="22" />
            <span>Orders</span>
          </button>
          <button
            type="button"
            class="spui-nav-item"
            :class="{ 'is-active': view === 'gallery' }"
            :aria-current="view === 'gallery' ? 'page' : undefined"
            @click="setView('gallery')"
          >
            <SpIcon name="grid" :size="22" />
            <span>Component Gallery</span>
          </button>

          <template v-if="view === 'orders'">
            <div class="spui-sidebar__label">On this page</div>
            <a class="spui-nav-item" href="#overview" @click.prevent="goAnchor('#overview')">
              <SpIcon name="bar-chart" :size="22" />
              <span>Overview</span>
            </a>
            <a class="spui-nav-item" href="#orders-list" @click.prevent="goAnchor('#orders-list')">
              <SpIcon name="file-text" :size="22" />
              <span>Orders list</span>
            </a>
            <a class="spui-nav-item" href="#overview-actions" @click.prevent="goAnchor('#overview-actions')">
              <SpIcon name="plus-circle" :size="22" />
              <span>Quick actions</span>
            </a>
          </template>
        </nav>

        <div class="spui-sidebar__banner">
          <div class="spui-sidebar__banner-title">Simple Portal UI</div>
          <div class="spui-sidebar__banner-text">Vue 3 binding with typed components and real interaction.</div>
          <SpButton variant="white" size="sm" @click="setView('gallery')">Open gallery</SpButton>
        </div>
      </aside>

      <main class="spui-main">
        <KeepAlive>
          <OrdersWorkspace v-if="view === 'orders'" />
          <ComponentGallery v-else @back="setView('orders')" />
        </KeepAlive>
      </main>
    </div>
  </SpToastProvider>
</template>
