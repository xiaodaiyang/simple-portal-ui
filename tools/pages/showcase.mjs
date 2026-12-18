// simple-portal-ui — Modals showcase and UI Cards showcase
import { appPage, pageHeader, icon, badge, avatar } from '../lib.mjs';
import { chartAttr } from './dashboards.mjs';

/* ============================================================================
   MODALS
   ============================================================================ */
export function modalsPage() {
  const demos = [
    { id: 'modalRegular', label: 'Regular Modal', icon: 'grid' },
    { id: 'modalDestructive', label: 'Destructive Modal', icon: 'trash' },
    { id: 'modalMessage', label: 'Message Modal', icon: 'message-square' },
    { id: 'modalSuccess', label: 'Success Modal', icon: 'check-circle' },
    { id: 'modalForm', label: 'Form Modal', icon: 'file-text' },
    { id: 'modalPromo', label: 'Promotional Modal', icon: 'gift' },
    { id: 'modalBlank', label: 'Blank Modal', icon: 'maximize' }
  ];

  const modals = `
  <!-- 1 · Regular -->
  <div class="spui-modal" id="modalRegular" role="dialog" aria-modal="true" aria-labelledby="modalRegularTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <div class="spui-modal__header"><h2 class="spui-modal__title" id="modalRegularTitle">Save Changes?</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
      <div class="spui-modal__body">You have unsaved changes to your store settings. Would you like to save them before leaving this page?</div>
      <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close data-spui-toast="Changes saved">Save Changes</button></div>
    </div>
  </div>

  <!-- 2 · Destructive -->
  <div class="spui-modal" id="modalDestructive" role="dialog" aria-modal="true" aria-labelledby="modalDestructiveTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <div class="spui-modal__header"><h2 class="spui-modal__title" id="modalDestructiveTitle">Delete Product</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
      <div class="spui-modal__body">Are you sure you want to delete this product? This action cannot be undone and will remove the product from all collections.</div>
      <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--destructive spui-btn--md" type="button" data-spui-modal-close data-spui-toast="Product deleted">Delete Product</button></div>
    </div>
  </div>

  <!-- 3 · Message -->
  <div class="spui-modal" id="modalMessage" role="dialog" aria-modal="true" aria-labelledby="modalMessageTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close" style="position:absolute;top:16px;right:16px">${icon('close', { size: 22 })}</button>
      <div class="spui-modal__hero" style="padding-bottom:0">
        <span class="spui-modal__icon">${icon('message', { size: 32 })}</span>
        <h2 class="spui-modal__title" id="modalMessageTitle">Message Sent Successfully</h2>
        <p class="spui-modal__subtitle">Your message has been delivered to the customer. You will get a notification when they reply.</p>
      </div>
      <div class="spui-modal__footer" style="justify-content:center;padding-bottom:28px"><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close>Got it</button></div>
    </div>
  </div>

  <!-- 4 · Success -->
  <div class="spui-modal" id="modalSuccess" role="dialog" aria-modal="true" aria-labelledby="modalSuccessTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close" style="position:absolute;top:16px;right:16px">${icon('close', { size: 22 })}</button>
      <div class="spui-modal__hero">
        <span class="spui-modal__icon spui-modal__icon--success">${icon('check-circle', { size: 32 })}</span>
        <h2 class="spui-modal__title" id="modalSuccessTitle">Order Completed Successfully</h2>
        <p class="spui-modal__subtitle">The order has been marked as paid and a receipt was emailed to the customer.</p>
      </div>
      <div class="spui-modal__body" style="padding-top:0">
        <div class="spui-note spui-note--success">${icon('receipt', { size: 22 })}<div><strong>Order #ORD-7841</strong> · $124.97 · Men Grey Hoodie × 1</div></div>
        <div class="spui-d-flex spui-gap-3 spui-justify-center spui-mt-6">
          <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-modal-close>Close</button>
          <button class="spui-btn spui-btn--md spui-btn--icon" type="button" data-spui-modal-close>${icon('printer', { size: 18 })}<span>Print Receipt</span></button>
        </div>
      </div>
    </div>
  </div>

  <!-- 5 · Form -->
  <div class="spui-modal" id="modalForm" role="dialog" aria-modal="true" aria-labelledby="modalFormTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <div class="spui-modal__header"><h2 class="spui-modal__title" id="modalFormTitle">Add New Category</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
      <div class="spui-modal__body">
        <div class="spui-form-stack">
          <label class="spui-field spui-field--lg"><span class="spui-field__label">Category Name</span><input class="spui-input spui-input--lg" type="text" placeholder="e.g. Women Clothes"></label>
          <div class="spui-field spui-field--lg"><span class="spui-field__label">Parent Category</span>
            <div class="spui-dropdown spui-w-100" style="width:100%"><button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-expanded="false"><span class="spui-dropdown__value is-placeholder">Select parent category</span>${icon('chevron-down', { size: 20 })}</button>
              <div class="spui-dropdown__menu">${['None', 'Men Clothes', 'Women Clothes', 'Accessories', 'Shoes'].map((o) => `<button type="button" class="spui-dropdown__item" data-value="${o}">${o}</button>`).join('')}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--md spui-btn--icon" type="button" data-spui-modal-close data-spui-toast="Category created">${icon('plus', { size: 18 })}<span>Create Category</span></button></div>
    </div>
  </div>

  <!-- 6 · Promotional -->
  <div class="spui-modal" id="modalPromo" role="dialog" aria-modal="true" aria-labelledby="modalPromoTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close" style="position:absolute;top:12px;right:12px;z-index:2;color:#fff;background:rgba(255,255,255,.16)">${icon('close', { size: 22 })}</button>
      <div class="spui-modal__promo">
        <div><h3 id="modalPromoTitle">Summer Sale is Live!</h3><p>Boost sales with a 25% storewide discount. Offer ends August 31.</p></div>
        <div style="width:96px;height:96px;border-radius:24px;background:rgba(255,255,255,.16);display:grid;place-items:center">${icon('gift', { size: 48, cls: '' })}</div>
      </div>
      <div class="spui-modal__footer" style="padding-top:20px"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Maybe later</button><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close data-spui-toast="Coupon SUMMER25 created" onclick="location.href='create-coupon.html'">Create Coupon</button></div>
    </div>
  </div>

  <!-- 7 · Blank -->
  <div class="spui-modal" id="modalBlank" role="dialog" aria-modal="true" aria-label="Blank modal">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <div class="spui-modal__body" style="padding:28px 28px 8px">
        <div class="spui-d-flex spui-items-center spui-gap-3"><span class="spui-modal__icon" style="width:48px;height:48px">${icon('info', { size: 24 })}</span><div><strong class="spui-text-heading" style="font-size:17px">Heads up!</strong><p class="spui-body-sm spui-text-muted">This is a blank modal — compose any layout you need inside it.</p></div></div>
      </div>
      <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Dismiss</button><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close>Continue</button></div>
    </div>
  </div>`;

  const content = `${pageHeader('Modals', {
    back: { label: 'Back', href: '../docs/components.html' },
    actions: `<a class="spui-btn spui-btn--white spui-btn--md" href="ui-cards.html">UI Cards</a>`
  })}
      <section class="spui-card">
        <h2 class="spui-card__title">Modal Types</h2>
        <p class="spui-card__subtitle spui-mb-6">Click any button to preview the modal. Press <kbd class="spui-kbd">Esc</kbd> or click the backdrop to close.</p>
        <div class="spui-modal-demo">
${demos.map((d) => `          <button class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" type="button" data-spui-modal-open="#${d.id}">${icon(d.icon, { size: 20 })}<span>${d.label}</span></button>`).join('\n')}
        </div>
      </section>${modals}`;
  return appPage({ title: 'Modals', active: '', content });
}

/* ============================================================================
   UI CARDS
   ============================================================================ */
export function uiCardsPage() {
  const content = `${pageHeader('UI Cards', {
    back: { label: 'Back', href: '../docs/components.html' }
  })}
      <div class="spui-stack">
        <section>
          <h2 class="spui-card__title spui-mb-4">Metric Cards</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(4,1fr)">
            <div class="spui-card" style="padding:28px">
              <div class="spui-body-sm spui-text-body">Total Revenue</div>
              <div class="spui-stat__value spui-mt-2" style="font-size:26px">$42,560</div>
              <div class="spui-stat__delta spui-stat__delta--up">12.45%${icon('chevron-up', { size: 18 })}</div>
            </div>
            <div class="spui-card" style="padding:28px">
              <div class="spui-body-sm spui-text-body">Orders</div>
              <div class="spui-stat__value spui-mt-2" style="font-size:26px">2,056</div>
              <div class="spui-stat__delta spui-stat__delta--up">8.34%${icon('chevron-up', { size: 18 })}</div>
            </div>
            <div class="spui-card" style="padding:28px">
              <div class="spui-body-sm spui-text-body">New Customers</div>
              <div class="spui-stat__value spui-mt-2" style="font-size:26px">1,284</div>
              <div class="spui-stat__delta spui-stat__delta--up">5.25%${icon('chevron-up', { size: 18 })}</div>
            </div>
            <div class="spui-card" style="padding:28px">
              <div class="spui-body-sm spui-text-body">Refunds</div>
              <div class="spui-stat__value spui-mt-2" style="font-size:26px">64</div>
              <div class="spui-stat__delta spui-stat__delta--down">2.24%${icon('chevron-down', { size: 18 })}</div>
            </div>
          </div>
        </section>

        <section class="spui-card">
          <h2 class="spui-card__title spui-mb-6">Icon Metric Cards</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(4,1fr)">
            ${[['Total Revenue', '$42,560', 'dollar', 'up', '12.45%'], ['Orders', '2,056', 'shopping-cart', 'up', '8.34%'], ['New Customers', '1,284', 'user-plus', 'up', '5.25%'], ['Refunds', '64', 'refresh-ccw', 'down', '2.24%']].map(([l, v, ic, dir, d]) => `<div class="spui-d-flex spui-items-start spui-justify-between spui-gap-3">
              <div><div class="spui-body-sm spui-text-body">${l}</div><div class="spui-stat__value spui-mt-2" style="font-size:26px">${v}</div><div class="spui-stat__delta spui-stat__delta--${dir}">${d}${icon(dir === 'up' ? 'chevron-up' : 'chevron-down', { size: 18 })}</div></div>
              <span class="spui-stat__icon">${icon(ic, { size: 24 })}</span>
            </div>`).join('\n            ')}
          </div>
        </section>

        <section class="spui-card spui-stat-strip">
          <div class="spui-stat"><div><div class="spui-stat__value">$10.540</div><div class="spui-stat__label">Total Revenue</div><div class="spui-stat__delta spui-stat__delta--up">22.45%${icon('chevron-up', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('dollar', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">1,056</div><div class="spui-stat__label">Orders</div><div class="spui-stat__delta spui-stat__delta--up">15.34%${icon('chevron-up', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('shopping-cart', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">48</div><div class="spui-stat__label">Active Sessions</div><div class="spui-stat__delta spui-stat__delta--down">18.25%${icon('chevron-down', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('user', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">5.420</div><div class="spui-stat__label">Total Sessions</div><div class="spui-stat__delta spui-stat__delta--down">10.24%${icon('chevron-down', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('users', { size: 24 })}</span></div>
        </section>

        <section>
          <h2 class="spui-card__title spui-mb-4">Chart Cards</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(3,1fr)">
            ${[['Existing Users', '5.653', '22.45%', '#1e5eff', [12, 18, 14, 22, 20, 28, 26, 34, 32, 40]], ['New Users', '1.650', '15.34%', '#25e191', [8, 12, 10, 16, 14, 20, 24, 22, 30, 36]], ['Unique Visits', '5.420', '10.24%', '#f99600', [30, 28, 24, 26, 20, 22, 18, 16, 14, 12]]].map(([l, v, d, color, spark]) => `<div class="spui-card" style="padding:28px">
              <div class="spui-chart-card__title">${l}</div>
              <div class="spui-stat__value spui-mt-2">${v}</div>
              <div class="spui-d-flex spui-items-center spui-justify-between spui-gap-3 spui-mt-4">
                <span class="spui-stat__delta spui-stat__delta--up" style="margin-top:0">${d}${icon('chevron-up', { size: 18 })}</span>
                <div class="spui-chart" style="width:148px" ${chartAttr({ type: 'sparkline', width: 148, height: 56, color, values: spark })}></div>
              </div>
            </div>`).join('\n            ')}
          </div>
        </section>

        <section>
          <h2 class="spui-card__title spui-mb-4">Progress Cards</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(3,1fr)">
            ${[['Storage Used', '75%', '56.2 GB of 75 GB used', 75, ''], ['Monthly Target', '60%', '$12,000 of $20,000 reached', 60, 'spui-progress--success'], ['Tasks Completed', '88%', '44 of 50 tasks completed', 88, 'spui-progress--warning']].map(([t, p, d, v, c]) => `<div class="spui-card" style="padding:28px">
              <div class="spui-d-flex spui-items-center spui-justify-between spui-gap-3 spui-mb-4"><div><div class="spui-chart-card__title">${t}</div><div class="spui-body-sm spui-text-muted spui-mt-2">${d}</div></div><span class="spui-badge spui-badge--md">${p}</span></div>
              <div class="spui-progress ${c}"><div class="spui-progress__bar" style="--spui-value:${v}%"></div></div>
            </div>`).join('\n            ')}
          </div>
        </section>

        <section>
          <h2 class="spui-card__title spui-mb-4">Circular Progress &amp; Mini Stats</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(4,1fr)">
            ${[['Customers', '8,420', 'user', 'users'], ['Products', '1,056', 'tag', 'shopping-bag'], ['Reviews', '48', 'star', 'message'], ['Revenue', '$5.420', 'dollar', 'receipt']].map(([l, v, ic, ic2]) => `<div class="spui-card spui-d-flex spui-items-center spui-justify-between spui-gap-3" style="padding:24px">
              <div><div class="spui-body-sm spui-text-body">${l}</div><div class="spui-stat__value spui-mt-2" style="font-size:24px">${v}</div></div>
              <span class="spui-stat__icon">${icon(ic2, { size: 24 })}</span>
            </div>`).join('\n            ')}
          </div>
          <div class="spui-row spui-row--gap-sm spui-mt-6" style="grid-template-columns:repeat(3,1fr);margin-top:24px">
            <div class="spui-mini-card"><div><div class="spui-mini-card__label">Sales Goal</div><div class="spui-mini-card__value">$15.000</div><div class="spui-mini-card__delta spui-text-success">75% completed${icon('chevron-up', { size: 18 })}</div></div><div class="spui-ring-mini" style="--spui-ring-value:75"><span>75%</span></div></div>
            <div class="spui-mini-card"><div><div class="spui-mini-card__label">Conversion Rate</div><div class="spui-mini-card__value">25%</div><div class="spui-mini-card__delta spui-text-muted">Cart 35% → Purchase 25%</div></div><div class="spui-ring-mini" style="--spui-ring-value:25;--spui-ring-color:#06a561;--spui-ring-track:#daf9ec"><span>25%</span></div></div>
            <div class="spui-mini-card"><div><div class="spui-mini-card__label">Returned Items</div><div class="spui-mini-card__value">50%</div><div class="spui-mini-card__delta spui-text-danger">12% this month${icon('chevron-down', { size: 18 })}</div></div><div class="spui-ring-mini" style="--spui-ring-value:50;--spui-ring-color:#f99600;--spui-ring-track:#fff9e1"><span>50%</span></div></div>
          </div>
        </section>

        <section>
          <h2 class="spui-card__title spui-mb-4">Card Styles</h2>
          <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(4,1fr)">
            <div class="spui-card spui-card--flat" style="padding:24px"><div class="spui-stat__value" style="font-size:20px">White</div><p class="spui-body-sm spui-text-muted spui-mt-2">Flat surface, no shadow.</p></div>
            <div class="spui-card" style="padding:24px"><div class="spui-stat__value" style="font-size:20px">Shadow</div><p class="spui-body-sm spui-text-muted spui-mt-2">Soft elevation, the default card.</p></div>
            <div class="spui-card spui-card--bordered" style="padding:24px"><div class="spui-stat__value" style="font-size:20px">Border</div><p class="spui-body-sm spui-text-muted spui-mt-2">1px border, no shadow.</p></div>
            <div class="spui-card spui-card--bordered-shadow" style="padding:24px"><div class="spui-stat__value" style="font-size:20px">Border + Shadow</div><p class="spui-body-sm spui-text-muted spui-mt-2">Border combined with elevation.</p></div>
          </div>
        </section>
      </div>`;
  return appPage({ title: 'UI Cards', active: '', content, scripts: ['charts'] });
}
