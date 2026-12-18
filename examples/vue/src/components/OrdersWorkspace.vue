<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import {
  SpAlert,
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
  useToast
} from '@simple-portal-ui/vue';
import {
  INITIAL_ORDERS,
  ORDER_STATUSES,
  PRODUCTS,
  avatarTone,
  formatCurrency,
  formatDate,
  statusTone,
  todayIso,
  type Order,
  type OrderStatus
} from '../data/orders';
import { useTheme } from '../composables/useTheme';

const PAGE_SIZE = 5;

const { toast } = useToast();
const { theme, toggle: toggleTheme } = useTheme();

const orders = ref<Order[]>(INITIAL_ORDERS.map((order) => ({ ...order })));
const search = ref('');
const statusFilter = ref<string>('all');
const sortBy = ref<string>('newest');
const currentPage = ref(1);
const selectedIds = ref<string[]>([]);

const statusOptions = [
  { label: 'All Status', value: 'all' },
  ...ORDER_STATUSES.map((status) => ({ label: status, value: status }))
];

const formStatusOptions = ORDER_STATUSES.map((status) => ({ label: status, value: status }));

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Amount: high to low', value: 'amount-desc' },
  { label: 'Amount: low to high', value: 'amount-asc' }
];

const tabItems = [
  { label: 'All', value: 'all', icon: 'list' },
  { label: 'Paid', value: 'Paid', icon: 'check-circle' },
  { label: 'Pending', value: 'Pending', icon: 'clock' },
  { label: 'Shipped', value: 'Shipped', icon: 'truck' },
  { label: 'Failed', value: 'Failed', icon: 'x-circle' }
];

const filtered = computed<Order[]>(() => {
  const query = search.value.trim().toLowerCase();
  const list = orders.value.filter((order) => {
    if (statusFilter.value !== 'all' && order.status !== statusFilter.value) return false;
    if (!query) return true;
    return (
      order.customer.toLowerCase().includes(query) ||
      order.product.toLowerCase().includes(query) ||
      order.id.toLowerCase().includes(query) ||
      `#${order.id}`.toLowerCase().includes(query)
    );
  });

  return [...list].sort((a, b) => {
    if (sortBy.value === 'amount-desc') return b.amount - a.amount || b.id.localeCompare(a.id);
    if (sortBy.value === 'amount-asc') return a.amount - b.amount || b.id.localeCompare(a.id);
    return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
  });
});

const stats = computed(() => {
  const list = filtered.value;
  const revenue = list.reduce((total, order) => total + order.amount, 0);
  return {
    revenue,
    count: list.length,
    paid: list.filter((order) => order.status === 'Paid').length,
    pending: list.filter((order) => order.status === 'Pending').length
  };
});

const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / PAGE_SIZE)));
const pagedOrders = computed(() =>
  filtered.value.slice((currentPage.value - 1) * PAGE_SIZE, currentPage.value * PAGE_SIZE)
);

const rangeStart = computed(() =>
  filtered.value.length === 0 ? 0 : (currentPage.value - 1) * PAGE_SIZE + 1
);
const rangeEnd = computed(() => Math.min(currentPage.value * PAGE_SIZE, filtered.value.length));
const footerSummary = computed(() => {
  if (filtered.value.length === 0) return 'No orders to show';
  return `Showing ${rangeStart.value}-${rangeEnd.value} of ${filtered.value.length} orders`;
});

watch(pageCount, (count) => {
  if (currentPage.value > count) currentPage.value = count;
});

watch([search, statusFilter], () => {
  currentPage.value = 1;
  selectedIds.value = [];
});

watch(sortBy, () => {
  currentPage.value = 1;
});

/* ---- Selection ------------------------------------------------------------ */
const filteredIds = computed(() => filtered.value.map((order) => order.id));

const allSelected = computed<boolean>({
  get: () => filteredIds.value.length > 0 && filteredIds.value.every((id) => selectedIds.value.includes(id)),
  set: (checked: boolean) => {
    if (checked) {
      const merged = new Set([...selectedIds.value, ...filteredIds.value]);
      selectedIds.value = Array.from(merged);
    } else {
      const remove = new Set(filteredIds.value);
      selectedIds.value = selectedIds.value.filter((id) => !remove.has(id));
    }
  }
});

const isIndeterminate = computed(
  () =>
    filteredIds.value.some((id) => selectedIds.value.includes(id)) &&
    !filteredIds.value.every((id) => selectedIds.value.includes(id))
);

function isSelected(id: string): boolean {
  return selectedIds.value.includes(id);
}

function toggleSelect(id: string, checked: boolean): void {
  if (checked) {
    if (!selectedIds.value.includes(id)) selectedIds.value = [...selectedIds.value, id];
  } else {
    selectedIds.value = selectedIds.value.filter((item) => item !== id);
  }
}

/* ---- Create / edit form --------------------------------------------------- */
interface OrderForm {
  customer: string;
  product: string;
  amount: string;
  status: string;
  receipt: boolean;
}

const formOpen = ref(false);
const editingId = ref<string | null>(null);
const form = reactive<OrderForm>({
  customer: '',
  product: '',
  amount: '',
  status: 'Pending',
  receipt: true
});
const errors = reactive({ customer: '', product: '', amount: '' });
const isEditing = computed(() => editingId.value !== null);

watch(
  () => [form.customer, form.product, form.amount],
  () => {
    if (form.customer.trim()) errors.customer = '';
    if (form.product.trim()) errors.product = '';
    const amount = Number(form.amount);
    if (form.amount.trim() && Number.isFinite(amount) && amount > 0) errors.amount = '';
  }
);

function clearErrors(): void {
  errors.customer = '';
  errors.product = '';
  errors.amount = '';
}

function openCreate(): void {
  editingId.value = null;
  Object.assign(form, { customer: '', product: '', amount: '', status: 'Pending', receipt: true });
  clearErrors();
  formOpen.value = true;
}

function openEdit(order: Order): void {
  editingId.value = order.id;
  Object.assign(form, {
    customer: order.customer,
    product: order.product,
    amount: order.amount.toFixed(2),
    status: order.status,
    receipt: Boolean(order.receipt)
  });
  clearErrors();
  formOpen.value = true;
}

function validateForm(): boolean {
  errors.customer = form.customer.trim() ? '' : 'Customer name is required';
  errors.product = form.product.trim() ? '' : 'Product is required';
  const amount = Number(form.amount);
  if (!form.amount.trim()) errors.amount = 'Amount is required';
  else if (!Number.isFinite(amount) || amount <= 0) errors.amount = 'Enter an amount greater than 0';
  else errors.amount = '';
  return !errors.customer && !errors.product && !errors.amount;
}

function nextOrderId(): string {
  const highest = orders.value.reduce((max, order) => {
    const numeric = Number(order.id.replace(/\D/g, ''));
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 0);
  return `ORD-${highest + 1}`;
}

function saveForm(): void {
  if (!validateForm()) return;

  const customer = form.customer.trim();
  const product = form.product.trim();
  const amount = Math.round(Number(form.amount) * 100) / 100;
  const status = (ORDER_STATUSES.includes(form.status as OrderStatus) ? form.status : 'Pending') as OrderStatus;

  if (editingId.value) {
    const id = editingId.value;
    orders.value = orders.value.map((order) =>
      order.id === id ? { ...order, customer, product, amount, status, receipt: form.receipt } : order
    );
    formOpen.value = false;
    toast(`Order #${id} updated`, { type: 'success', icon: 'check-circle' });
    return;
  }

  const id = nextOrderId();
  const created: Order = { id, customer, product, amount, status, date: todayIso(), receipt: form.receipt };
  orders.value = [created, ...orders.value];
  search.value = '';
  statusFilter.value = 'all';
  sortBy.value = 'newest';
  currentPage.value = 1;
  formOpen.value = false;
  toast(
    form.receipt ? `Order #${id} created and receipt sent` : `Order #${id} created`,
    { type: 'success', icon: 'check-circle' }
  );
}

/* ---- Delete --------------------------------------------------------------- */
const deleteOpen = ref(false);
const deleteMode = ref<'single' | 'bulk'>('single');
const deleteTarget = ref<Order | null>(null);

const deleteTitle = computed(() =>
  deleteMode.value === 'bulk' ? 'Delete selected orders' : 'Delete order'
);
const deleteMessage = computed(() => {
  if (deleteMode.value === 'bulk') {
    const count = selectedIds.value.length;
    return `Remove ${count} selected order${count === 1 ? '' : 's'}?`;
  }
  const order = deleteTarget.value;
  return order ? `Remove order #${order.id} for ${order.customer}?` : '';
});

function askDelete(order: Order): void {
  deleteTarget.value = order;
  deleteMode.value = 'single';
  deleteOpen.value = true;
}

function askBulkDelete(): void {
  if (selectedIds.value.length === 0) return;
  deleteTarget.value = null;
  deleteMode.value = 'bulk';
  deleteOpen.value = true;
}

function confirmDelete(): void {
  if (deleteMode.value === 'bulk') {
    const ids = new Set(selectedIds.value);
    const count = orders.value.filter((order) => ids.has(order.id)).length;
    orders.value = orders.value.filter((order) => !ids.has(order.id));
    selectedIds.value = [];
    deleteOpen.value = false;
    toast(`${count} order${count === 1 ? '' : 's'} deleted`, { type: 'neutral', icon: 'trash' });
    return;
  }

  const target = deleteTarget.value;
  if (!target) return;
  orders.value = orders.value.filter((order) => order.id !== target.id);
  selectedIds.value = selectedIds.value.filter((id) => id !== target.id);
  deleteTarget.value = null;
  deleteOpen.value = false;
  toast(`Order #${target.id} deleted`, { type: 'neutral', icon: 'trash' });
}

/* ---- Misc actions --------------------------------------------------------- */
function exportOrders(): void {
  const count = filtered.value.length;
  if (count === 0) {
    toast('Nothing to export for the current filters', { type: 'warning', icon: 'alert-triangle' });
    return;
  }
  toast(`Exported ${count} order${count === 1 ? '' : 's'} to CSV`, { type: 'success', icon: 'download' });
}

function resetFilters(): void {
  search.value = '';
  statusFilter.value = 'all';
  sortBy.value = 'newest';
}

const productPlaceholder = `e.g. ${PRODUCTS[0]}`;
</script>

<template>
  <div class="spui-stack">
    <header class="spui-page-header">
      <div>
        <h1 class="spui-page-title">Orders</h1>
        <p class="page-subtitle">Search, filter and manage orders. Every change is applied to the workspace immediately.</p>
      </div>
      <div id="overview-actions" class="spui-page-actions">
        <SpButton
          variant="white"
          size="md"
          :icon="theme === 'dark' ? 'sun' : 'moon'"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? 'Light' : 'Dark' }}
        </SpButton>
        <SpButton variant="white" size="md" icon="download" @click="exportOrders">Export</SpButton>
        <SpButton size="md" icon="plus" @click="openCreate">New Order</SpButton>
      </div>
    </header>

    <section id="overview" aria-label="Key metrics">
      <SpCard class="spui-stat-strip">
        <div class="spui-stat">
          <div>
            <div class="spui-stat__value">{{ formatCurrency(stats.revenue) }}</div>
            <div class="spui-stat__label">Total Revenue</div>
          </div>
          <span class="spui-stat__icon"><SpIcon name="dollar" :size="24" /></span>
        </div>
        <div class="spui-stat">
          <div>
            <div class="spui-stat__value">{{ stats.count }}</div>
            <div class="spui-stat__label">Orders</div>
          </div>
          <span class="spui-stat__icon"><SpIcon name="shopping-cart" :size="24" /></span>
        </div>
        <div class="spui-stat">
          <div>
            <div class="spui-stat__value">{{ stats.paid }}</div>
            <div class="spui-stat__label">Paid</div>
          </div>
          <span class="spui-stat__icon"><SpIcon name="check-circle" :size="24" /></span>
        </div>
        <div class="spui-stat">
          <div>
            <div class="spui-stat__value">{{ stats.pending }}</div>
            <div class="spui-stat__label">Pending</div>
          </div>
          <span class="spui-stat__icon"><SpIcon name="clock" :size="24" /></span>
        </div>
      </SpCard>
    </section>

    <section id="orders-list" class="spui-card" aria-labelledby="orders-table-title">
      <h2 id="orders-table-title" class="spui-sr-only">Order list</h2>

      <div class="spui-toolbar orders-toolbar">
        <SpSelect
          v-model="statusFilter"
          :options="statusOptions"
          aria-label="Filter by status"
        />
        <SpInput
          v-model="search"
          icon="search"
          placeholder="Search orders..."
          aria-label="Search orders by customer, product or order ID"
        />
        <span class="spui-toolbar__spacer" />
        <SpSelect v-model="sortBy" :options="sortOptions" aria-label="Sort orders" />
        <SpCheckbox v-model="allSelected" :indeterminate="isIndeterminate" label="Select all" />
        <SpButton
          variant="destructive-secondary"
          size="sm"
          icon="trash"
          :disabled="selectedIds.length === 0"
          @click="askBulkDelete"
        >
          Delete selected<span v-if="selectedIds.length > 0"> ({{ selectedIds.length }})</span>
        </SpButton>
      </div>

      <SpTabs v-model="statusFilter" :items="tabItems" aria-label="Filter orders by status" />

      <div class="spui-table-wrap orders-table-wrap">
        <table class="spui-table spui-table--hover">
          <thead>
            <tr>
              <th class="spui-check-cell">
                <SpCheckbox
                  v-model="allSelected"
                  :indeterminate="isIndeterminate"
                  aria-label="Select all orders"
                />
              </th>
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
            <tr v-for="order in pagedOrders" :key="order.id">
              <td class="spui-check-cell">
                <SpCheckbox
                  :model-value="isSelected(order.id)"
                  :aria-label="`Select order ${order.id}`"
                  @update:model-value="toggleSelect(order.id, $event)"
                />
              </td>
              <td><span class="spui-fw-500">#{{ order.id }}</span></td>
              <td>
                <span class="spui-table__cell-media">
                  <SpAvatar :name="order.customer" :size="36" :tone="avatarTone(order.customer)" />
                  <span>{{ order.customer }}</span>
                </span>
              </td>
              <td><SpTag size="sm">{{ order.product }}</SpTag></td>
              <td>{{ formatDate(order.date) }}</td>
              <td class="spui-fw-500">{{ formatCurrency(order.amount) }}</td>
              <td>
                <SpBadge :tone="statusTone(order.status)">{{ order.status }}</SpBadge>
              </td>
              <td>
                <div class="row-actions">
                  <SpButton
                    variant="ghost"
                    size="sm"
                    icon-only
                    icon="edit"
                    :aria-label="`Edit order ${order.id}`"
                    data-spui-tooltip="Edit order"
                    @click="openEdit(order)"
                  />
                  <SpButton
                    variant="ghost"
                    size="sm"
                    icon-only
                    icon="trash"
                    :aria-label="`Delete order ${order.id}`"
                    data-spui-tooltip="Delete order"
                    @click="askDelete(order)"
                  />
                </div>
              </td>
            </tr>
            <tr v-if="pagedOrders.length === 0">
              <td colspan="8">
                <div class="spui-empty">
                  <span class="empty-icon"><SpIcon name="search" :size="28" /></span>
                  <div class="spui-empty__title">No orders found</div>
                  <div class="spui-empty__text">
                    No orders match the current search and status filters. Adjust the filters or create a new order.
                  </div>
                  <SpButton variant="secondary" size="sm" icon="refresh" @click="resetFilters">
                    Clear filters
                  </SpButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="spui-table-footer">
        <SpPagination v-model:page="currentPage" :page-count="pageCount" />
        <span>{{ footerSummary }}</span>
      </div>
    </section>

    <SpModal
      v-model:open="formOpen"
      :title="isEditing ? `Edit order #${editingId}` : 'New order'"
      :size="620"
      @close="clearErrors"
    >
      <form id="order-form" class="spui-form-grid" novalidate @submit.prevent="saveForm">
        <SpInput
          v-model="form.customer"
          class="spui-span-2"
          label="Customer"
          placeholder="e.g. Jessica Smith"
          :error="errors.customer"
        />
        <SpInput
          v-model="form.product"
          class="spui-span-2"
          label="Product"
          :placeholder="productPlaceholder"
          :error="errors.product"
        />
        <SpInput
          v-model="form.amount"
          label="Amount"
          placeholder="0.00"
          hint="US dollars"
          :error="errors.amount"
        />
        <SpSelect v-model="form.status" label="Status" :options="formStatusOptions" />
        <div class="spui-span-2 form-switch-row">
          <SpSwitch v-model="form.receipt" label="Send receipt email to the customer" />
          <span class="form-switch-hint">
            {{ form.receipt ? 'A receipt will be queued when the order is saved.' : 'No receipt will be sent.' }}
          </span>
        </div>
        <button type="submit" class="spui-sr-only" tabindex="-1" aria-hidden="true">Save order</button>
      </form>
      <template #footer>
        <SpButton variant="white" size="md" @click="formOpen = false">Cancel</SpButton>
        <SpButton type="submit" form="order-form" size="md" icon="save">
          {{ isEditing ? 'Save changes' : 'Create order' }}
        </SpButton>
      </template>
    </SpModal>

    <SpModal v-model:open="deleteOpen" :title="deleteTitle" :size="460" @close="deleteTarget = null">
      <p class="confirm-text">{{ deleteMessage }}</p>
      <SpAlert tone="danger" light>
        Deleted orders are removed from this workspace and cannot be restored.
      </SpAlert>
      <template #footer>
        <SpButton variant="white" size="md" @click="deleteOpen = false">Cancel</SpButton>
        <SpButton variant="destructive" size="md" icon="trash" @click="confirmDelete">
          {{ deleteMode === 'bulk' ? 'Delete orders' : 'Delete order' }}
        </SpButton>
      </template>
    </SpModal>
  </div>
</template>
