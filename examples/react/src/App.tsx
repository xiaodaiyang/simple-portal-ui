import { useEffect, useState } from 'react';
import type { Order } from './data';
import { SEED_ORDERS } from './data';
import { applyTheme, readStoredTheme } from './theme';
import type { Theme, View } from './theme';
import { Topbar } from './components/Topbar';
import { Sidebar } from './components/Sidebar';
import { OrdersView } from './views/OrdersView';
import { GalleryView } from './views/GalleryView';

export default function App() {
  const [view, setView] = useState<View>('orders');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(() => SEED_ORDERS.map((order) => ({ ...order })));
  const [theme, setTheme] = useState<Theme>(() => readStoredTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  const changeView = (next: View) => {
    setView(next);
    setSidebarOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  };

  return (
    <div id="top" className="app-root">
      <Topbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        onBrandClick={() => changeView('orders')}
      />
      <div className="spui-shell">
        <Sidebar
          view={view}
          orderCount={orders.length}
          sidebarOpen={sidebarOpen}
          onViewChange={changeView}
          onCloseSidebar={() => setSidebarOpen(false)}
        />
        <main className="spui-main">
          {view === 'orders' ? (
            <OrdersView orders={orders} setOrders={setOrders} theme={theme} onToggleTheme={toggleTheme} />
          ) : (
            <GalleryView theme={theme} onToggleTheme={toggleTheme} />
          )}
        </main>
      </div>
    </div>
  );
}
