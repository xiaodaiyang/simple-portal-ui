// simple-portal-ui — Settings (profile, notifications) and Pricing pages
import { appPage, pageHeader, icon, badge, avatar } from '../lib.mjs';

/* ============================================================================
   SETTINGS — PROFILE
   ============================================================================ */
export function settingsPage() {
  const field = (label, type, placeholder) => `<label class="spui-field spui-field--lg"><span class="spui-field__label">${label}</span><input class="spui-input" type="${type}" placeholder="${placeholder}"></label>`;
  const content = `${pageHeader('Settings', {
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Profile saved">Save</button>`
  })}
      <form class="spui-card" onsubmit="return false">
        <div class="spui-tabs" role="tablist" data-spui-tabs="#settingsPanels" style="margin:-28px -28px 24px">
          <button class="spui-tab" type="button" role="tab" aria-selected="true" data-spui-tab data-spui-target="profile" style="padding-left:32px">Profile</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="password">Password</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="notifications">Notifications</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="billing">Billing</button>
        </div>
        <div id="settingsPanels">
          <div data-spui-panel="profile">
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Profile Photo</h2>
              <p class="spui-form-section__desc">This image will be displayed on your profile and next to your activity.</p>
              <div class="spui-avatar-upload">
                ${avatar('XP', { size: 72, tone: 'purple' })}
                <div class="spui-avatar-upload__text">
                  <strong>Upload a new photo</strong>
                  <span>PNG, JPG or GIF — max 2 MB, at least 256 × 256 px</span>
                </div>
                <button class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" type="button" data-spui-toast="Profile photo updated">${icon('upload', { size: 18 })}<span>Upload Photo</span></button>
              </div>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Personal Information</h2>
              <p class="spui-form-section__desc">Update your personal details and contact information.</p>
              <div class="spui-form-grid">
                ${field('First Name', 'text', "X'eriya")}
                ${field('Last Name', 'text', 'Ponald')}
                ${field('Email Address', 'email', 'xeriya.ponald@example.com')}
                ${field('Phone Number', 'tel', '+1 (555) 014-2280')}
              </div>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Address</h2>
              <p class="spui-form-section__desc">Your billing address is used on invoices and receipts.</p>
              <div class="spui-form-grid">
                <div class="spui-field spui-field--lg"><span class="spui-field__label">Country</span>
                  <div class="spui-dropdown" style="width:100%"><button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-expanded="false"><span class="spui-dropdown__value">United States</span>${icon('chevron-down', { size: 20 })}</button>
                    <div class="spui-dropdown__menu">${['United States', 'United Kingdom', 'Canada', 'Germany', 'Australia'].map((c) => `<button type="button" class="spui-dropdown__item" data-value="${c}">${c}</button>`).join('')}</div>
                  </div>
                </div>
                <div class="spui-field spui-field--lg"><span class="spui-field__label">City</span>
                  <div class="spui-dropdown" style="width:100%"><button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-expanded="false"><span class="spui-dropdown__value">New York</span>${icon('chevron-down', { size: 20 })}</button>
                    <div class="spui-dropdown__menu">${['New York', 'Los Angeles', 'Chicago', 'Houston', 'Seattle'].map((c) => `<button type="button" class="spui-dropdown__item" data-value="${c}">${c}</button>`).join('')}</div>
                  </div>
                </div>
                ${field('Address', 'text', '2842 Bedford Street, Apt 12B')}
                ${field('Zip / Postal Code', 'text', '10001')}
              </div>
            </div>
          </div>

          <div data-spui-panel="password" hidden>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Change Password</h2>
              <p class="spui-form-section__desc">Use a strong password with at least 8 characters, a number and a symbol.</p>
              <div class="spui-form-stack" style="max-width:515px">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Current Password</span><div class="spui-input-wrap spui-w-100"><input class="spui-input" id="pwCurrent" type="password" placeholder="Enter current password"><button class="spui-input-action" type="button" data-spui-password-toggle="#pwCurrent" aria-label="Show password">${icon('eye', { size: 20 })}</button></div></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">New Password</span><div class="spui-input-wrap spui-w-100"><input class="spui-input" id="pwNew" type="password" placeholder="Enter new password"><button class="spui-input-action" type="button" data-spui-password-toggle="#pwNew" aria-label="Show password">${icon('eye', { size: 20 })}</button></div></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Confirm New Password</span><div class="spui-input-wrap spui-w-100"><input class="spui-input" id="pwConfirm" type="password" placeholder="Repeat new password"><button class="spui-input-action" type="button" data-spui-password-toggle="#pwConfirm" aria-label="Show password">${icon('eye', { size: 20 })}</button></div></label>
              </div>
              <div class="spui-note spui-mt-6" style="max-width:515px">${icon('shield', { size: 22 })}<div>Two-factor authentication is <strong>not enabled</strong> on this account. We recommend enabling it for extra security.</div></div>
            </div>
          </div>

          <div data-spui-panel="notifications" hidden>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Notification Preferences</h2>
              <p class="spui-form-section__desc">Choose which events should send you an email.</p>
              <div class="spui-setting-row"><div><div class="spui-setting-row__title">New orders</div><div class="spui-setting-row__desc">Receive an email every time a customer places an order.</div></div><label class="spui-switch spui-switch--lg"><input type="checkbox" checked><span class="spui-switch__track"></span></label></div>
              <div class="spui-setting-row"><div><div class="spui-setting-row__title">Weekly summary</div><div class="spui-setting-row__desc">A weekly digest of sales, visits and top products.</div></div><label class="spui-switch spui-switch--lg"><input type="checkbox" checked><span class="spui-switch__track"></span></label></div>
              <div class="spui-setting-row"><div><div class="spui-setting-row__title">Product updates</div><div class="spui-setting-row__desc">News about new features and improvements.</div></div><label class="spui-switch spui-switch--lg"><input type="checkbox"><span class="spui-switch__track"></span></label></div>
            </div>
          </div>

          <div data-spui-panel="billing" hidden>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Current Plan</h2>
              <p class="spui-form-section__desc">You are currently on the Standard plan, billed monthly.</p>
              <div class="spui-d-flex spui-items-center spui-justify-between spui-gap-4 spui-flex-wrap" style="padding:20px;border:1px solid var(--spui-border);border-radius:var(--spui-radius-lg)">
                <div><div class="spui-fw-600 spui-text-heading">Standard — $59 / month</div><div class="spui-body-sm spui-text-muted">Next invoice on 18 Jan 2027 · Visa ending 4242</div></div>
                <div class="spui-d-flex spui-gap-3"><a class="spui-btn spui-btn--white spui-btn--md" href="pricing.html">Change Plan</a><button class="spui-btn spui-btn--secondary spui-btn--md" type="button" data-spui-toast="Invoices exported">Download Invoices</button></div>
              </div>
            </div>
          </div>
        </div>
        <div class="spui-actionbar">
          <button class="spui-btn spui-btn--white spui-btn--md" type="reset">Cancel</button>
          <button class="spui-btn spui-btn--md" type="submit" data-spui-toast="Settings saved">Save Changes</button>
        </div>
      </form>`;
  return appPage({ title: 'Settings', active: 'settings', content });
}

/* ============================================================================
   SETTINGS — NOTIFICATIONS (Global Settings)
   ============================================================================ */
export function settingsNotificationsPage() {
  const rows = [
    ['New order placed', 'Get an email whenever a customer completes checkout.', true],
    ['Order shipped', 'Send tracking details to the customer automatically.', true],
    ['Order cancelled', 'Notify the team when an order is cancelled or refunded.', true],
    ['New customer registered', 'Be informed when someone creates a store account.', false],
    ['Low stock alert', 'Warn when a product drops below 10 units in stock.', true],
    ['Weekly performance report', 'A Monday morning summary of revenue and traffic.', true]
  ];
  const list = (items, id) => `<div data-spui-panel="${id}"${id === 'email' ? '' : ' hidden'}>
              ${items.map(([t, d, on]) => `<div class="spui-setting-row"><div><div class="spui-setting-row__title">${t}</div><div class="spui-setting-row__desc">${d}</div></div><label class="spui-switch spui-switch--lg"><input type="checkbox" ${on ? 'checked' : ''}><span class="spui-switch__track"></span></label></div>`).join('\n              ')}
            </div>`;
  const content = `${pageHeader('Settings', {
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Notification settings saved">Save</button>`
  })}
      <section class="spui-card">
        <div class="spui-tabs" role="tablist" data-spui-tabs="#notifyPanels" style="margin:-28px -28px 8px">
          <button class="spui-tab" type="button" role="tab" aria-selected="true" data-spui-tab data-spui-target="email" style="padding-left:32px">Email Notifications</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="push">Push Notifications</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="marketing">Marketing</button>
        </div>
        <div id="notifyPanels">
          ${list(rows, 'email')}
          ${list([
            ['Browser push — New orders', 'Show a desktop notification when an order is placed.', true],
            ['Browser push — Customer messages', 'Get alerted when a customer replies in Inbox.', true],
            ['Browser push — Low stock', 'Notify when inventory runs low.', false]
          ], 'push')}
          ${list([
            ['Product news & tips', 'Occasional emails with guides to grow your store.', true],
            ['Partner offers', 'Discounts from tools that integrate with Simple Portal.', false]
          ], 'marketing')}
        </div>
        <div class="spui-actionbar">
          <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Notification settings saved">Save Changes</button>
        </div>
      </section>`;
  return appPage({ title: 'Settings · Notifications', active: 'settings-notifications', content });
}

/* ============================================================================
   PRICING
   ============================================================================ */
export function pricingPage() {
  const plans = [
    { name: 'Basic', desc: 'For individuals launching their first online store.', monthly: 29, yearly: 290, features: [['1 online store', true], ['Up to 100 products', true], ['Standard analytics', true], ['Community support', true], ['Custom domain', false], ['Advanced reports', false]], cta: 'Get Started', featured: false },
    { name: 'Standard', desc: 'For growing businesses that need more power.', monthly: 59, yearly: 590, features: [['1 online store', true], ['Unlimited products', true], ['Advanced analytics', true], ['Priority email support', true], ['Custom domain', true], ['Advanced reports', false]], cta: 'Start Free Trial', featured: true },
    { name: 'Premium', desc: 'For established brands selling at scale.', monthly: 99, yearly: 990, features: [['Unlimited stores', true], ['Unlimited products', true], ['Advanced analytics', true], ['24/7 phone support', true], ['Custom domain', true], ['Advanced reports', true]], cta: 'Get Started', featured: false }
  ];
  const faqs = [
    ['Can I change my plan at any time?', 'Yes — you can upgrade or downgrade at any time from your billing settings. Changes take effect immediately and unused time is prorated on your next invoice.'],
    ['Is there a free trial?', 'Every plan includes a 14-day free trial. No credit card is required to start, and you can cancel any time before the trial ends.'],
    ['What payment methods do you accept?', 'We accept all major credit and debit cards, PayPal, and local payment methods in selected countries.'],
    ['Do you offer refunds?', 'If you are not satisfied with your plan within the first 30 days, contact our support team and we will issue a full refund.']
  ];
  const content = `${pageHeader('Choose a Plan')}
      <section class="spui-card spui-pricing">
        <h2>Pricing Plans</h2>
        <p>Choose a plan that fits your business today — switch or cancel at any time. All plans include a 14-day free trial.</p>
        <div class="spui-segmented" role="tablist" aria-label="Billing period" data-spui-segmented>
          <button type="button" class="spui-segmented__item is-active" aria-selected="true" data-spui-segment="monthly" data-spui-segment-price data-monthly="29/59/99">Monthly</button>
          <button type="button" class="spui-segmented__item" aria-selected="false" data-spui-segment="yearly" data-spui-segment-price>Yearly <span class="spui-badge spui-badge--success" style="height:20px;font-size:11px">-17%</span></button>
        </div>
        <div class="spui-pricing__plans">
${plans.map((p) => `          <article class="spui-plan${p.featured ? ' spui-plan--featured' : ''}">
            ${p.featured ? `<span class="spui-badge spui-plan__flag">Most Popular</span>` : ''}
            <div class="spui-plan__name">${p.name}</div>
            <p class="spui-plan__desc">${p.desc}</p>
            <div class="spui-plan__price"><strong data-price data-monthly="${p.monthly}" data-yearly="${p.yearly}">$${p.monthly}</strong><span data-price-suffix>/ month</span></div>
            <ul class="spui-plan__features">
${p.features.map(([f, ok]) => `              <li${ok ? '' : ' class="is-muted"'}>${icon(ok ? 'check-circle' : 'x-circle', { size: 18 })}<span>${f}</span></li>`).join('\n')}
            </ul>
            <a class="spui-btn ${p.featured ? '' : 'spui-btn--secondary'} spui-btn--md spui-btn--block" href="settings.html">${p.cta}</a>
          </article>`).join('\n')}
        </div>
        <p class="spui-body-sm spui-text-muted spui-mt-6">All plans include a 14-day free trial · No credit card required · Cancel anytime</p>
      </section>

      <section class="spui-faq">
        <h2>Frequently Asked Questions</h2>
        <div class="spui-accordion" data-spui-single>
${faqs.map(([q, a], i) => `          <div class="spui-accordion__item${i === 0 ? ' is-open' : ''}">
            <button class="spui-accordion__trigger" type="button" aria-expanded="${i === 0}" data-spui-accordion-trigger><span>${q}</span>${icon('chevron-down', { size: 20 })}</button>
            <div class="spui-accordion__panel"><div><div class="spui-accordion__content">${a}</div></div></div>
          </div>`).join('\n')}
        </div>
      </section>

  <script>
    document.addEventListener('click', function (e) {
      var seg = e.target.closest('[data-spui-segment]');
      if (!seg || !seg.closest('.spui-pricing')) return;
      var yearly = seg.getAttribute('data-spui-segment') === 'yearly';
      document.querySelectorAll('.spui-pricing [data-price]').forEach(function (el) {
        el.textContent = '$' + el.getAttribute(yearly ? 'data-yearly' : 'data-monthly');
      });
      document.querySelectorAll('.spui-pricing [data-price-suffix]').forEach(function (el) {
        el.textContent = yearly ? '/ year' : '/ month';
      });
    });
  </script>`;
  return appPage({ title: 'Choose a Plan', active: '', content });
}
