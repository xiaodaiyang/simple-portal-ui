import { SpButton, SpIcon, SpModal } from '@simple-portal-ui/react';

export interface DeleteOrderModalProps {
  ids: string[] | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteOrderModal({ ids, onCancel, onConfirm }: DeleteOrderModalProps) {
  const open = ids !== null && ids.length > 0;
  const count = ids?.length ?? 0;
  const isBulk = count > 1;
  const heading = isBulk
    ? `${count} orders will be removed.`
    : `Order #${ids?.[0] ?? ''} will be removed.`;

  return (
    <SpModal
      open={open}
      size={480}
      title={isBulk ? 'Delete selected orders?' : 'Delete order?'}
      onClose={onCancel}
      footer={
        <>
          <SpButton variant="ghost" size="md" onClick={onCancel}>
            Cancel
          </SpButton>
          <SpButton variant="destructive" size="md" icon="trash" onClick={onConfirm}>
            Delete
          </SpButton>
        </>
      }
    >
      <div className="spui-d-flex spui-gap-4" style={{ alignItems: 'flex-start' }}>
        <span className="spui-modal__icon spui-modal__icon--danger">
          <SpIcon name="trash" size={28} />
        </span>
        <div>
          <p className="spui-fw-500 spui-text-heading">{heading}</p>
          <p className="spui-text-muted spui-mt-2">
            This action cannot be undone. The selected order data will be permanently removed from
            this workspace.
          </p>
        </div>
      </div>
    </SpModal>
  );
}
