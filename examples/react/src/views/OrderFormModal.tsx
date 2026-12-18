import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ORDER_STATUSES } from '../data';
import type { Order, OrderDraft, OrderStatus } from '../data';
import { SpButton, SpInput, SpModal, SpSelect, SpSwitch } from '@simple-portal-ui/react';

export interface OrderFormModalProps {
  open: boolean;
  order: Order | null;
  onClose: () => void;
  onSave: (draft: OrderDraft) => void;
}

interface FormErrors {
  customer?: string;
  product?: string;
  amount?: string;
}

const FORM_ID = 'order-editor-form';

export function OrderFormModal({ open, order, onClose, onSave }: OrderFormModalProps) {
  const [customer, setCustomer] = useState('');
  const [product, setProduct] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<OrderStatus>('Pending');
  const [sendReceipt, setSendReceipt] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!open) return;
    setCustomer(order?.customer ?? '');
    setProduct(order?.product ?? '');
    setAmount(order ? order.amount.toFixed(2) : '');
    setStatus(order?.status ?? 'Pending');
    setSendReceipt(order ? false : true);
    setErrors({});
  }, [open, order]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (customer.trim().length < 2) {
      next.customer = 'Enter the customer name (at least 2 characters).';
    }
    if (product.trim().length < 2) {
      next.product = 'Enter the product name (at least 2 characters).';
    }
    const parsed = Number(amount);
    if (amount.trim() === '') {
      next.amount = 'Enter the order amount.';
    } else if (!Number.isFinite(parsed) || parsed <= 0) {
      next.amount = 'Enter an amount greater than 0.';
    } else if (parsed > 1000000) {
      next.amount = 'Amount must be 1,000,000 or less.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      customer: customer.trim(),
      product: product.trim(),
      amount: Math.round(Number(amount) * 100) / 100,
      status,
      sendReceipt
    });
  };

  const isEdit = order !== null;

  return (
    <SpModal
      open={open}
      size={620}
      title={isEdit ? `Edit Order #${order.id}` : 'New Order'}
      subtitle={isEdit ? 'Update the order details and save your changes.' : 'Add a new order to the workspace.'}
      onClose={onClose}
      footer={
        <>
          <SpButton variant="ghost" size="md" onClick={onClose}>
            Cancel
          </SpButton>
          <SpButton type="submit" form={FORM_ID} size="md" icon="save">
            {isEdit ? 'Save Changes' : 'Create Order'}
          </SpButton>
        </>
      }
    >
      <form id={FORM_ID} className="spui-form-grid" noValidate onSubmit={handleSubmit}>
        <SpInput
          label="Customer"
          placeholder="e.g. Jessica Smith"
          value={customer}
          autoComplete="off"
          error={errors.customer}
          onChange={(event) => {
            setCustomer(event.target.value);
            if (errors.customer) setErrors((prev) => ({ ...prev, customer: undefined }));
          }}
        />
        <SpInput
          label="Product"
          placeholder="e.g. Men Grey Hoodie"
          value={product}
          autoComplete="off"
          error={errors.product}
          onChange={(event) => {
            setProduct(event.target.value);
            if (errors.product) setErrors((prev) => ({ ...prev, product: undefined }));
          }}
        />
        <SpInput
          label="Amount"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          error={errors.amount}
          onChange={(event) => {
            setAmount(event.target.value);
            if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
          }}
        />
        <SpSelect
          label="Status"
          options={ORDER_STATUSES}
          value={status}
          onChange={(value) => setStatus(value as OrderStatus)}
        />
        <div className="spui-span-full">
          <SpSwitch label="Send receipt to customer" checked={sendReceipt} onChange={setSendReceipt} />
        </div>
      </form>
    </SpModal>
  );
}
