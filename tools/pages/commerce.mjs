// simple-portal-ui — Commerce pages: orders, products, categories, customers, coupons
import { appPage, pageHeader, icon, badge, avatar, productThumb, categoryCover, pagination, illustration } from '../lib.mjs';
import { ORDERS, PRODUCTS, CUSTOMERS, COUPONS, CATEGORIES } from '../data.mjs';

/* ---- Small shared markup builders ------------------------------------------ */
function searchInput(placeholder, extra = '') {
  return `<label class="spui-search">${icon('search', { size: 20 })}<span class="spui-sr-only">Search</span><input type="search" placeholder="${placeholder}" ${extra}></label>`;
}

function dropdown(label, options, { size = 'md', selected = '' } = {}) {
  const cls = size === 'lg' ? ' spui-dropdown--lg' : size === 'sm' ? ' spui-dropdown--sm' : '';
  return `<div class="spui-dropdown${cls}">
    <button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-haspopup="listbox" aria-expanded="false">
      <span class="spui-dropdown__value${selected ? '' : ' is-placeholder'}">${selected || label}</span>${icon('chevron-down', { size: 20 })}
    </button>
    <div class="spui-dropdown__menu" role="listbox">
      ${options.map((o) => `<button type="button" class="spui-dropdown__item${o === selected ? ' is-selected' : ''}" role="option" data-value="${o}">${o}</button>`).join('\n      ')}
    </div>
  </div>`;
}

function emptyState({ active, title, heading, text, button, iconName = 'bag', link = 'docs/components.html' }) {
  const content = `${pageHeader(title)}
      <section class="spui-card spui-empty-card">
        <div class="spui-empty">
          <div class="spui-empty__art">${illustration(iconName, { size: 140 })}</div>
          <h2 class="spui-empty__title">${heading}</h2>
          <p class="spui-empty__text">${text}</p>
          <a class="spui-btn spui-btn--md spui-btn--icon" href="${button.href}">${icon(button.icon || 'plus', { size: 20 })}<span>${button.label}</span></a>
          <a class="spui-btn spui-btn--link spui-mt-4" href="../${link}">Read More ${icon('arrow-right', { size: 14 })}</a>
        </div>
      </section>`;
  return appPage({ title: `${title} · Empty state`, active, content });
}

/* ============================================================================
   ORDERS
   ============================================================================ */
export function ordersPage() {
  const rows = ORDERS.map((o) => `          <tr>
            <td><span class="spui-fw-500">${o.id}</span></td>
            <td>${o.customer}</td>
            <td>${o.product}</td>
            <td>${o.date}</td>
            <td class="spui-fw-500">${o.amount}</td>
            <td>${badge(o.status, o.tone)}</td>
            <td class="spui-text-right"><button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="More actions for ${o.id}">${icon('more-horizontal', { size: 18 })}</button></td>
          </tr>`).join('\n');
  const content = `${pageHeader('Orders', {
    actions: `<button class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" type="button" data-spui-toast="Orders exported as CSV">${icon('download', { size: 20 })}<span>Export</span></button>
          <button class="spui-btn spui-btn--md spui-btn--icon" type="button" data-spui-modal-open="#createOrderModal">${icon('plus', { size: 20 })}<span>Add Order</span></button>`
  })}
      <section class="spui-card">
        <div class="spui-toolbar">
          ${dropdown('All Status', ['All Status', 'Paid', 'Pending', 'Shipped', 'Failed'])}
          ${searchInput('Search orders...', 'data-spui-table-filter="#ordersTable"')}
          <span class="spui-toolbar__spacer"></span>
          <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" data-spui-toast="Showing orders for May 2026">${icon('calendar', { size: 18 })}<span>May 2026</span></button>
        </div>
        <div class="spui-table-wrap">
          <table class="spui-table spui-table--hover" id="ordersTable" data-spui-check-scope="#ordersTable">
            <thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
            <tbody>
${rows}
            </tbody>
          </table>
        </div>
        <div class="spui-table-footer">
          ${pagination({ pages: 2, current: 1, tableId: 'ordersTable', pageSize: 8 })}
          <span data-spui-table-info="#ordersTable">Showing 1–8 of 13 results</span>
        </div>
      </section>
      <div class="spui-modal" id="createOrderModal" role="dialog" aria-modal="true" aria-labelledby="createOrderTitle">
        <div class="spui-modal__overlay" data-spui-modal-overlay></div>
        <div class="spui-modal__dialog" style="max-width:540px">
          <div class="spui-modal__header"><h2 class="spui-modal__title" id="createOrderTitle">Add Order</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
          <div class="spui-modal__body">
            <div class="spui-form-stack">
              <label class="spui-field spui-field--lg"><span class="spui-field__label">Customer</span><input class="spui-input spui-input--lg" type="text" placeholder="e.g. Jessica Smith"></label>
              <label class="spui-field spui-field--lg"><span class="spui-field__label">Product</span><input class="spui-input spui-input--lg" type="text" placeholder="e.g. Men Grey Hoodie"></label>
              <div class="spui-form-grid">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Amount</span><input class="spui-input" type="number" placeholder="0.00" min="0" step="0.01"></label>
                <div class="spui-field spui-field--lg"><span class="spui-field__label">Status</span>${dropdown('Paid', ['Paid', 'Pending', 'Shipped', 'Failed'], { selected: 'Paid' })}</div>
              </div>
            </div>
          </div>
          <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close data-spui-toast="Order created">Create Order</button></div>
        </div>
      </div>`;
  return appPage({ title: 'Orders', active: 'orders', content });
}

/* ============================================================================
   PRODUCTS
   ============================================================================ */
function productRows(rows) {
  return rows.map((p) => `          <tr>
            <td class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-item aria-label="Select ${p.name}"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></td>
            <td><span class="spui-table__cell-media">${productThumb(p.thumb, 48)}<span><span class="spui-fw-500">${p.name}</span><br><small class="spui-text-muted">${p.sku}</small></span></span></td>
            <td>${p.category}</td>
            <td class="spui-fw-500">${p.price}</td>
            <td>${p.stock}</td>
            <td>${badge(p.status, p.tone)}</td>
            <td class="spui-text-right spui-nowrap">
              <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="Edit ${p.name}" onclick="location.href='add-product.html'">${icon('edit', { size: 18 })}</button>
              <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="Delete ${p.name}" data-spui-modal-open="#deleteProductModal">${icon('trash', { size: 18 })}</button>
            </td>
          </tr>`).join('\n');
}

function productsCard() {
  return `<section class="spui-card">
        <div class="spui-toolbar">
          ${searchInput('Search products...', 'data-spui-table-filter="#productsTable"')}
          ${dropdown('All Categories', ['All Categories', 'Men Clothes', 'Women Clothes', 'Unisex'])}
          <span class="spui-toolbar__spacer"></span>
          <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" data-spui-toast="Showing all active filters">${icon('filter', { size: 18 })}<span>Filters</span></button>
        </div>
        <div class="spui-table-wrap">
          <table class="spui-table spui-table--hover spui-table--lg" id="productsTable" data-spui-check-scope="#productsTable">
            <thead><tr>
              <th class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-all="#productsTable" aria-label="Select all products"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></th>
              <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th>
            </tr></thead>
            <tbody>
${productRows(PRODUCTS)}
            </tbody>
          </table>
        </div>
        <div class="spui-table-footer">
          ${pagination({ pages: 2, current: 1, tableId: 'productsTable', pageSize: 5 })}
          <span data-spui-table-info="#productsTable">Showing 1–5 of 10 results</span>
        </div>
      </section>`;
}

function productModals() {
  return `  <!-- Delete confirmation modal -->
  <div class="spui-modal" id="deleteProductModal" role="dialog" aria-modal="true" aria-labelledby="deleteProductTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog" style="max-width:540px">
      <div class="spui-modal__header">
        <div><h2 class="spui-modal__title" id="deleteProductTitle">Delete Product</h2></div>
        <button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button>
      </div>
      <div class="spui-modal__body">Are you sure you want to delete this product? This action cannot be undone and will remove the product from all collections.</div>
      <div class="spui-modal__footer">
        <button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button>
        <button class="spui-btn spui-btn--destructive spui-btn--md" type="button" data-spui-modal-close data-spui-modal-open="#successModal">Delete Product</button>
      </div>
    </div>
  </div>
  <!-- Success modal -->
  <div class="spui-modal" id="successModal" role="dialog" aria-modal="true" aria-labelledby="successTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog" style="max-width:540px">
      <button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close" style="position:absolute;top:16px;right:16px">${icon('close', { size: 22 })}</button>
      <div class="spui-modal__hero">
        <span class="spui-modal__icon spui-modal__icon--success">${icon('check-circle', { size: 32 })}</span>
        <h2 class="spui-modal__title" id="successTitle">Product Deleted Successfully</h2>
        <p class="spui-modal__subtitle">The product has been removed from your store and all collections. You can restore it within 30 days.</p>
      </div>
      <div class="spui-modal__footer" style="justify-content:center;padding-bottom:28px">
        <button class="spui-btn spui-btn--md" type="button" data-spui-modal-close>Done</button>
      </div>
    </div>
  </div>`;
}

export function productsPage() {
  const content = `${pageHeader('Products', {
    actions: `<button class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" type="button" data-spui-toast="Products exported as CSV">${icon('download', { size: 20 })}<span>Export</span></button>
          <a class="spui-btn spui-btn--md spui-btn--icon" href="add-product.html">${icon('plus', { size: 20 })}<span>Add Product</span></a>`
  })}
      ${productsCard()}`;
  return appPage({ title: 'Products', active: 'products', content: content + '\n' + productModals() });
}

/* ============================================================================
   ADD PRODUCT
   ============================================================================ */
export function addProductPage() {
  const content = `${pageHeader('Add Product', {
    back: { label: 'Back', href: 'products.html' },
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Draft saved">Save Draft</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Product published">Publish</button>`
  })}
      <form class="spui-row" onsubmit="return false">
        <div class="spui-col-8">
          <section class="spui-card">
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">General Information</h2>
              <p class="spui-form-section__desc">Basic details shown on the product page and catalog.</p>
              <div class="spui-form-stack">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Product Name <span class="spui-required">*</span></span><input class="spui-input spui-input--lg" type="text" placeholder="e.g. Men Grey Hoodie"></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Description</span><textarea class="spui-textarea spui-textarea--lg" placeholder="Write a short description of the product..."></textarea></label>
              </div>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Pricing</h2>
              <p class="spui-form-section__desc">Set the regular and sale price of this product.</p>
              <div class="spui-form-grid">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Regular Price</span><div class="spui-input-wrap"><span class="spui-input-icon spui-text-body">$</span><input class="spui-input" type="number" placeholder="0.00" min="0" step="0.01"></div></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Sale Price</span><div class="spui-input-wrap"><span class="spui-input-icon spui-text-body">$</span><input class="spui-input" type="number" placeholder="0.00" min="0" step="0.01"></div></label>
              </div>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Product Images</h2>
              <p class="spui-form-section__desc">Upload up to 6 images. The first image will be used as the cover.</p>
              <label class="spui-upload" style="width:100%">
                <span class="spui-upload__icon">${icon('upload', { size: 24 })}</span>
                <strong>Drag &amp; drop images here, or click to browse</strong>
                <small>PNG, JPG or WEBP — up to 5 MB each · 1200 × 1200 recommended</small>
                <input type="file" accept="image/*" multiple class="spui-sr-only">
              </label>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Inventory</h2>
              <p class="spui-form-section__desc">Track stock levels and SKU for this product.</p>
              <div class="spui-form-grid">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">SKU</span><input class="spui-input" type="text" placeholder="SP-HD-001"></label>
                <div class="spui-field spui-field--lg"><span class="spui-field__label">Stock Status</span>${dropdown('In stock', ['In stock', 'Out of stock', 'Pre-order'], { size: 'md', selected: 'In stock' })}</div>
              </div>
              <div class="spui-d-flex spui-gap-8 spui-flex-wrap spui-mt-6">
                <label class="spui-switch"><input type="checkbox" checked><span class="spui-switch__track"></span><span>Track quantity</span></label>
                <label class="spui-switch"><input type="checkbox"><span class="spui-switch__track"></span><span>Allow customers to purchase when out of stock</span></label>
              </div>
              <button class="spui-btn spui-btn--link spui-mt-6" type="button">${icon('plus', { size: 18 })} Add More</button>
            </div>
            <div class="spui-form-section">
              <h2 class="spui-form-section__title">Shipping</h2>
              <p class="spui-form-section__desc">Enter the dimensions and weight used to calculate shipping rates.</p>
              <div class="spui-form-grid spui-form-grid--three">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Weight (kg)</span><input class="spui-input" type="number" placeholder="0.5" step="0.1" min="0"></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Length (cm)</span><input class="spui-input" type="number" placeholder="30"></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Width (cm)</span><input class="spui-input" type="number" placeholder="20"></label>
              </div>
              <label class="spui-switch spui-mt-6"><input type="checkbox" checked><span class="spui-switch__track"></span><span>This is a physical product</span></label>
            </div>
          </section>
        </div>

        <div class="spui-col-4">
          <div class="spui-stack spui-stack--sm">
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">Categories</h2>
              <div class="spui-stack" style="gap:12px">
                <label class="spui-check"><input type="checkbox" checked><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Men Clothes</span></label>
                <label class="spui-check"><input type="checkbox"><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Women Clothes</span></label>
                <label class="spui-check"><input type="checkbox"><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Accessories</span></label>
                <label class="spui-check"><input type="checkbox"><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Shoes</span></label>
                <label class="spui-check"><input type="checkbox"><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Bags</span></label>
              </div>
              <a class="spui-btn spui-btn--link spui-mt-4" href="create-category.html">${icon('plus', { size: 18 })} Create New</a>
            </section>
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">Tags</h2>
              <div class="spui-input-wrap spui-w-100"><input class="spui-input" type="text" placeholder="Add a tag and press Enter"></div>
              <div class="spui-d-flex spui-flex-wrap spui-gap-2 spui-mt-4">
                <span class="spui-tag">Hoodie <button class="spui-tag__close" type="button" aria-label="Remove Hoodie">${icon('close', { size: 12 })}</button></span>
                <span class="spui-tag">Winter collection <button class="spui-tag__close" type="button" aria-label="Remove Winter collection">${icon('close', { size: 12 })}</button></span>
                <span class="spui-tag">Best seller <button class="spui-tag__close" type="button" aria-label="Remove Best seller">${icon('close', { size: 12 })}</button></span>
              </div>
            </section>
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title">SEO Settings</h2>
              <div class="spui-form-stack" style="gap:16px;margin-top:12px">
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Meta Title</span><input class="spui-input" type="text" placeholder="Men Grey Hoodie — Simple Store"></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Meta Description</span><textarea class="spui-textarea" placeholder="Write a short summary for search engines..." style="min-height:96px"></textarea></label>
              </div>
            </section>
          </div>
        </div>

        <div class="spui-col-12">
          <div class="spui-actionbar">
            <a class="spui-btn spui-btn--white spui-btn--md" href="products.html">Cancel</a>
            <button class="spui-btn spui-btn--md" type="submit" data-spui-toast="Product saved">Save Product</button>
          </div>
        </div>
      </form>`;
  return appPage({ title: 'Add Product', active: 'products', content });
}

/* ============================================================================
   CATEGORIES
   ============================================================================ */
function categoryCard(c) {
  return `        <article class="spui-category-card">
          <div class="spui-category-card__media">
            ${categoryCover(CATEGORIES.indexOf(c), c.iconName)}
            <div class="spui-category-card__overlay">
              <a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="create-category.html">${icon('edit', { size: 18 })}<span>Edit</span></a>
            </div>
          </div>
          <div class="spui-category-card__body">
            <h3 class="spui-category-card__title">${c.name}</h3>
            <p class="spui-category-card__meta">${c.count} Products</p>
          </div>
        </article>`;
}

export function categoriesPage() {
  const content = `${pageHeader('Categories', {
    actions: `<a class="spui-btn spui-btn--md spui-btn--icon" href="create-category.html">${icon('plus', { size: 20 })}<span>Create Category</span></a>`
  })}
      <div class="spui-category-grid">
${CATEGORIES.map(categoryCard).join('\n')}
      </div>`;
  return appPage({ title: 'Categories', active: 'categories', content });
}

export function createCategoryPage() {
  const groups = [
    [PRODUCTS[0], PRODUCTS[1], PRODUCTS[3]],
    [PRODUCTS[2], PRODUCTS[4], PRODUCTS[7]],
    [PRODUCTS[5], PRODUCTS[8], PRODUCTS[9]]
  ];
  const content = `${pageHeader('Women Clothes', {
    back: { label: 'Back', href: 'categories.html' },
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Changes saved">Save</button>`
  })}
      <div class="spui-row">
        <div class="spui-col-8">
          <section class="spui-card">
            <h2 class="spui-form-section__title">Products <span class="spui-text-muted spui-fw-400">(9)</span></h2>
            <div class="spui-mt-6">
${groups.map((g, gi) => `              <div class="spui-product-group" style="margin-top:${gi ? 24 : 0}px">
${g.map((p) => `                <div class="spui-product-row">
                  <label class="spui-check"><input type="checkbox" ${gi === 0 ? 'checked' : ''}><span class="spui-check__box">${icon('check', { size: 14 })}</span></label>
                  ${productThumb(p.thumb, 48)}
                  <div><div class="spui-product-row__name">${p.name}</div><div class="spui-product-row__meta">${p.sku} · ${p.category}</div></div>
                  <div class="spui-product-row__price">${p.price}</div>
                </div>`).join('\n')}
              </div>`).join('\n')}
            </div>
            <button class="spui-btn spui-btn--white spui-btn--md spui-btn--block spui-btn--icon spui-mt-6" type="button">${icon('plus', { size: 20 })}<span>Add Products</span></button>
          </section>
        </div>
        <div class="spui-col-4">
          <div class="spui-stack spui-stack--sm">
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">Visibility</h2>
              <label class="spui-switch"><input type="checkbox" checked><span class="spui-switch__track"></span><span>Visible in online store</span></label>
            </section>
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">SEO Settings</h2>
              <div class="spui-form-stack" style="gap:16px">
                <div class="spui-upload spui-upload--sm spui-upload--preview" style="min-height:140px">${categoryCover(0, 'shirt')}</div>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Meta Title</span><input class="spui-input" type="text" placeholder="Women Clothes — Simple Store"></label>
                <label class="spui-field spui-field--lg"><span class="spui-field__label">Meta Description</span><textarea class="spui-textarea" placeholder="Short description for search engines..."></textarea></label>
              </div>
            </section>
          </div>
        </div>
        <div class="spui-col-12">
          <div class="spui-actionbar">
            <a class="spui-btn spui-btn--white spui-btn--md" href="categories.html">Cancel</a>
            <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Category saved">Save Category</button>
          </div>
        </div>
      </div>`;
  return appPage({ title: 'Create Category', active: 'categories', content });
}

/* ============================================================================
   CUSTOMERS
   ============================================================================ */
function customerRows(rows, prefix) {
  return rows.map((c) => `          <tr>
            <td class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-item aria-label="Select ${c.name}"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></td>
            <td><span class="spui-table__cell-media">${avatar(c.name.split(' ').map((w) => w[0]).join(''), { size: 36, tone: c.tone })}<span><span class="spui-fw-500">${c.name}</span><br><small class="spui-text-muted">${c.email}</small></span></span></td>
            <td>${c.phone}</td>
            <td>${c.location}</td>
            <td>${c.orders}</td>
            <td class="spui-fw-500">${c.spent}</td>
            <td class="spui-text-right"><a class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" href="customer-info.html" aria-label="View ${c.name}">${icon('arrow-up-right', { size: 18 })}</a></td>
          </tr>`).join('\n');
}

function customerTable(rows, id) {
  return `<div class="spui-table-wrap">
            <table class="spui-table spui-table--hover spui-table--lg" id="${id}" data-spui-check-scope="#${id}">
              <thead><tr>
                <th class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-all="#${id}" aria-label="Select all customers"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></th>
                <th>Customer</th><th>Phone</th><th>Location</th><th>Orders</th><th>Total Spent</th><th></th>
              </tr></thead>
              <tbody>
${customerRows(rows, id)}
              </tbody>
            </table>
          </div>`;
}

export function customersPage() {
  const content = `${pageHeader('Customers', {
    actions: `<button class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" type="button" data-spui-toast="Customers exported as CSV">${icon('download', { size: 20 })}<span>Export</span></button>
          <a class="spui-btn spui-btn--md spui-btn--icon" href="add-customer.html">${icon('user-plus', { size: 20 })}<span>Add Customer</span></a>`
  })}
      <section class="spui-card">
        <div class="spui-tabs" role="tablist" data-spui-tabs="#customerPanels">
          <button class="spui-tab" type="button" role="tab" aria-selected="true" data-spui-tab data-spui-target="all">All Customers</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="active">Active</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="vip">VIP</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="inactive">Inactive</button>
        </div>
        <div id="customerPanels">
          <div data-spui-panel="all">
            <div class="spui-toolbar spui-mt-6">${searchInput('Search customers...', 'data-spui-table-filter="#customersTableAll"')}<span class="spui-toolbar__spacer"></span>${dropdown('All Locations', ['All Locations', 'United States', 'United Kingdom', 'Canada', 'Germany'])}</div>
            ${customerTable(CUSTOMERS, 'customersTableAll')}
            <div class="spui-table-footer">${pagination({ pages: 2, current: 1, tableId: 'customersTableAll', pageSize: 5 })}<span data-spui-table-info="#customersTableAll">Showing 1–5 of 10 results</span></div>
          </div>
          <div data-spui-panel="active" hidden>
            <div class="spui-toolbar spui-mt-6">${searchInput('Search customers...', 'data-spui-table-filter="#customersTableActive"')}</div>
            ${customerTable(CUSTOMERS.slice(0, 6), 'customersTableActive')}
            <div class="spui-table-footer">${pagination({ pages: 2, current: 1, tableId: 'customersTableActive', pageSize: 5 })}<span data-spui-table-info="#customersTableActive">Showing 1–5 of 6 results</span></div>
          </div>
          <div data-spui-panel="vip" hidden>
            <div class="spui-toolbar spui-mt-6">${searchInput('Search VIP customers...', 'data-spui-table-filter="#customersTableVip"')}</div>
            ${customerTable([CUSTOMERS[0], CUSTOMERS[2], CUSTOMERS[5], CUSTOMERS[8]], 'customersTableVip')}
            <div class="spui-table-footer">${pagination({ pages: 1, current: 1, tableId: 'customersTableVip', pageSize: 4 })}<span data-spui-table-info="#customersTableVip">Showing 1–4 of 4 results</span></div>
          </div>
          <div data-spui-panel="inactive" hidden>
            <div class="spui-toolbar spui-mt-6">${searchInput('Search inactive customers...', 'data-spui-table-filter="#customersTableInactive"')}</div>
            ${customerTable([CUSTOMERS[3], CUSTOMERS[7], CUSTOMERS[9]], 'customersTableInactive')}
            <div class="spui-table-footer">${pagination({ pages: 1, current: 1, tableId: 'customersTableInactive', pageSize: 3 })}<span data-spui-table-info="#customersTableInactive">Showing 1–3 of 3 results</span></div>
          </div>
        </div>
      </section>`;
  return appPage({ title: 'Customers', active: 'customers', content });
}

export function addCustomerPage() {
  const content = `${pageHeader('Add Customer', {
    back: { label: 'Back', href: 'customers.html' },
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Changes saved">Save</button>`
  })}
      <form class="spui-card" onsubmit="return false">
        <div class="spui-form-section">
          <h2 class="spui-form-section__title">Basic Information</h2>
          <p class="spui-form-section__desc">Personal details used to identify and contact the customer.</p>
          <div class="spui-form-grid">
            <label class="spui-field spui-field--lg"><span class="spui-field__label">First Name</span><input class="spui-input" type="text" placeholder="Jessica"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Last Name</span><input class="spui-input" type="text" placeholder="Smith"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Email Address</span><input class="spui-input" type="email" placeholder="jessica.smith@example.com"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Phone Number</span><input class="spui-input" type="tel" placeholder="+1 (555) 000-0000"></label>
            <div class="spui-field spui-field--lg"><span class="spui-field__label">Country</span>${dropdown('Select country', ['United States', 'United Kingdom', 'Canada', 'Germany', 'Australia'], { selected: 'United States' })}</div>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">City</span><input class="spui-input" type="text" placeholder="New York"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Zip / Postal Code</span><input class="spui-input" type="text" placeholder="10001"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Address</span><input class="spui-input" type="text" placeholder="Street address, apartment, suite"></label>
          </div>
        </div>
        <div class="spui-form-section">
          <h2 class="spui-form-section__title">Additional Information</h2>
          <p class="spui-form-section__desc">Internal notes are only visible to store administrators.</p>
          <label class="spui-field spui-field--lg"><span class="spui-field__label">Notes</span><textarea class="spui-textarea" placeholder="Add a note about this customer..."></textarea></label>
        </div>
        <div class="spui-actionbar">
          <a class="spui-btn spui-btn--white spui-btn--md" href="customers.html">Cancel</a>
          <button class="spui-btn spui-btn--md" type="submit" data-spui-toast="Customer saved">Save Customer</button>
        </div>
      </form>`;
  return appPage({ title: 'Add Customer', active: 'customers', content });
}

export function customerInfoPage() {
  const orders = ORDERS.slice(0, 5);
  const content = `${pageHeader('Customer Information', {
    back: { label: 'Back', href: 'customers.html' },
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Changes saved">Save</button>`
  })}
      <div class="spui-row">
        <div class="spui-col-8">
          <div class="spui-stack">
            <section class="spui-card">
              <div class="spui-d-flex spui-items-center spui-justify-between spui-gap-4 spui-flex-wrap">
                <div class="spui-profile-hero">
                  ${avatar('JS', { size: 72, tone: 'blue' })}
                  <div>
                    <div class="spui-profile-hero__name">Jessica Smith</div>
                    <div class="spui-profile-hero__meta">New York, USA · jessica.smith@example.com</div>
                  </div>
                </div>
                <div class="spui-rating" data-value="4.5" data-spui-rating aria-label="Customer rating 4.5 out of 5">
                  ${[1, 2, 3, 4, 5].map((i) => `<button type="button" class="spui-rating__star" data-spui-rating-star="${i}" aria-label="${i} star">${icon('star', { size: 20 })}</button>`).join('')}
                </div>
              </div>
              <hr class="spui-mt-6 spui-mb-6">
              <label class="spui-field spui-field--lg"><span class="spui-field__label">Notes</span><textarea class="spui-textarea" placeholder="Add a note...">VIP customer since 2025. Prefers express shipping and email receipts.</textarea></label>
            </section>
            <section class="spui-card">
              <h2 class="spui-card__title spui-mb-4">Recent Orders</h2>
              <div class="spui-table-wrap">
                <table class="spui-table spui-table--hover">
                  <thead><tr><th>Order</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                  <tbody>
${orders.map((o) => `                    <tr><td class="spui-fw-500">${o.id}</td><td>${o.product}</td><td>${o.date}</td><td>${o.amount}</td><td>${badge(o.status, o.tone)}</td></tr>`).join('\n')}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
        <div class="spui-col-4">
          <div class="spui-stack spui-stack--sm">
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">Contact Details</h2>
              <dl class="spui-kv">
                <div><dt>Address</dt><dd>2842 Bedford Street, Apt 12B<br>New York, NY 10001</dd></div>
                <div><dt>Email Address</dt><dd>jessica.smith@example.com</dd></div>
                <div><dt>Phone</dt><dd>+1 (555) 014-2280</dd></div>
              </dl>
              <button class="spui-btn spui-btn--destructive-secondary spui-btn--md spui-btn--block spui-btn--icon spui-mt-6" type="button" data-spui-modal-open="#deleteCustomerModal">${icon('trash', { size: 18 })}<span>Delete Customer</span></button>
            </section>
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-form-section__title spui-mb-4">Tags</h2>
              <div class="spui-input-wrap spui-w-100"><input class="spui-input" type="text" placeholder="Add a tag..."></div>
              <div class="spui-d-flex spui-flex-wrap spui-gap-2 spui-mt-4">
                <span class="spui-tag spui-tag--primary">VIP <button class="spui-tag__close" type="button" aria-label="Remove VIP">${icon('close', { size: 12 })}</button></span>
                <span class="spui-tag">Returning <button class="spui-tag__close" type="button" aria-label="Remove Returning">${icon('close', { size: 12 })}</button></span>
                <span class="spui-tag">Newsletter <button class="spui-tag__close" type="button" aria-label="Remove Newsletter">${icon('close', { size: 12 })}</button></span>
              </div>
            </section>
          </div>
        </div>
        <div class="spui-col-12">
          <div class="spui-actionbar">
            <a class="spui-btn spui-btn--white spui-btn--md" href="customers.html">Cancel</a>
            <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Customer updated">Save Customer</button>
          </div>
        </div>
      </div>
      <div class="spui-modal" id="deleteCustomerModal" role="dialog" aria-modal="true" aria-labelledby="deleteCustomerTitle">
        <div class="spui-modal__overlay" data-spui-modal-overlay></div>
        <div class="spui-modal__dialog" style="max-width:540px">
          <div class="spui-modal__header"><h2 class="spui-modal__title" id="deleteCustomerTitle">Delete Customer</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
          <div class="spui-modal__body">Are you sure you want to delete this customer? All order history and saved addresses will be permanently removed.</div>
          <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--destructive spui-btn--md" type="button" data-spui-modal-close>Delete Customer</button></div>
        </div>
      </div>`;
  return appPage({ title: 'Customer Information', active: 'customers', content });
}

/* ============================================================================
   COUPONS
   ============================================================================ */
function couponRows(rows, prefix) {
  return rows.map((c) => `          <tr>
            <td class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-item aria-label="Select ${c.code}"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></td>
            <td><span class="spui-fw-600 spui-text-heading" style="font-family:var(--spui-font-mono);letter-spacing:.02em">${c.code}</span></td>
            <td>${c.desc}</td>
            <td>${c.type}</td>
            <td class="spui-fw-500">${c.value}</td>
            <td>${c.used}</td>
            <td>${c.expires}</td>
            <td>${badge(c.status, c.tone)}</td>
            <td class="spui-text-right"><button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="Actions for ${c.code}">${icon('more-horizontal', { size: 18 })}</button></td>
          </tr>`).join('\n');
}

function couponTable(rows, id) {
  return `<div class="spui-table-wrap">
            <table class="spui-table spui-table--hover spui-table--lg" id="${id}" data-spui-check-scope="#${id}">
              <thead><tr>
                <th class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-all="#${id}" aria-label="Select all coupons"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></th>
                <th>Code</th><th>Description</th><th>Type</th><th>Value</th><th>Used</th><th>Expires</th><th>Status</th><th></th>
              </tr></thead>
              <tbody>
${couponRows(rows, id)}
              </tbody>
            </table>
          </div>`;
}

export function couponsPage() {
  const active = COUPONS.filter((c) => c.status === 'Active');
  const scheduled = COUPONS.filter((c) => c.status === 'Scheduled');
  const expired = COUPONS.filter((c) => c.status === 'Expired');
  const panel = (id, rows, pages, total, pageSize, toolbar) => {
    const tableId = 'couponsTable' + id;
    return `<div data-spui-panel="${id}"${id === 'all' ? '' : ' hidden'}>
            <div class="spui-toolbar spui-mt-6">${toolbar}<span class="spui-toolbar__spacer"></span><span class="spui-body-sm spui-text-muted">${total} coupons</span></div>
            ${couponTable(rows, tableId)}
            <div class="spui-table-footer">${pagination({ pages, current: 1, tableId, pageSize })}<span data-spui-table-info="#${tableId}">Showing 1–${Math.min(pageSize, rows.length)} of ${rows.length} results</span></div>
          </div>`;
  };
  const typeFilter = () => dropdown('All Types', ['All Types', 'Percentage', 'Free Shipping', 'Price Discount']);
  const content = `${pageHeader('Coupons', {
    actions: `<a class="spui-btn spui-btn--md spui-btn--icon" href="create-coupon.html">${icon('plus', { size: 20 })}<span>Create Coupon</span></a>`
  })}
      <section class="spui-card">
        <div class="spui-tabs" role="tablist" data-spui-tabs="#couponPanels">
          <button class="spui-tab" type="button" role="tab" aria-selected="true" data-spui-tab data-spui-target="all">All Coupons</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="active">Active</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="scheduled">Scheduled</button>
          <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="expired">Expired</button>
        </div>
        <div id="couponPanels">
          ${panel('all', COUPONS, 2, 120, 5, typeFilter() + searchInput('Search coupons...', 'data-spui-table-filter="#couponsTableall"'))}
          ${panel('active', active, 1, 48, 4, typeFilter() + searchInput('Search coupons...', 'data-spui-table-filter="#couponsTableactive"'))}
          ${panel('scheduled', scheduled, 1, 14, 4, typeFilter() + searchInput('Search coupons...', 'data-spui-table-filter="#couponsTablescheduled"'))}
          ${panel('expired', expired, 1, 58, 4, typeFilter() + searchInput('Search coupons...', 'data-spui-table-filter="#couponsTableexpired"'))}
        </div>
      </section>`;
  return appPage({ title: 'Coupons', active: 'coupons', content });
}

export function createCouponPage() {
  const options = [
    ['percentage', 'percentage', 'Percentage', 'Take a percentage off the order total'],
    ['shipping', 'truck', 'Free Shipping', 'Waive the shipping fee for an order'],
    ['price', 'dollar', 'Price Discount', 'Take a fixed amount off the order'],
    ['active', 'check-circle', 'Active', 'Activate the coupon right after saving']
  ];
  const content = `${pageHeader('Create Coupon', {
    back: { label: 'Back', href: 'coupons.html' },
    actions: `<button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-toast="Changes discarded" data-spui-toast-type="neutral">Cancel</button>
          <button class="spui-btn spui-btn--md" type="button" data-spui-toast="Changes saved">Save</button>`
  })}
      <form class="spui-card" onsubmit="return false">
        <div class="spui-form-section">
          <h2 class="spui-form-section__title">Coupon Information</h2>
          <p class="spui-form-section__desc">Give your coupon a memorable code and a short description.</p>
          <div class="spui-form-grid">
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Coupon Code <span class="spui-required">*</span></span><div class="spui-input-wrap"><span class="spui-input-icon">${icon('ticket', { size: 20 })}</span><input class="spui-input" type="text" value="SUMMER25"></div></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Description</span><input class="spui-input" type="text" placeholder="Summer sale — 25% off all clothing"></label>
          </div>
        </div>
        <div class="spui-form-section">
          <h2 class="spui-form-section__title">Discount Type</h2>
          <p class="spui-form-section__desc">Choose how this coupon reduces the order total.</p>
          <div class="spui-option-cards">
${options.map(([val, ic, title, desc], i) => `            <label class="spui-option-card" title="${desc}">
              <input type="radio" name="couponType" value="${val}"${i === 0 ? ' checked' : ''}>
              <span class="spui-option-card__icon">${icon(ic, { size: 20 })}</span>
              <span class="spui-option-card__title">${title}</span>
            </label>`).join('\n')}
          </div>
        </div>
        <div class="spui-form-section">
          <h2 class="spui-form-section__title">Coupon Rules</h2>
          <p class="spui-form-section__desc">Control how and when the coupon can be redeemed.</p>
          <div class="spui-form-grid">
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Amount</span><div class="spui-input-wrap"><span class="spui-input-icon">${icon('percent', { size: 20 })}</span><input class="spui-input" type="number" value="25" min="0"></div></label>
            <div class="spui-field spui-field--lg"><span class="spui-field__label">Applies To</span>${dropdown('Applies to', ['Entire order', 'Specific products', 'Specific categories'], { selected: 'Entire order' })}</div>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Minimum Spend</span><input class="spui-input" type="number" placeholder="0.00" min="0"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Maximum Discount</span><input class="spui-input" type="number" placeholder="No limit" min="0"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Usage Limit</span><input class="spui-input" type="number" placeholder="1000"></label>
            <label class="spui-field spui-field--lg"><span class="spui-field__label">Expiry Date</span><input class="spui-input" type="date" value="2026-08-31"></label>
          </div>
          <div class="spui-d-flex spui-gap-8 spui-flex-wrap spui-mt-6">
            <label class="spui-check"><input type="checkbox"><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Exclude sale items</span></label>
            <label class="spui-check"><input type="checkbox" checked><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Limit one use per customer</span></label>
            <label class="spui-check"><input type="checkbox" checked><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>Show coupon on storefront</span></label>
          </div>
        </div>
        <div class="spui-actionbar">
          <a class="spui-btn spui-btn--white spui-btn--md" href="coupons.html">Cancel</a>
          <button class="spui-btn spui-btn--md" type="submit" data-spui-toast="Coupon saved">Save Coupon</button>
        </div>
      </form>`;
  return appPage({ title: 'Create Coupon', active: 'coupons', content });
}

/* ============================================================================
   EMPTY STATES
   ============================================================================ */
export function emptyPages() {
  const base = { button: { label: 'Add New', icon: 'plus' } };
  return {
    'pages/products-empty.html': emptyState({ ...base, active: 'products', title: 'Products', heading: 'No Products Found Yet', text: 'Looks like you have not added any products yet. Start by adding your first product to your catalog.', button: { label: 'Add Product', icon: 'plus', href: 'add-product.html' } }),
    'pages/orders-empty.html': emptyState({ ...base, active: 'orders', title: 'Orders', heading: 'No Orders Found Yet', text: 'You have not received any orders yet. Once customers start buying, their orders will appear here.', button: { label: 'Add Order', icon: 'plus', href: 'orders.html' }, iconName: 'invoice' }),
    'pages/categories-empty.html': emptyState({ ...base, active: 'categories', title: 'Categories', heading: 'No Categories Found Yet', text: 'Organize your catalog by creating categories. Categories help customers browse your products faster.', button: { label: 'Create Category', icon: 'plus', href: 'create-category.html' }, iconName: 'folder' }),
    'pages/customers-empty.html': emptyState({ ...base, active: 'customers', title: 'Customers', heading: 'No Customers Found Yet', text: 'Your customer list is empty. Add customers manually or invite them to create an account in your store.', button: { label: 'Add Customer', icon: 'user-plus', href: 'add-customer.html' }, iconName: 'users' })
  };
}
