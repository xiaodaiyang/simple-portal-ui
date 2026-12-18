import { SpIcon } from '@simple-portal-ui/react';
import type { View } from '../theme';

export interface SidebarProps {
  view: View;
  orderCount: number;
  sidebarOpen: boolean;
  onViewChange: (view: View) => void;
  onCloseSidebar: () => void;
}

export function Sidebar({
  view,
  orderCount,
  sidebarOpen,
  onViewChange,
  onCloseSidebar
}: SidebarProps) {
  return (
    <aside
      id="app-sidebar"
      className={sidebarOpen ? 'spui-sidebar is-open' : 'spui-sidebar'}
      aria-label="Sidebar"
    >
      <nav className="spui-sidebar__nav" aria-label="Primary navigation">
        <div className="spui-sidebar__label">Workspace</div>
        <button
          type="button"
          className={view === 'orders' ? 'spui-nav-item is-active' : 'spui-nav-item'}
          aria-current={view === 'orders' ? 'page' : undefined}
          onClick={() => onViewChange('orders')}
        >
          <SpIcon name="list" size={22} />
          <span>Orders</span>
          <span className="spui-nav-item__badge">{orderCount}</span>
        </button>
        <button
          type="button"
          className={view === 'gallery' ? 'spui-nav-item is-active' : 'spui-nav-item'}
          aria-current={view === 'gallery' ? 'page' : undefined}
          onClick={() => onViewChange('gallery')}
        >
          <SpIcon name="layers" size={22} />
          <span>Component gallery</span>
        </button>

        <div className="spui-sidebar__label">On this page</div>
        {view === 'orders' ? (
          <>
            <a className="spui-nav-item" href="#order-stats" onClick={onCloseSidebar}>
              <SpIcon name="bar-chart" size={22} />
              <span>Stat cards</span>
            </a>
            <a className="spui-nav-item" href="#orders-table" onClick={onCloseSidebar}>
              <SpIcon name="receipt" size={22} />
              <span>Orders table</span>
            </a>
          </>
        ) : (
          <>
            <a className="spui-nav-item" href="#gallery-controls" onClick={onCloseSidebar}>
              <SpIcon name="settings-sliders" size={22} />
              <span>Form controls</span>
            </a>
            <a className="spui-nav-item" href="#gallery-feedback" onClick={onCloseSidebar}>
              <SpIcon name="bell" size={22} />
              <span>Feedback</span>
            </a>
            <a className="spui-nav-item" href="#gallery-data" onClick={onCloseSidebar}>
              <SpIcon name="grid" size={22} />
              <span>Data display</span>
            </a>
          </>
        )}
      </nav>

      <div className="spui-sidebar__banner">
        <div className="spui-sidebar__banner-title">React binding</div>
        <div className="spui-sidebar__banner-text">Typed components on the shared design tokens</div>
        <button
          type="button"
          className="spui-btn spui-btn--white spui-btn--sm"
          onClick={() => onViewChange(view === 'orders' ? 'gallery' : 'orders')}
        >
          {view === 'orders' ? 'Open gallery' : 'Back to orders'}
        </button>
      </div>
    </aside>
  );
}
