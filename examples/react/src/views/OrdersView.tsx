import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  SpAvatar,
  SpBadge,
  SpButton,
  SpCard,
  SpCheckbox,
  SpIcon,
  SpInput,
  SpPagination,
  SpSelect,
  SpTabs,
  SpTag,
  useToast
} from '@simple-portal-ui/react';
import type { SelectOption, SpTabItem } from '@simple-portal-ui/react';
import {
  STATUS_FILTERS,
  STATUS_TONES,
  avatarToneFor,
  formatCurrency,
  formatDate,
  nextOrderId,
  productTone,
  todayIso
} from '../data';
import type { Order, OrderDraft, SortKey, StatusFilter } from '../data';
import type { Theme } from '../theme';
import { OrderFormModal } from './OrderFormModal';
import { DeleteOrderModal } from './DeleteOrderModal';

const PAGE_SIZE = 5;
const EXPORT_DELAY = 700;

const STATUS_OPTIONS: SelectOption[] = [
  { label: 'All Status', value: 'All' },
  { label: 'Paid', value: 'Paid' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Shipped', value: 'Shipped' },
  { label: 'Failed', value: 'Failed' }
];

const SORT_OPTIONS: SelectOption[] = [
  { label: 'Newest', value: 'newest' },
  { label: 'Amount: high to low', value: 'amount-desc' },
  { label: 'Amount: low to high', value: 'amount-asc' }
];

const TAB_ITEMS: SpTabItem[] = STATUS_FILTERS.map((status) => ({ label: status, value: status }));

export interface OrdersViewProps {
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
  theme: Theme;
  onToggleTheme: () => void;
}

export function OrdersView({ orders, setOrders, theme, onToggleTheme }: OrdersViewProps) {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('All');
  const [sort, setSort] = useState<SortKey>('newest');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [formState, setFormState] = useState<{ open: boolean; order: Order | null }>({
    open: false,
    order: null
  });
  const [deleteTarget, setDeleteTarget] = useState<string[] | null>(null);
  const [exporting, setExporting] = useState(false);
  const exportTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = orders.filter((order) => {
      if (status !== 'All' && order.status !== status) return false;
      if (!query) return true;
      return (
        order.customer.toLowerCase().includes(query) ||
        order.product.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'amount-desc') {
        return b.amount - a.amount || b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      }
      if (sort === 'amount-asc') {
        return a.amount - b.amount || b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      }
      return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
    });
  }, [orders, search, status, sort]);

  const stats = useMemo(() => {
    let revenue = 0;
    let paid = 0;
    let pending = 0;
    for (const order of filteredOrders) {
      revenue += order.amount;
      if (order.status === 'Paid') paid += 1;
      if (order.status === 'Pending') pending += 1;
    }
    return { revenue, orderCount: filteredOrders.length, paid, pending };
  }, [filteredOrders]);

  const pageCount = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageOrders = filteredOrders.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const rangeStart = filteredOrders.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filteredOrders.length);

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  useEffect(
    () => () => {
      if (exportTimer.current !== null) clearTimeout(exportTimer.current);
    },
    []
  );

  const selectedOnPage = pageOrders.filter((order) => selectedIds.has(order.id)).length;
  const allOnPageSelected = pageOrders.length > 0 && selectedOnPage === pageOrders.length;
  const someOnPageSelected = selectedOnPage > 0 && !allOnPageSelected;

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
    setSelectedIds(new Set());
  };

  const handleStatus = (value: string) => {
    if (!STATUS_FILTERS.includes(value as StatusFilter)) return;
    setStatus(value as StatusFilter);
    setPage(1);
    setSelectedIds(new Set());
  };

  const handleSort = (value: string) => {
    if (value !== 'newest' && value !== 'amount-desc' && value !== 'amount-asc') return;
    setSort(value);
    setPage(1);
  };

  const resetFilters = () => {
    setSearch('');
    setStatus('All');
    setSort('newest');
    setPage(1);
    setSelectedIds(new Set());
  };

  const toggleAllOnPage = (checked: boolean) => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      for (const order of pageOrders) {
        if (checked) next.add(order.id);
        else next.delete(order.id);
      }
      return next;
    });
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const openCreate = () => setFormState({ open: true, order: null });
  const openEdit = (order: Order) => setFormState({ open: true, order });
  const closeForm = () => setFormState({ open: false, order: null });

  const handleSave = (draft: OrderDraft) => {
    const editing = formState.order;
    if (editing) {
      setOrders((previous) =>
        previous.map((order) =>
          order.id === editing.id
            ? {
                ...order,
                customer: draft.customer,
                product: draft.product,
                amount: draft.amount,
                status: draft.status
              }
            : order
        )
      );
      toast(`Order #${editing.id} updated.`, { type: 'success' });
    } else {
      const id = nextOrderId(orders);
      setOrders((previous) => [
        {
          id,
          customer: draft.customer,
          product: draft.product,
          date: todayIso(),
          amount: draft.amount,
          status: draft.status
        },
        ...previous
      ]);
      setSearch('');
      setStatus('All');
      setSort('newest');
      setPage(1);
      setSelectedIds(new Set());
      toast(`Order #${id} created.`, { type: 'success' });
    }

    if (draft.sendReceipt) {
      toast(`Receipt sent to ${draft.customer}.`, { type: 'neutral' });
    }
    closeForm();
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const ids = deleteTarget;
    const idSet = new Set(ids);
    const single = ids.length === 1 ? orders.find((order) => order.id === ids[0]) : undefined;

    setOrders((previous) => previous.filter((order) => !idSet.has(order.id)));
    setSelectedIds((previous) => {
      const next = new Set(previous);
      ids.forEach((id) => next.delete(id));
      return next;
    });
    setDeleteTarget(null);
    toast(
      single
        ? `Order #${single.id} deleted.`
        : `${ids.length} order${ids.length === 1 ? '' : 's'} deleted.`,
      { type: 'success' }
    );
  };

  const handleExport = () => {
    if (exporting) return;
    if (filteredOrders.length === 0) {
      toast('There are no orders to export.', { type: 'neutral' });
      return;
    }
    const count = filteredOrders.length;
    setExporting(true);
    exportTimer.current = setTimeout(() => {
      exportTimer.current = null;
      setExporting(false);
      toast(`Exported ${count} order${count === 1 ? '' : 's'} to orders.csv.`, { type: 'success' });
    }, EXPORT_DELAY);
  };

  return (
    <>
      <header className="spui-page-header">
        <div>
          <h1 className="spui-page-title">Orders</h1>
          <p className="spui-text-muted spui-mt-2">
            Track payments, update statuses and manage the order pipeline.
          </p>
        </div>
        <div className="spui-page-actions">
          <SpButton
            variant="white"
            size="md"
            icon={theme === 'dark' ? 'sun' : 'moon'}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </SpButton>
          <SpButton
            variant="white"
            size="md"
            icon="download"
            loading={exporting}
            onClick={handleExport}
          >
            Export
          </SpButton>
          <SpButton size="md" icon="plus" onClick={openCreate}>
            New Order
          </SpButton>
        </div>
      </header>

      <div className="spui-stack">
        <SpCard id="order-stats" className="spui-stat-strip app-section" aria-label="Order metrics">
          <div className="spui-stat">
            <div>
              <div className="spui-stat__value">{formatCurrency(stats.revenue)}</div>
              <div className="spui-stat__label">Total Revenue</div>
            </div>
            <span className="spui-stat__icon">
              <SpIcon name="dollar" size={24} />
            </span>
          </div>
          <div className="spui-stat">
            <div>
              <div className="spui-stat__value">{stats.orderCount}</div>
              <div className="spui-stat__label">Orders</div>
            </div>
            <span className="spui-stat__icon">
              <SpIcon name="shopping-cart" size={24} />
            </span>
          </div>
          <div className="spui-stat">
            <div>
              <div className="spui-stat__value">{stats.paid}</div>
              <div className="spui-stat__label">Paid</div>
            </div>
            <span className="spui-stat__icon">
              <SpIcon name="check-circle" size={24} />
            </span>
          </div>
          <div className="spui-stat">
            <div>
              <div className="spui-stat__value">{stats.pending}</div>
              <div className="spui-stat__label">Pending</div>
            </div>
            <span className="spui-stat__icon">
              <SpIcon name="clock" size={24} />
            </span>
          </div>
        </SpCard>

        <SpCard id="orders-table" className="orders-panel app-section">
          <SpTabs
            items={TAB_ITEMS}
            value={status}
            onChange={handleStatus}
            ariaLabel="Filter orders by status"
          />

          <div className="orders-panel__body">
            <div className="spui-toolbar orders-toolbar">
              <SpInput
                type="search"
                icon="search"
                placeholder="Search orders..."
                aria-label="Search orders"
                value={search}
                onChange={(event) => handleSearch(event.target.value)}
              />
              <SpSelect
                options={STATUS_OPTIONS}
                value={status}
                onChange={handleStatus}
                ariaLabel="Filter by status"
              />
              <SpSelect
                options={SORT_OPTIONS}
                value={sort}
                onChange={handleSort}
                ariaLabel="Sort orders"
              />
              <span className="spui-toolbar__spacer" />
              <SpButton
                variant="destructive-secondary"
                size="md"
                icon="trash"
                disabled={selectedIds.size === 0}
                onClick={() => setDeleteTarget([...selectedIds])}
              >
                {selectedIds.size > 0 ? `Delete selected (${selectedIds.size})` : 'Delete selected'}
              </SpButton>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="spui-empty">
                <span className="spui-modal__icon" style={{ marginBottom: 16 }}>
                  <SpIcon name="search" size={28} />
                </span>
                <div className="spui-empty__title">No orders found</div>
                <div className="spui-empty__text">
                  No orders match your current search and filters. Adjust the filters or create a
                  new order to get started.
                </div>
                <div className="empty-actions">
                  <SpButton variant="white" size="md" onClick={resetFilters}>
                    Clear filters
                  </SpButton>
                  <SpButton size="md" icon="plus" onClick={openCreate}>
                    New Order
                  </SpButton>
                </div>
              </div>
            ) : (
              <>
                <div className="spui-table-wrap">
                  <table className="spui-table spui-table--hover">
                    <caption className="spui-sr-only">
                      Orders matching the current search, status filter and sort order
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col" className="spui-check-cell">
                          <SpCheckbox
                            aria-label="Select all orders on this page"
                            checked={allOnPageSelected}
                            indeterminate={someOnPageSelected}
                            onChange={toggleAllOnPage}
                          />
                        </th>
                        <th scope="col">Order</th>
                        <th scope="col">Customer</th>
                        <th scope="col">Product</th>
                        <th scope="col">Date</th>
                        <th scope="col">Amount</th>
                        <th scope="col">Status</th>
                        <th scope="col" className="spui-text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="spui-check-cell">
                            <SpCheckbox
                              aria-label={`Select order ${order.id}`}
                              checked={selectedIds.has(order.id)}
                              onChange={(checked) => toggleOne(order.id, checked)}
                            />
                          </td>
                          <td>
                            <span className="spui-fw-500">#{order.id}</span>
                          </td>
                          <td>
                            <div className="spui-table__cell-media">
                              <SpAvatar
                                name={order.customer}
                                size={36}
                                tone={avatarToneFor(order.customer)}
                              />
                              <span className="spui-fw-500">{order.customer}</span>
                            </div>
                          </td>
                          <td>
                            <SpTag tone={productTone(order.product)}>{order.product}</SpTag>
                          </td>
                          <td>{formatDate(order.date)}</td>
                          <td className="spui-fw-500">{formatCurrency(order.amount)}</td>
                          <td>
                            <SpBadge tone={STATUS_TONES[order.status]} dot>
                              {order.status}
                            </SpBadge>
                          </td>
                          <td className="spui-text-right">
                            <div className="row-actions">
                              <SpButton
                                variant="ghost"
                                size="sm"
                                iconOnly
                                icon="edit"
                                aria-label={`Edit order ${order.id}`}
                                onClick={() => openEdit(order)}
                              />
                              <SpButton
                                variant="ghost"
                                size="sm"
                                iconOnly
                                icon="trash"
                                className="row-actions__danger"
                                aria-label={`Delete order ${order.id}`}
                                onClick={() => setDeleteTarget([order.id])}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="spui-table-footer">
                  <span>
                    Showing {rangeStart}&ndash;{rangeEnd} of {filteredOrders.length} filtered order
                    {filteredOrders.length === 1 ? '' : 's'}
                  </span>
                  {pageCount > 1 && (
                    <SpPagination page={currentPage} pageCount={pageCount} onChange={setPage} />
                  )}
                </div>
              </>
            )}
          </div>
        </SpCard>
      </div>

      <OrderFormModal
        open={formState.open}
        order={formState.order}
        onClose={closeForm}
        onSave={handleSave}
      />
      <DeleteOrderModal
        ids={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
