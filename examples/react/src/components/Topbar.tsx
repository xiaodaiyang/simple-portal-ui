import { SpAvatar, SpIcon, useToast } from '@simple-portal-ui/react';

export interface TopbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onBrandClick: () => void;
}

export function Topbar({ sidebarOpen, onToggleSidebar, onBrandClick }: TopbarProps) {
  const { toast } = useToast();

  return (
    <header className="spui-topbar">
      <button
        className="spui-topbar__icon-btn spui-topbar__toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={sidebarOpen}
        aria-controls="app-sidebar"
        onClick={onToggleSidebar}
      >
        <SpIcon name="menu" size={24} />
      </button>
      <a
        className="spui-topbar__brand"
        href="#top"
        onClick={(event) => {
          event.preventDefault();
          onBrandClick();
        }}
      >
        <span>Simple Portal</span>
      </a>
      <div className="spui-topbar__actions">
        <button
          className="spui-topbar__icon-btn"
          type="button"
          aria-label="Messages"
          onClick={() => toast('You are all caught up. No unread messages.', { type: 'neutral' })}
        >
          <SpIcon name="message" size={22} />
        </button>
        <button
          className="spui-topbar__icon-btn"
          type="button"
          aria-label="Notifications, 5 unread"
          onClick={() => toast('Order #ORD-7840 is waiting for payment confirmation.', { type: 'neutral' })}
        >
          <SpIcon name="bell" size={22} />
          <span
            className="spui-counter spui-count-dot"
            style={{ minWidth: 18, height: 18, fontSize: 10, padding: '0 4px' }}
            aria-hidden="true"
          >
            5
          </span>
        </button>
        <button
          className="spui-topbar__user"
          type="button"
          aria-label="Account menu"
          onClick={() => toast("Signed in as X'eriya Ponald.", { type: 'neutral' })}
        >
          <SpAvatar name="X'eriya Ponald" size={36} tone="purple" />
          <span className="spui-topbar__user-name">X'eriya Ponald</span>
          <SpIcon name="chevron-down" size={18} />
        </button>
      </div>
    </header>
  );
}
