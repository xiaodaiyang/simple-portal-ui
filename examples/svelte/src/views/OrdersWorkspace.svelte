<script lang="ts">
  import {
    SpAvatar,
    SpBadge,
    SpButton,
    SpCard,
    SpCheckbox,
    SpIcon,
    SpInput,
    SpModal,
    SpPagination,
    SpSelect,
    SpSwitch,
    SpTabs,
    SpTag,
    toast
  } from '@simple-portal-ui/svelte';
  import {
    avatarTone,
    formatDate,
    formatMoney,
    initialOrders,
    PAGE_SIZE,
    todayIso,
    type Order,
    type OrderStatus
  } from '../data/orders';

  interface Props {
    dark: boolean;
    onToggleTheme: () => void;
  }

  let { dark, onToggleTheme }: Props = $props();

  const statusOptions = [
    { label: 'All Status', value: 'all' },
    { label: 'Paid', value: 'Paid' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Shipped', value: 'Shipped' },
    { label: 'Failed', value: 'Failed' }
  ];
  const statusChoices: OrderStatus[] = ['Paid', 'Pending', 'Shipped', 'Failed'];
  const statusFormOptions = statusChoices.map((value) => ({ label: value, value }));
  const sortOptions = [
    { label: 'Newest', value: 'newest' },
    { label: 'Amount high to low', value: 'amount-desc' },
    { label: 'Amount low to high', value: 'amount-asc' }
  ];
  const statusTabs = [
    { label: 'All', value: 'All' },
    { label: 'Paid', value: 'Paid' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Shipped', value: 'Shipped' },
    { label: 'Failed', value: 'Failed' }
  ];
  const badgeTones: Record<OrderStatus, 'success' | 'neutral' | 'primary' | 'danger'> = {
    Paid: 'success',
    Pending: 'neutral',
    Shipped: 'primary',
    Failed: 'danger'
  };

  let orders = $state<Order[]>(initialOrders.map((order) => ({ ...order })));
  let search = $state('');
  let status = $state('All');
  let sort = $state('newest');
  let page = $state(1);
  let selected = $state<string[]>([]);

  const filtered = $derived.by(() => {
    const query = search.trim().toLowerCase();
    const list = orders.filter((order) => {
      const matchesStatus = status === 'All' || order.status === status;
      const matchesQuery =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.product.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
    return [...list].sort((a, b) => {
      if (sort === 'amount-desc') return b.amount - a.amount || b.created - a.created;
      if (sort === 'amount-asc') return a.amount - b.amount || b.created - a.created;
      return b.created - a.created || b.number - a.number;
    });
  });

  const pageCount = $derived(Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const currentPage = $derived(Math.min(page, pageCount));
  const paged = $derived(filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE));

  const revenue = $derived(filtered.reduce((sum, order) => sum + order.amount, 0));
  const paidCount = $derived(filtered.filter((order) => order.status === 'Paid').length);
  const pendingCount = $derived(filtered.filter((order) => order.status === 'Pending').length);
  const rangeStart = $derived(filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1);
  const rangeEnd = $derived(Math.min(currentPage * PAGE_SIZE, filtered.length));

  const selectedSet = $derived(new Set(selected));
  const allSelected = $derived(filtered.length > 0 && filtered.every((order) => selectedSet.has(order.id)));
  const someSelected = $derived(filtered.some((order) => selectedSet.has(order.id)));

  /* ---- Filters, selection and pagination ---------------------------------- */

  function onSearchInput() {
    page = 1;
  }

  function onStatusSelect(value: string) {
    status = value === 'all' ? 'All' : value;
    page = 1;
  }

  function onTabChange(value: string) {
    status = value;
    page = 1;
  }

  function onSortChange() {
    page = 1;
  }

  function clearFilters() {
    search = '';
    status = 'All';
    sort = 'newest';
    page = 1;
  }

  function toggleSelectAll(checked: boolean) {
    const visibleIds = new Set(filtered.map((order) => order.id));
    if (checked) {
      const merged = new Set(selected);
      for (const id of visibleIds) merged.add(id);
      selected = [...merged];
    } else {
      selected = selected.filter((id) => !visibleIds.has(id));
    }
  }

  function toggleRow(id: string, checked: boolean) {
    if (checked) {
      selected = selected.includes(id) ? selected : [...selected, id];
    } else {
      selected = selected.filter((entry) => entry !== id);
    }
  }

  function exportOrders() {
    if (filtered.length === 0) {
      toast('No orders match the current filters', { type: 'warning' });
      return;
    }
    toast(`Exported ${filtered.length} ${filtered.length === 1 ? 'order' : 'orders'} to CSV`, {
      type: 'success'
    });
  }

  /* ---- Create / edit modal ------------------------------------------------ */

  interface FormState {
    customer: string;
    product: string;
    amount: string;
    status: OrderStatus;
    receipt: boolean;
  }

  interface FormErrors {
    customer: string;
    product: string;
    amount: string;
  }

  let formOpen = $state(false);
  let editingId = $state<string | null>(null);
  let form = $state<FormState>({
    customer: '',
    product: '',
    amount: '',
    status: 'Pending',
    receipt: true
  });
  let errors = $state<FormErrors>({ customer: '', product: '', amount: '' });

  function resetErrors() {
    errors.customer = '';
    errors.product = '';
    errors.amount = '';
  }

  function openCreate() {
    editingId = null;
    form.customer = '';
    form.product = '';
    form.amount = '';
    form.status = 'Pending';
    form.receipt = true;
    resetErrors();
    formOpen = true;
  }

  function openEdit(order: Order) {
    editingId = order.id;
    form.customer = order.customer;
    form.product = order.product;
    form.amount = order.amount.toFixed(2);
    form.status = order.status;
    form.receipt = order.receipt;
    resetErrors();
    formOpen = true;
  }

  function handleSubmit(event?: SubmitEvent) {
    event?.preventDefault();
    const customer = form.customer.trim();
    const product = form.product.trim();
    const amountText = form.amount.trim().replace(',', '.');
    const amount = Number(amountText);

    errors.customer = customer ? '' : 'Customer name is required.';
    errors.product = product ? '' : 'Product name is required.';
    errors.amount = !amountText
      ? 'Amount is required.'
      : !Number.isFinite(amount) || amount <= 0
        ? 'Enter an amount greater than 0.'
        : '';

    if (errors.customer || errors.product || errors.amount) return;

    const rounded = Math.round(amount * 100) / 100;

    if (editingId) {
      const updatedId = editingId;
      orders = orders.map((order) =>
        order.id === updatedId
          ? { ...order, customer, product, amount: rounded, status: form.status, receipt: form.receipt }
          : order
      );
      formOpen = false;
      toast(`Order ${updatedId} updated`, { type: 'success' });
      return;
    }

    const nextNumber = Math.max(7800, ...orders.map((order) => order.number)) + 1;
    const created: Order = {
      id: `#ORD-${nextNumber}`,
      number: nextNumber,
      customer,
      product,
      amount: rounded,
      date: todayIso(),
      created: Date.now(),
      status: form.status,
      receipt: form.receipt
    };
    orders = [created, ...orders];
    formOpen = false;
    toast(`Order ${created.id} created`, { type: 'success' });
  }

  /* ---- Delete confirmation modal ------------------------------------------ */

  let confirmOpen = $state(false);
  let deleteIds = $state<string[]>([]);

  function askDelete(order: Order) {
    deleteIds = [order.id];
    confirmOpen = true;
  }

  function askDeleteSelected() {
    if (selected.length === 0) return;
    deleteIds = [...selected];
    confirmOpen = true;
  }

  function confirmDelete() {
    const targets = new Set(deleteIds);
    const count = deleteIds.length;
    if (count === 0) {
      confirmOpen = false;
      return;
    }
    const firstId = deleteIds[0];
    orders = orders.filter((order) => !targets.has(order.id));
    selected = selected.filter((id) => !targets.has(id));
    deleteIds = [];
    confirmOpen = false;
    page = Math.min(page, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
    toast(count === 1 ? `Order ${firstId} deleted` : `${count} orders deleted`, { type: 'success' });
  }
</script>

<div class="spui-stack">
  <header class="spui-page-header">
    <div>
      <h1 class="spui-page-title">Orders</h1>
    </div>
    <div class="spui-page-actions">
      <SpButton
        variant="white"
        size="md"
        icon={dark ? 'sun' : 'moon'}
        aria-label="Toggle color theme"
        onclick={onToggleTheme}
      >
        {dark ? 'Light mode' : 'Dark mode'}
      </SpButton>
      <SpButton variant="white" size="md" icon="download" onclick={exportOrders}>Export</SpButton>
      <SpButton size="md" icon="plus" onclick={openCreate}>New Order</SpButton>
    </div>
  </header>

  <section class="stat-grid" id="overview" aria-label="Order metrics">
    <SpCard class="spui-stat">
      <div>
        <div class="spui-stat__value">{formatMoney(revenue)}</div>
        <div class="spui-stat__label">Total Revenue</div>
      </div>
      <span class="spui-stat__icon"><SpIcon name="banknote" size={24} /></span>
    </SpCard>
    <SpCard class="spui-stat">
      <div>
        <div class="spui-stat__value">{filtered.length}</div>
        <div class="spui-stat__label">Orders</div>
      </div>
      <span class="spui-stat__icon"><SpIcon name="shopping-cart" size={24} /></span>
    </SpCard>
    <SpCard class="spui-stat">
      <div>
        <div class="spui-stat__value">{paidCount}</div>
        <div class="spui-stat__label">Paid</div>
      </div>
      <span class="spui-stat__icon"><SpIcon name="check-circle" size={24} /></span>
    </SpCard>
    <SpCard class="spui-stat">
      <div>
        <div class="spui-stat__value">{pendingCount}</div>
        <div class="spui-stat__label">Pending</div>
      </div>
      <span class="spui-stat__icon"><SpIcon name="clock" size={24} /></span>
    </SpCard>
  </section>

  <section class="spui-card" id="orders" aria-labelledby="orders-heading">
    <div class="orders-head">
      <h2 class="spui-card__title" id="orders-heading">Order list</h2>
      <span class="spui-body-sm spui-text-muted">
        {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
      </span>
    </div>

    <div class="order-tabs">
      <SpTabs
        items={statusTabs}
        value={status}
        aria-label="Filter orders by status"
        onchange={onTabChange}
      />
    </div>

    <div class="spui-toolbar" id="toolbar">
      <SpInput
        icon="search"
        placeholder="Search orders..."
        aria-label="Search orders"
        bind:value={search}
        oninput={onSearchInput}
      />
      <SpSelect
        options={statusOptions}
        value={status === 'All' ? 'all' : status}
        aria-label="Filter by status"
        onchange={onStatusSelect}
      />
      <SpSelect options={sortOptions} bind:value={sort} aria-label="Sort orders" onchange={onSortChange} />
      <span class="spui-toolbar__spacer"></span>
      <SpCheckbox
        label="Select all"
        checked={allSelected}
        indeterminate={someSelected && !allSelected}
        disabled={filtered.length === 0}
        onchange={toggleSelectAll}
      />
      <SpButton
        variant="destructive-secondary"
        size="sm"
        icon="trash"
        disabled={selected.length === 0}
        onclick={askDeleteSelected}
      >
        Delete selected{selected.length ? ` (${selected.length})` : ''}
      </SpButton>
    </div>

    {#if filtered.length === 0}
      <div class="spui-empty">
        <span class="spui-modal__icon empty-icon"><SpIcon name="search" size={28} /></span>
        <div class="spui-empty__title">No orders found</div>
        <p class="spui-empty__text">
          No orders match your current search and filters. Adjust the criteria or create a new order.
        </p>
        <div class="spui-btn-group">
          <SpButton variant="white" size="md" icon="refresh" onclick={clearFilters}>Clear filters</SpButton>
          <SpButton size="md" icon="plus" onclick={openCreate}>New Order</SpButton>
        </div>
      </div>
    {:else}
      <div class="spui-table-wrap">
        <table class="spui-table spui-table--hover">
          <thead>
            <tr>
              <th class="spui-check-cell"><span class="spui-sr-only">Select</span></th>
              <th>Order</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th class="spui-text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {#each paged as order (order.id)}
              <tr>
                <td class="spui-check-cell">
                  <SpCheckbox
                    checked={selectedSet.has(order.id)}
                    aria-label={`Select ${order.id}`}
                    onchange={(checked) => toggleRow(order.id, checked)}
                  />
                </td>
                <td><span class="spui-fw-500">{order.id}</span></td>
                <td>
                  <span class="spui-table__cell-media">
                    <SpAvatar name={order.customer} size={36} tone={avatarTone(order.customer)} />
                    <span>{order.customer}</span>
                  </span>
                </td>
                <td><SpTag>{order.product}</SpTag></td>
                <td class="spui-nowrap">{formatDate(order.date)}</td>
                <td class="spui-fw-500 spui-nowrap">{formatMoney(order.amount)}</td>
                <td><SpBadge tone={badgeTones[order.status]}>{order.status}</SpBadge></td>
                <td class="spui-text-right">
                  <span class="row-actions">
                    <SpButton
                      variant="ghost"
                      size="sm"
                      iconOnly
                      icon="edit"
                      aria-label={`Edit ${order.id}`}
                      title="Edit order"
                      onclick={() => openEdit(order)}
                    />
                    <SpButton
                      variant="ghost"
                      size="sm"
                      iconOnly
                      icon="trash"
                      aria-label={`Delete ${order.id}`}
                      title="Delete order"
                      onclick={() => askDelete(order)}
                    />
                  </span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <div class="spui-table-footer">
        <SpPagination
          page={currentPage}
          pageCount={pageCount}
          aria-label="Orders pagination"
          onchange={(next) => (page = next)}
        />
        <span>Showing {rangeStart}-{rangeEnd} of {filtered.length} orders</span>
      </div>
    {/if}
  </section>
</div>

<SpModal
  bind:open={formOpen}
  title={editingId ? 'Edit order' : 'New order'}
  subtitle={editingId ? `Update the details for ${editingId}.` : 'Fill in the details below to create a new order.'}
  size={580}
  onclose={resetErrors}
>
  {#snippet children()}
    <form class="spui-form-stack" novalidate onsubmit={handleSubmit}>
      <SpInput
        label="Customer"
        placeholder="e.g. Jessica Smith"
        autocomplete="off"
        bind:value={form.customer}
        error={errors.customer}
        oninput={() => (errors.customer = '')}
      />
      <SpInput
        label="Product"
        placeholder="e.g. Men Grey Hoodie"
        autocomplete="off"
        bind:value={form.product}
        error={errors.product}
        oninput={() => (errors.product = '')}
      />
      <div class="spui-form-grid">
        <SpInput
          label="Amount"
          placeholder="0.00"
          inputmode="decimal"
          bind:value={form.amount}
          error={errors.amount}
          oninput={() => (errors.amount = '')}
        />
        <SpSelect
          label="Status"
          options={statusFormOptions}
          value={form.status}
          fullWidth
          onchange={(value) => (form.status = value as OrderStatus)}
        />
      </div>
      <SpSwitch label="Send receipt to customer" bind:checked={form.receipt} />
    </form>
  {/snippet}
  {#snippet footer()}
    <SpButton variant="white" size="md" onclick={() => (formOpen = false)}>Cancel</SpButton>
    <SpButton size="md" icon="check" onclick={() => handleSubmit()}>Save order</SpButton>
  {/snippet}
</SpModal>

<SpModal bind:open={confirmOpen} title={deleteIds.length > 1 ? 'Delete selected orders?' : 'Delete order?'} size={440}>
  {#snippet children()}
    {#if deleteIds.length === 1}
      <p>
        Are you sure you want to delete <strong>{deleteIds[0]}</strong>? This action cannot be undone.
      </p>
    {:else}
      <p>
        Are you sure you want to delete <strong>{deleteIds.length} selected orders</strong>? This action
        cannot be undone.
      </p>
    {/if}
  {/snippet}
  {#snippet footer()}
    <SpButton variant="white" size="md" onclick={() => (confirmOpen = false)}>Cancel</SpButton>
    <SpButton variant="destructive" size="md" icon="trash" onclick={confirmDelete}>Delete</SpButton>
  {/snippet}
</SpModal>
