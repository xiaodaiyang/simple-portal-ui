// simple-portal-ui — Components showcase (all 10 groups + General)
import { icon, avatar, productThumb, illustration } from '../lib.mjs';
import { docsPage, docsSection, demo } from './layout.mjs';

/* ---- tiny builders ---------------------------------------------------------- */
const btn = (label, { variant = 'primary', size = 'lg', iconName = '', iconOnly = false, attrs = '' } = {}) => {
  const cls = ['spui-btn', `spui-btn--${variant}`, size !== 'lg' ? `spui-btn--${size}` : '', iconOnly ? 'spui-btn--icon-only' : iconName ? 'spui-btn--icon' : ''].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" ${attrs}>${iconName ? icon(iconName, { size: size === 'sm' ? 20 : 24 }) : ''}${iconOnly ? '<span class="spui-sr-only">Action</span>' : `<span>${label}</span>`}</button>`;
};

const field = ({ label, size = 'md', placeholder = 'Placeholder', iconName = '', type = 'text', value = '', state = '', action = '', help = '', disabled = false, media = false } = {}) => {
  const inputCls = ['spui-input', size === 'lg' ? 'spui-input--lg' : '', size === 'sm' ? 'spui-input--sm' : '', state === 'error' ? 'spui-input--error' : '', state === 'success' ? 'spui-input--success' : ''].filter(Boolean).join(' ');
  return `<label class="spui-field${size === 'lg' ? ' spui-field--lg' : ''}${state === 'error' ? ' spui-field--error' : ''}">
          <span class="spui-field__label">${label}</span>
          <span class="spui-input-wrap">
            ${iconName ? `<span class="spui-input-icon">${icon(iconName, { size: 20 })}</span>` : ''}
            ${media ? `<span class="spui-input-media">${icon('image', { size: 16 })}</span>` : ''}
            <input class="${inputCls}" type="${type}" placeholder="${placeholder}"${value ? ` value="${value}"` : ''}${disabled ? ' disabled' : ''}${state === 'filled' ? ' value="Filled value"' : ''}>
            ${action}
          </span>
          ${help ? `<span class="spui-field__hint">${help}</span>` : ''}
        </label>`;
};

const dropdown = ({ label = 'Select option', size = 'md', iconName = '', options = ['Option one', 'Option two', 'Option three'], selected = '' } = {}) => {
  const cls = ['spui-dropdown', size === 'lg' ? 'spui-dropdown--lg' : '', size === 'sm' ? 'spui-dropdown--sm' : ''].filter(Boolean).join(' ');
  return `<div class="${cls}">
          <button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-haspopup="listbox" aria-expanded="false">
            ${iconName ? icon(iconName, { size: 20 }) : ''}<span class="spui-dropdown__value${selected ? '' : ' is-placeholder'}">${selected || label}</span>${icon('chevron-down', { size: 20 })}
          </button>
          <div class="spui-dropdown__menu" role="listbox">${options.map((o) => `<button type="button" class="spui-dropdown__item${o === selected ? ' is-selected' : ''}" data-value="${o}">${o}</button>`).join('')}</div>
        </div>`;
};

const alertBox = (text, { tone = 'primary', light = false, dismiss = true } = {}) => `<div class="spui-alert${light ? ' spui-alert--light' : ''} spui-alert--${tone}" role="status">${icon(tone === 'success' ? 'check-circle' : tone === 'warning' ? 'alert-triangle' : tone === 'danger' ? 'alert-circle' : tone === 'neutral' ? 'info' : 'info', { size: 20 })}<span class="spui-alert__text">${text}</span>${dismiss ? `<button class="spui-alert__close" type="button" data-spui-dismiss aria-label="Dismiss">${icon('close', { size: 18 })}</button>` : ''}</div>`;

const toastBox = (text, { tone = '', light = false } = {}) => `<div class="spui-toast${light ? ' spui-toast--light' : ''}${tone ? ' spui-toast--' + tone : ''}" role="status">${icon(tone === 'success' ? 'check-circle' : tone === 'warning' ? 'alert-triangle' : tone === 'danger' ? 'alert-circle' : 'info', { size: 20, cls: 'spui-toast__icon' })}<span class="spui-toast__text">${text}</span><button class="spui-toast__close" type="button" data-spui-dismiss aria-label="Dismiss">${icon('close', { size: 18 })}</button></div>`;

/* ---- 01 · Buttons -------------------------------------------------------------- */
function buttonSection() {
  const variants = [['primary', 'Primary'], ['secondary', 'Secondary'], ['white', 'White'], ['destructive', 'Destructive'], ['destructive-secondary', 'Destructive Secondary']];
  const sizes = [['lg', 'Large · 48px'], ['md', 'Medium · 40px'], ['sm', 'Small · 36px']];
  const body = `
${demo('Sizes', `
            <div class="docs-stack">
${sizes.map(([s, label]) => `              <div><div class="docs-label">${label}</div>
                <div class="docs-row">
                  ${btn('Button', { size: s })}
                  ${btn('Button', { size: s, variant: 'secondary' })}
                  ${btn('Button', { size: s, iconName: 'plus' })}
                  ${btn('Button', { size: s, iconName: 'download', variant: 'secondary' })}
                  ${btn('', { size: s, iconName: 'settings-sliders', iconOnly: true, variant: 'white' })}
                </div>
              </div>`).join('\n')}
            </div>`)}

${demo('Variants × compositions', `
            <div class="docs-stack">
              <div><div class="docs-label">Large · Regular / Icon / Icon only</div>
                <div class="docs-row">
${variants.map(([v, l]) => btn(l, { variant: v })).join('\n                  ')}
                </div>
              </div>
              <div><div class="docs-label">Medium</div>
                <div class="docs-row">
${variants.map(([v, l]) => btn(l, { variant: v, size: 'md', iconName: v === 'primary' ? 'plus' : v === 'destructive' ? 'trash' : v === 'secondary' ? 'edit' : '' })).join('\n                  ')}
                </div>
              </div>
              <div><div class="docs-label">Small</div>
                <div class="docs-row">
${variants.map(([v, l]) => btn(l, { variant: v, size: 'sm' })).join('\n                  ')}
                </div>
              </div>
              <div><div class="docs-label">Icon only</div>
                <div class="docs-row">
                  ${btn('', { iconName: 'plus', iconOnly: true })}
                  ${btn('', { iconName: 'edit', iconOnly: true, variant: 'secondary' })}
                  ${btn('', { iconName: 'trash', iconOnly: true, variant: 'destructive-secondary' })}
                  ${btn('', { iconName: 'more-horizontal', iconOnly: true, variant: 'white', size: 'md' })}
                </div>
              </div>
            </div>`)}

${demo('Button examples — social, payment, regular, destructive, icon', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Social</div><div class="docs-stack" style="gap:12px;width:225px">
                <button class="spui-btn spui-btn--google spui-btn--icon spui-btn--block" type="button">${icon('google', { size: 24 })}<span>Google</span></button>
                <button class="spui-btn spui-btn--facebook spui-btn--icon spui-btn--block" type="button">${icon('facebook', { size: 24 })}<span>Facebook</span></button>
              </div></div>
              <div><div class="docs-label">Payment</div><div class="docs-stack" style="gap:12px;width:209px">
                <button class="spui-btn spui-btn--apple spui-btn--icon spui-btn--block" type="button">${icon('apple', { size: 24 })}<span>Apple Pay</span></button>
                <button class="spui-btn spui-btn--paypal spui-btn--icon spui-btn--block" type="button">${icon('paypal', { size: 24 })}<span>PayPal</span></button>
              </div></div>
              <div><div class="docs-label">Regular</div><div class="docs-stack" style="gap:12px;width:190px">
                <button class="spui-btn spui-btn--block" type="button">Place Order</button>
                <button class="spui-btn spui-btn--secondary spui-btn--block" type="button">Continue Shopping</button>
              </div></div>
              <div><div class="docs-label">Destructive</div><div class="docs-stack" style="gap:12px">
                <button class="spui-btn spui-btn--destructive spui-btn--icon" type="button">${icon('trash', { size: 24 })}<span>Delete</span></button>
                <button class="spui-btn spui-btn--destructive-secondary spui-btn--icon" type="button">${icon('trash', { size: 24 })}<span>Remove</span></button>
              </div></div>
              <div><div class="docs-label">Icon buttons</div><div class="docs-row" style="gap:8px;width:184px">
                ${btn('', { iconName: 'search', iconOnly: true })}
                ${btn('', { iconName: 'bell', iconOnly: true, variant: 'secondary' })}
                ${btn('', { iconName: 'share', iconOnly: true, variant: 'white' })}
                ${btn('', { iconName: 'trash', iconOnly: true, variant: 'destructive' })}
              </div></div>
            </div>`)}

${demo('States', `
            <div class="docs-row">
              <div><div class="docs-label">Default</div>${btn('Button')}</div>
              <div><div class="docs-label">Hover (simulated)</div>${btn('Button', { attrs: 'style="background:var(--spui-primary-90)"' })}</div>
              <div><div class="docs-label">Active (simulated)</div>${btn('Button', { attrs: 'style="background:var(--spui-primary-80)"' })}</div>
              <div><div class="docs-label">Disabled</div>${btn('Button', { attrs: 'disabled' })}</div>
              <div><div class="docs-label">Focus</div>${btn('Button', { attrs: 'style="box-shadow:var(--spui-shadow-focus)"' })}</div>
              <div><div class="docs-label">Loading</div>${btn('Loading', { iconName: 'loader' })}</div>
            </div>`, { code: `<button class="spui-btn spui-btn--md spui-btn--icon" type="button">\n  <svg class="spui-icon">…</svg><span>Button</span>\n</button>` })}

          <div class="docs-item docs-sub"><div class="docs-label">Variants</div><div class="docs-row">${variants.map(([v]) => `<span class="spui-badge${v === 'white' ? ' spui-badge--neutral' : ''}">.spui-btn--${v}</span>`).join(' ')}</div></div>
          <div class="docs-item docs-sub"><div class="docs-label">Classes</div><div class="docs-row">${['--lg (48px)', '--md (40px)', '--sm (36px)', '--icon', '--icon-only', '--block', '--pill', '--ghost', '--link'].map((c) => `<code class="spui-tag">.spui-btn${c.split(' ')[0]}</code>`).join(' ')}</div></div>`;
  return docsSection('button', '01 · Buttons', 'Button', 'Five variants, three sizes and three compositions (regular, icon + label, icon only). All states are styled with CSS so hover, active and focus work without JavaScript.', body);
}

/* ---- 02 · Input ------------------------------------------------------------------ */
function inputSection() {
  const eyeAction = `<button class="spui-input-action" type="button" aria-label="Show password">${icon('eye', { size: 20 })}</button>`;
  const body = `
${demo('Input sizes', `
            <div class="docs-stack">
              <div><div class="docs-label">Large · 44px control</div><div class="docs-row docs-row--start">
                ${field({ label: 'Email Address', size: 'lg', placeholder: 'Enter your email', type: 'email' })}
                ${field({ label: 'Search', size: 'lg', placeholder: 'Search…', iconName: 'search' })}
              </div></div>
              <div><div class="docs-label">Medium · 40px control</div><div class="docs-row docs-row--start">
                ${field({ label: 'Email Address', placeholder: 'Enter your email', type: 'email' })}
                ${field({ label: 'Search', placeholder: 'Search…', iconName: 'search' })}
              </div></div>
              <div><div class="docs-label">Small · 36px control</div><div class="docs-row docs-row--start">
                ${field({ label: 'Email Address', size: 'sm', placeholder: 'Enter your email', type: 'email' })}
                ${field({ label: 'Search', size: 'sm', placeholder: 'Search…', iconName: 'search' })}
              </div></div>
            </div>`)}

${demo('Input types', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Regular Input</div>${field({ label: 'Full Name', placeholder: 'X\'eriya Ponald' })}</div>
              <div><div class="docs-label">Icon Input</div>${field({ label: 'Email Address', placeholder: 'name@example.com', iconName: 'mail' })}</div>
              <div><div class="docs-label">Media Input</div>${field({ label: 'Product', placeholder: 'Men Grey Hoodie', media: true })}</div>
              <div><div class="docs-label">Search Input</div><label class="spui-search" style="width:350px">${icon('search', { size: 20 })}<span class="spui-sr-only">Search</span><input type="search" placeholder="Search anything..."></label></div>
              <div><div class="docs-label">Password Input</div>${field({ label: 'Password', placeholder: 'Enter password', type: 'password', action: eyeAction })}</div>
              <div><div class="docs-label">Number Input</div>
                <label class="spui-field"><span class="spui-field__label">Quantity</span>
                  <span class="spui-number"><button class="spui-number__btn" type="button" data-spui-number-btn="down" aria-label="Decrease">${icon('minus', { size: 18 })}</button><input type="number" value="1" min="1" max="99" aria-label="Quantity"><button class="spui-number__btn" type="button" data-spui-number-btn="up" aria-label="Increase">${icon('plus', { size: 18 })}</button></span>
                </label>
              </div>
              <div><div class="docs-label">Text Area</div><label class="spui-field"><span class="spui-field__label">Description</span><textarea class="spui-textarea" placeholder="Write a short description..."></textarea></label></div>
              <div><div class="docs-label">Native Select</div><label class="spui-field"><span class="spui-field__label">Country</span><select class="spui-select-native" style="width:350px"><option>United States</option><option>United Kingdom</option><option>Germany</option></select></label></div>
            </div>`)}

${demo('Input states', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Default</div>${field({ label: 'Label', placeholder: 'Placeholder text' })}</div>
              <div><div class="docs-label">Filled</div>${field({ label: 'Label', state: 'filled' })}</div>
              <div><div class="docs-label">Focus</div><label class="spui-field"><span class="spui-field__label">Label</span><span class="spui-input-wrap"><input class="spui-input is-focus" type="text" value="Focused input" style="border-color:var(--spui-primary-100);box-shadow:var(--spui-shadow-focus)"></span></label></div>
              <div><div class="docs-label">Disabled</div>${field({ label: 'Label', placeholder: 'Disabled input', disabled: true })}</div>
              <div><div class="docs-label">Success</div>${field({ label: 'Label', state: 'success', value: 'Verified email', help: 'Looks good!' })}</div>
              <div><div class="docs-label">Error</div>${field({ label: 'Label', state: 'error', value: 'invalid-email', help: 'Please enter a valid email address.' })}</div>
            </div>`, { code: `<label class="spui-field spui-field--lg">\n  <span class="spui-field__label">Email Address</span>\n  <span class="spui-input-wrap">\n    <span class="spui-input-icon">…</span>\n    <input class="spui-input" type="email" placeholder="name@example.com">\n  </span>\n  <span class="spui-field__hint">We never share your email.</span>\n</label>` })}`;
  return docsSection('input', '02 · Forms', 'Input', 'Text fields in three sizes and eight types — regular, icon, media, search, password, number, textarea and native select — with default, filled, focus, disabled, success and error states.', body);
}

/* ---- 03 · Dropdown ------------------------------------------------------------------ */
function dropdownSection() {
  const body = `
${demo('Dropdown sizes', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Large</div><div class="docs-row">${dropdown({ size: 'lg', label: 'Select category' })}${dropdown({ size: 'lg', iconName: 'globe', label: 'Language' })}</div></div>
              <div><div class="docs-label">Medium</div><div class="docs-row">${dropdown({ size: 'md', label: 'Select category' })}${dropdown({ size: 'md', iconName: 'globe', label: 'Language' })}</div></div>
              <div><div class="docs-label">Small</div><div class="docs-row">${dropdown({ size: 'sm', label: 'Select category' })}${dropdown({ size: 'sm', iconName: 'globe', label: 'Language' })}</div></div>
            </div>
            <p class="spui-body-sm spui-text-muted spui-mt-6">Click a dropdown to open it. Selection is handled by <code>data-spui-dropdown-toggle</code> and updates the label automatically.</p>`)}
${demo('Dropdown states', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Default</div>${dropdown({ label: 'Placeholder' })}</div>
              <div><div class="docs-label">Selected</div>${dropdown({ label: 'Selected', selected: 'Option two' })}</div>
              <div><div class="docs-label">Open</div><div class="spui-dropdown is-open"><button type="button" class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-expanded="true"><span class="spui-dropdown__value">Option one</span>${icon('chevron-down', { size: 20 })}</button><div class="spui-dropdown__menu" role="listbox">${['Option one', 'Option two', 'Option three'].map((o, i) => `<button type="button" class="spui-dropdown__item${i === 0 ? ' is-selected' : ''}" data-value="${o}">${o}</button>`).join('')}</div></div></div>
              <div><div class="docs-label">Disabled</div><div class="spui-dropdown"><button type="button" class="spui-dropdown__toggle" disabled style="opacity:.55;cursor:not-allowed"><span class="spui-dropdown__value is-placeholder">Disabled</span>${icon('chevron-down', { size: 20 })}</button></div></div>
            </div>`, { code: `<div class="spui-dropdown">\n  <button class="spui-dropdown__toggle" data-spui-dropdown-toggle aria-expanded="false">\n    <span class="spui-dropdown__value is-placeholder">Select option</span>\n    <svg class="spui-icon">…</svg>\n  </button>\n  <div class="spui-dropdown__menu">\n    <button class="spui-dropdown__item" data-value="Option one">Option one</button>\n  </div>\n</div>` })}`;
  return docsSection('dropdown', '03 · Forms', 'Dropdown', 'Custom select menus in three sizes with regular and icon variants. The menu opens on click and updates the displayed value.', body);
}

/* ---- 04 · Selection -------------------------------------------------------------------- */
function selectionSection() {
  const check = (label, attrs = '') => `<label class="spui-check"><input type="checkbox" ${attrs}><span class="spui-check__box">${icon('check', { size: 14 })}</span><span>${label}</span></label>`;
  const radio = (label, name, attrs = '') => `<label class="spui-radio"><input type="radio" name="${name}" ${attrs}><span class="spui-radio__dot"></span><span>${label}</span></label>`;
  const sw = (label, size = '', attrs = '') => `<label class="spui-switch${size ? ' spui-switch--' + size : ''}"><input type="checkbox" ${attrs}><span class="spui-switch__track"></span><span>${label}</span></label>`;
  const body = `
${demo('Checkbox', `
            <div class="docs-row" style="gap:28px">
              ${check('Unchecked')}
              ${check('Checked', 'checked')}
              ${check('Indeterminate', 'data-indeterminate')}
              ${check('Disabled', 'disabled')}
              ${check('Checked disabled', 'checked disabled')}
              ${check('Checked + link', 'checked')}
            </div>`, { code: `<label class="spui-check">\n  <input type="checkbox" checked>\n  <span class="spui-check__box">✓</span>\n  <span>Label</span>\n</label>` })}

${demo('Radio', `
            <div class="docs-row" style="gap:28px">
              ${radio('Default', 'r1')}
              ${radio('Selected', 'r1', 'checked')}
              ${radio('Second option', 'r1')}
              ${radio('Disabled', 'r2', 'disabled')}
              ${radio('Selected disabled', 'r3', 'checked disabled')}
            </div>`)}

${demo('Toggle (switch)', `
            <div class="docs-stack">
              <div><div class="docs-label">Sizes</div><div class="docs-row" style="gap:28px">
                ${sw('Large', 'lg', 'checked')}${sw('Medium', '')}${sw('Small', 'sm', 'checked')}
              </div></div>
              <div><div class="docs-label">States</div><div class="docs-row" style="gap:28px">
                ${sw('Off')}${sw('On', '', 'checked')}${sw('Disabled', '', 'disabled')}${sw('On disabled', '', 'checked disabled')}
              </div></div>
            </div>`)}

${demo('Selector', `
            <div class="docs-stack">
              <div><div class="docs-label">Sizes</div><div class="docs-row">
                <label class="spui-selector spui-selector--lg"><input type="checkbox" checked><span class="spui-selector__dot"></span><span class="spui-selector__label">Large</span></label>
                <label class="spui-selector"><input type="checkbox" checked><span class="spui-selector__dot"></span><span class="spui-selector__label">Medium</span></label>
                <label class="spui-selector"><input type="checkbox"><span class="spui-selector__dot"></span><span class="spui-selector__label">Unchecked</span></label>
                <label class="spui-selector spui-selector--sm"><input type="checkbox" checked><span class="spui-selector__dot"></span><span class="spui-selector__label">Small</span></label>
                <label class="spui-selector"><input type="checkbox" disabled><span class="spui-selector__dot"></span><span class="spui-selector__label">Disabled</span></label>
              </div></div>
            </div>`)}
${demo('Slider', `
            <div class="docs-row" style="gap:48px">
              <div><div class="docs-label">One handle</div>
                <div class="spui-slider" data-spui-slider><div class="spui-slider__track"></div><div class="spui-slider__fill"></div><input type="range" min="0" max="100" value="60" aria-label="Value"></div>
              </div>
              <div><div class="docs-label">Two handles (range)</div>
                <div class="spui-slider" data-spui-slider><div class="spui-slider__track"></div><div class="spui-slider__fill"></div><input type="range" min="0" max="100" value="25" aria-label="Minimum"><input type="range" min="0" max="100" value="70" aria-label="Maximum"></div>
              </div>
            </div>`)}
${demo('Advanced toggle (segmented control)', `
            <div class="docs-stack">
              <div><div class="docs-label">Large</div><div class="spui-segmented spui-segmented--lg" role="tablist">${['Day', 'Week', 'Month'].map((l, i) => `<button type="button" class="spui-segmented__item${i === 1 ? ' is-active' : ''}" data-spui-segment="${l}" role="tab" aria-selected="${i === 1}">${l}</button>`).join('')}</div></div>
              <div><div class="docs-label">Medium</div><div class="spui-segmented" role="tablist">${['Monthly', 'Yearly'].map((l, i) => `<button type="button" class="spui-segmented__item${i === 0 ? ' is-active' : ''}" data-spui-segment="${l}" role="tab" aria-selected="${i === 0}">${l}</button>`).join('')}</div></div>
              <div><div class="docs-label">Small</div><div class="spui-segmented spui-segmented--sm" role="tablist">${['List', 'Grid', 'Board'].map((l, i) => `<button type="button" class="spui-segmented__item${i === 0 ? ' is-active' : ''}" data-spui-segment="${l}" role="tab" aria-selected="${i === 0}">${l}</button>`).join('')}</div></div>
            </div>`)}`;
  return docsSection('selection', '04 · Forms', 'Selection', 'Checkboxes, radios, switches, selectable chips, sliders and segmented controls — all keyboard accessible and animated with CSS only.', body);
}

/* ---- 05 · Navigation ---------------------------------------------------------------------- */
function navigationSection() {
  const tabs = (labels, { icons = false, active = 0 } = {}) => `<div class="spui-tabs" role="tablist">${labels.map((l, i) => `<button class="spui-tab${i === active ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === active}">${icons ? icon(['home', 'bar-chart', 'users', 'settings-sliders'][i] || 'star', { size: 20 }) : ''}<span>${l}</span></button>`).join('')}</div>`;
  const stepsHtml = (count, active = 1) => `<div class="spui-steps">${Array.from({ length: count }, (_, i) => `<div class="spui-step${i === active ? ' is-active' : i < active ? ' is-done' : ''}"><span class="spui-step__num">${i < active ? icon('check', { size: 16 }) : i + 1}</span><span class="spui-step__title">Step ${i + 1}</span></div>`).join('')}</div>`;
  const vsteps = (count, active = 1) => `<div class="spui-steps spui-steps--vertical">${Array.from({ length: count }, (_, i) => `<div class="spui-step${i === active ? ' is-active' : i < active ? ' is-done' : ''}"><span class="spui-step__num">${i < active ? icon('check', { size: 16 }) : i + 1}</span><div class="spui-step__body"><div class="spui-step__title">Step ${i + 1}</div><div class="spui-step__desc">${i < active ? 'Completed' : i === active ? 'In progress' : 'Up next'}</div></div></div>`).join('')}</div>`;
  const seg = (n, active, size = 'lg') => `<div class="spui-stepper spui-stepper--${size}">${Array.from({ length: n }, (_, i) => `<span class="spui-stepper__seg${i < active ? ' is-active' : ''}"></span>`).join('')}</div>`;

  const body = `
${demo('Horizontal tabs', `
            <div class="docs-stack">
              <div><div class="docs-label">Regular tabs</div>${tabs(['Overview', 'Orders', 'Products', 'Customers'])}</div>
              <div><div class="docs-label">Icon tabs</div>${tabs(['Overview', 'Reports', 'Customers', 'Settings'], { icons: true, active: 1 })}</div>
              <div><div class="docs-label">Pills</div><div class="spui-tabs spui-tabs--pills" role="tablist"><button class="spui-tab is-active" type="button" role="tab" aria-selected="true">All</button><button class="spui-tab" type="button" role="tab" aria-selected="false">Active</button><button class="spui-tab" type="button" role="tab" aria-selected="false">Archived</button></div></div>
            </div>
            <p class="spui-body-sm spui-text-muted spui-mt-4">Add <code>data-spui-tab data-spui-target="panel"</code> inside a <code>[data-spui-tabs="#panels"]</code> wrapper to switch panels.</p>`)}

${demo('Vertical tabs', `
            <div class="docs-row docs-row--start" style="gap:48px">
              <div class="spui-vtabs" role="tablist">${['General', 'Security', 'Notifications', 'Billing'].map((l, i) => `<button class="spui-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 0}">${icon(['settings-sliders', 'shield', 'bell', 'credit-card'][i], { size: 20 })}<span>${l}</span></button>`).join('')}</div>
              <div class="spui-vtabs" role="tablist">${['General', 'Security', 'Notifications', 'Billing'].map((l, i) => `<button class="spui-tab${i === 1 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${i === 1}">${l}</button>`).join('')}</div>
            </div>`)}

${demo('Breadcrumbs', `
            <div class="docs-stack">
              <nav class="spui-breadcrumb" aria-label="Breadcrumb"><span class="spui-breadcrumb__item"><a href="#">Home</a></span><span class="spui-breadcrumb__sep">${icon('chevron-right', { size: 16 })}</span><span class="spui-breadcrumb__item"><a href="#">Products</a></span><span class="spui-breadcrumb__sep">${icon('chevron-right', { size: 16 })}</span><span class="spui-breadcrumb__item"><a href="#">Categories</a></span><span class="spui-breadcrumb__sep">${icon('chevron-right', { size: 16 })}</span><span class="spui-breadcrumb__item is-current" aria-current="page">Women Clothes</span></nav>
              <nav class="spui-breadcrumb" aria-label="Breadcrumb"><span class="spui-breadcrumb__item"><a href="#">Orders</a></span><span class="spui-breadcrumb__sep">${icon('chevron-right', { size: 16 })}</span><span class="spui-breadcrumb__item"><a href="#">#ORD-7841</a></span><span class="spui-breadcrumb__sep">${icon('chevron-right', { size: 16 })}</span><span class="spui-breadcrumb__item is-current" aria-current="page">Invoice</span></nav>
            </div>`)}

${demo('Pagination', `
            <div class="docs-stack">
              <div><div class="docs-label">Eight items</div>
                <nav class="spui-pagination" aria-label="Pagination"><button class="spui-page-btn" type="button" aria-label="Previous">${icon('chevron-left', { size: 18 })}</button>${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button class="spui-page-btn${n === 2 ? ' is-active' : ''}" type="button"${n === 2 ? ' aria-current="page"' : ''}>${n}</button>`).join('')}<button class="spui-page-btn" type="button" aria-label="Next">${icon('chevron-right', { size: 18 })}</button></nav>
              </div>
              <div><div class="docs-label">Compact with ellipsis</div>
                <nav class="spui-pagination" aria-label="Pagination"><button class="spui-page-btn" type="button" aria-label="Previous">${icon('chevron-left', { size: 18 })}</button><button class="spui-page-btn" type="button">1</button><button class="spui-page-btn is-active" type="button" aria-current="page">2</button><button class="spui-page-btn" type="button">3</button><span class="spui-page-btn spui-page-btn--ellipsis">…</span><button class="spui-page-btn" type="button">24</button><button class="spui-page-btn" type="button" aria-label="Next">${icon('chevron-right', { size: 18 })}</button></nav>
              </div>
            </div>`)}

${demo('Horizontal steps', `
            <div class="docs-stack">
              <div><div class="docs-label">Five steps</div>${stepsHtml(5, 2)}</div>
              <div><div class="docs-label">Three steps</div>${stepsHtml(3, 1)}</div>
            </div>`)}

${demo('Vertical steps', `
            <div class="docs-row docs-row--start" style="gap:48px">
              <div><div class="docs-label">Four steps</div>${vsteps(4, 2)}</div>
              <div><div class="docs-label">Three steps</div>${vsteps(3, 1)}</div>
            </div>`)}

${demo('Progress indicator', `
            <div class="docs-row" style="gap:48px">
              <div><div class="docs-label">Large (4 steps)</div>${seg(4, 3, 'lg')}</div>
              <div><div class="docs-label">Medium (4 steps)</div>${seg(4, 2, 'md')}</div>
              <div><div class="docs-label">Small (4 steps)</div>${seg(4, 1, 'sm')}</div>
            </div>`)}

${demo('Accordion', `
            <div class="docs-stack">
              <div><div class="docs-label">Large</div>
                <div class="spui-accordion spui-accordion--lg" data-spui-single>
                  ${[['What is Simple Portal?', 'A dependency-free admin UI kit you can open, read and learn from.', true], ['Do I need a build step?', 'No. Link the CSS and JS files and open any page in a browser.', false], ['Can I use it commercially?', 'Yes — it is released under the MIT License.', false]].map(([q, a, open]) => `<div class="spui-accordion__item${open ? ' is-open' : ''}"><button class="spui-accordion__trigger" type="button" aria-expanded="${open}" data-spui-accordion-trigger><span>${q}</span>${icon('chevron-down', { size: 20 })}</button><div class="spui-accordion__panel"><div><div class="spui-accordion__content">${a}</div></div></div></div>`).join('')}
                </div>
              </div>
              <div><div class="docs-label">Small</div>
                <div class="spui-accordion spui-accordion--sm">
                  ${[['Shipping rates', 'Free shipping on orders over $50.'], ['Returns policy', '30-day hassle-free returns on all items.']].map(([q, a]) => `<div class="spui-accordion__item"><button class="spui-accordion__trigger" type="button" aria-expanded="false" data-spui-accordion-trigger><span>${q}</span>${icon('chevron-down', { size: 18 })}</button><div class="spui-accordion__panel"><div><div class="spui-accordion__content">${a}</div></div></div></div>`).join('')}
                </div>
              </div>
            </div>`)}

${demo('Side navigation', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Light</div>
                <nav class="spui-side-nav-demo" style="width:255px;padding:16px;border-radius:var(--spui-radius-lg);background:var(--spui-bg-body)"><a class="spui-nav-item is-active" href="#">${icon('home', { size: 22 })}<span>Dashboard</span></a><a class="spui-nav-item" href="#">${icon('list', { size: 22 })}<span>Orders</span><span class="spui-nav-item__badge">16</span></a><a class="spui-nav-item" href="#">${icon('tag', { size: 22 })}<span>Products</span></a><a class="spui-nav-item" href="#">${icon('users', { size: 22 })}<span>Customers</span></a></nav>
              </div>
              <div><div class="docs-label">Dark</div>
                <nav style="width:255px;padding:16px;border-radius:var(--spui-radius-lg);background:#131523"><a class="spui-nav-item is-active" href="#">${icon('home', { size: 22 })}<span>Dashboard</span></a><a class="spui-nav-item" style="color:#b6bcd4" href="#">${icon('list', { size: 22 })}<span>Orders</span></a><a class="spui-nav-item" style="color:#b6bcd4" href="#">${icon('tag', { size: 22 })}<span>Products</span></a></nav>
              </div>
              <div><div class="docs-label">White</div>
                <nav style="width:255px;padding:16px;border-radius:var(--spui-radius-lg);background:#fff;border:1px solid var(--spui-border)"><a class="spui-nav-item is-active" href="#">${icon('home', { size: 22 })}<span>Dashboard</span></a><a class="spui-nav-item" href="#">${icon('list', { size: 22 })}<span>Orders</span></a></nav>
              </div>
            </div>`)}

${demo('Top navigation', `
            <div class="docs-stack">
              <div class="docs-demo--flush" style="border:1px solid var(--spui-border);border-radius:var(--spui-radius-lg);overflow:hidden">
                <div class="spui-topnav" style="border:0;border-radius:0"><a class="spui-topbar__brand" style="width:auto;padding-left:0" href="#"><span class="spui-brand-mark">${icon('sparkles', { size: 20 })}</span><span>Simple Portal</span></a><label class="spui-topbar__search">${icon('search', { size: 22 })}<input type="search" placeholder="Search..."></label><span class="spui-topnav__spacer"></span><button class="spui-topbar__icon-btn" type="button" aria-label="Messages">${icon('message', { size: 22 })}</button><button class="spui-topbar__icon-btn" type="button" aria-label="Notifications">${icon('bell', { size: 22 })}</button>${avatar('XP', { size: 36, tone: 'purple' })}</div>
              </div>
              <div class="docs-demo--flush" style="border:1px solid var(--spui-border);border-radius:var(--spui-radius-lg);overflow:hidden">
                <div class="spui-topnav spui-topnav--dark" style="border:0;border-radius:0"><a class="spui-topbar__brand" href="#"><span class="spui-brand-mark">${icon('sparkles', { size: 20 })}</span><span>Simple Portal</span></a><label class="spui-topbar__search">${icon('search', { size: 22 })}<input type="search" placeholder="Search..."></label><span class="spui-topnav__spacer"></span><button class="spui-topbar__icon-btn" type="button" aria-label="Messages">${icon('message', { size: 22 })}</button><button class="spui-topbar__icon-btn" type="button" aria-label="Notifications">${icon('bell', { size: 22 })}</button>${avatar('XP', { size: 36, tone: 'purple' })}</div>
              </div>
            </div>`)}`;
  return docsSection('navigation', '05 · Navigation', 'Navigation', 'Tabs, breadcrumbs, pagination, steps, progress indicators, accordions and both navigation bars used by the app shell.', body);
}

/* ---- 06 · Feedback -------------------------------------------------------------------------- */
function feedbackSection() {
  const tones = [['primary', 'Primary'], ['success', 'Success'], ['warning', 'Warning'], ['danger', 'Danger'], ['neutral', 'Neutral']];
  const body = `
${demo('Global notification — solid', `<div class="docs-stack">${tones.map(([t]) => alertBox(`<strong>${t} notification.</strong> This is a global notification banner.`, { tone: t })).join('\n')}</div>`)}
${demo('Global notification — light', `<div class="docs-stack">${tones.map(([t]) => alertBox(`<strong>${t} notification.</strong> This is a light notification banner.`, { tone: t, light: true })).join('\n')}</div>`)}

${demo('Floating notification (toast)', `
            <div class="docs-grid docs-grid--2">
              <div class="docs-stack">${tones.map(([t]) => toastBox(`<strong>${t}.</strong> Your changes have been saved.`, { tone: t })).join('\n')}</div>
              <div class="docs-stack">${tones.map(([t]) => toastBox(`<strong>${t}.</strong> Your changes have been saved.`, { tone: t, light: true })).join('\n')}</div>
            </div>
            <div class="docs-row spui-mt-6"><button class="spui-btn spui-btn--md" type="button" onclick="SPUI.toast('Product saved successfully', { type: 'success' })">Show live toast</button><button class="spui-btn spui-btn--secondary spui-btn--md" type="button" onclick="SPUI.toast('Could not connect to the server', { type: 'danger' })">Error toast</button></div>
            <p class="spui-body-sm spui-text-muted spui-mt-4">Call <code>SPUI.toast(message, { type, duration })</code> from any page.</p>`)}

${demo('Tooltips', `
            <div class="docs-row" style="gap:40px;padding:36px 12px">
              <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-tooltip="Tooltip on top" data-spui-placement="top">Tooltip Top</button>
              <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-tooltip="Tooltip on bottom" data-spui-placement="bottom">Tooltip Bottom</button>
              <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-tooltip="Tooltip on left" data-spui-placement="left">Tooltip Left</button>
              <button class="spui-btn spui-btn--white spui-btn--md" type="button" data-spui-tooltip="Tooltip on right" data-spui-placement="right">Tooltip Right</button>
            </div>
            <div class="docs-label spui-mt-6">Dark tooltip box</div>
            <div class="docs-row" style="gap:16px"><span class="spui-tooltip__box spui-tooltip__box--dark">Dark tooltip · always visible</span><span class="spui-tooltip__box">Light tooltip · always visible</span></div>
            <p class="spui-body-sm spui-text-muted spui-mt-4">Hover or focus any button above. Tooltips are pure CSS via <code>data-spui-tooltip="…"</code> and <code>data-spui-placement</code>.</p>`, { code: `<button data-spui-tooltip="Tooltip text" data-spui-placement="top">Hover me</button>` })}`;
  return docsSection('feedback', '06 · Feedback', 'Feedback', 'Global banners, floating toasts and tooltips in five semantic tones — each available as solid or light.', body);
}

/* ---- 07 · Tables ------------------------------------------------------------------------------ */
function tableSection() {
  const body = `
${demo('Table header', `
            <div class="docs-stack">
              <div><div class="docs-label">Light header</div>
                <table class="spui-table"><thead><tr><th>Name</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>Jessica Smith</td><td>24.05.2026</td><td>$124.97</td><td><span class="spui-badge spui-badge--success">Paid</span></td></tr></tbody></table>
              </div>
              <div><div class="docs-label">Solid header</div>
                <table class="spui-table spui-table--solid"><thead><tr><th>Name</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>Jessica Smith</td><td>24.05.2026</td><td>$124.97</td><td><span class="spui-badge spui-badge--success">Paid</span></td></tr><tr><td>Andrew Brown</td><td>23.05.2026</td><td>$55.42</td><td><span class="spui-badge spui-badge--neutral">Pending</span></td></tr></tbody></table>
              </div>
            </div>`)}
${demo('Rows — small / medium / large', `
            <div class="docs-stack">
              <div><div class="docs-label">Small row · 56px</div><table class="spui-table spui-table--sm"><tbody><tr><td>Men Grey Hoodie</td><td>$49.90</td><td>204 sold</td></tr><tr><td>Women Striped T-Shirt</td><td>$34.90</td><td>155 sold</td></tr></tbody></table></div>
              <div><div class="docs-label">Medium row · 64px</div><table class="spui-table"><tbody><tr><td>Men Grey Hoodie</td><td>$49.90</td><td>204 sold</td></tr><tr><td>Women Striped T-Shirt</td><td>$34.90</td><td>155 sold</td></tr></tbody></table></div>
              <div><div class="docs-label">Large row · 72px</div><table class="spui-table spui-table--lg"><tbody><tr><td>Men Grey Hoodie</td><td>$49.90</td><td>204 sold</td></tr><tr><td>Women Striped T-Shirt</td><td>$34.90</td><td>155 sold</td></tr></tbody></table></div>
            </div>`)}
${demo('Checkbox rows & image rows', `
            <table class="spui-table spui-table--hover" data-spui-check-scope="#demoTable">
              <thead><tr><th class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-all="#demoTable" aria-label="Select all"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></th><th>Product</th><th>Category</th><th>Price</th><th>Status</th></tr></thead>
              <tbody>
                ${[['Men Grey Hoodie', 0, '$49.90', 'Paid', 'success'], ['Women Striped T-Shirt', 1, '$34.90', 'Paid', 'success'], ['Women White T-Shirt', 2, '$40.90', 'Pending', 'neutral']].map(([n, i, p, s, t]) => `<tr><td class="spui-check-cell"><label class="spui-check"><input type="checkbox" data-spui-check-item aria-label="Select ${n}"><span class="spui-check__box">${icon('check', { size: 14 })}</span></label></td><td><span class="spui-table__cell-media">${productThumb(i, 36)}<span>${n}</span></span></td><td>Women Clothes</td><td class="spui-fw-500">${p}</td><td><span class="spui-badge spui-badge--${t}">${s}</span></td></tr>`).join('')}
              </tbody>
            </table>
            <p class="spui-body-sm spui-text-muted spui-mt-4">The header checkbox uses <code>data-spui-check-all</code> to select, deselect and show an indeterminate state.</p>`, { code: `<table class="spui-table spui-table--hover" id="t" data-spui-check-scope="#t">\n  <thead><tr>\n    <th><input type="checkbox" data-spui-check-all="#t"></th>…\n  </tr></thead>\n  <tbody><tr><td><input type="checkbox" data-spui-check-item></td>…</tr></tbody>\n</table>` })}
          <div class="docs-item docs-sub"><a class="spui-btn spui-btn--secondary spui-btn--md spui-btn--icon" href="../pages/orders.html">${icon('list', { size: 18 })}<span>See tables in a real page — Orders</span></a></div>`;
  return docsSection('table', '07 · Data display', 'Table', 'Responsive data tables with light and solid headers, three row densities, checkbox and image rows.', body);
}

/* ---- 08 · Modals ------------------------------------------------------------------------------- */
function modalSection() {
  const body = `
${demo('Modal types', `
            <div class="docs-row">
              <button class="spui-btn spui-btn--md" type="button" data-spui-modal-open="#docsModal">Open live modal</button>
              <a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="../pages/modals.html">${icon('external-link', { size: 18 })}<span>See all 7 modal types</span></a>
            </div>
            <p class="spui-body-sm spui-text-muted spui-mt-4">Modals support <code>data-spui-modal-open="#id"</code>, <code>data-spui-modal-close</code>, backdrop click and <kbd class="spui-kbd">Esc</kbd>.</p>`, { code: `<div class="spui-modal" id="myModal" role="dialog" aria-modal="true">\n  <div class="spui-modal__overlay" data-spui-modal-overlay></div>\n  <div class="spui-modal__dialog">\n    <div class="spui-modal__header">…</div>\n    <div class="spui-modal__body">…</div>\n    <div class="spui-modal__footer">…</div>\n  </div>\n</div>\n<button data-spui-modal-open="#myModal">Open</button>` })}
          <div class="docs-item docs-sub"><div class="docs-label">Types</div><div class="docs-row">${['Regular', 'Destructive', 'Message', 'Success', 'Form', 'Promotional', 'Blank'].map((t) => `<span class="spui-tag spui-tag--lg">${t}</span>`).join(' ')}</div></div>`;
  const modal = `  <div class="spui-modal" id="docsModal" role="dialog" aria-modal="true" aria-labelledby="docsModalTitle">
    <div class="spui-modal__overlay" data-spui-modal-overlay></div>
    <div class="spui-modal__dialog">
      <div class="spui-modal__header"><h2 class="spui-modal__title" id="docsModalTitle">Save Changes?</h2><button class="spui-modal__close" type="button" data-spui-modal-close aria-label="Close">${icon('close', { size: 22 })}</button></div>
      <div class="spui-modal__body">You have unsaved changes. Save them before leaving this page?</div>
      <div class="spui-modal__footer"><button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-spui-modal-close>Cancel</button><button class="spui-btn spui-btn--md" type="button" data-spui-modal-close>Save Changes</button></div>
    </div>
  </div>`;
  return docsSection('modal', '08 · Overlays', 'Modal', 'A focus-friendly dialog with overlay, header, body and footer slots. Seven ready-made compositions are available on the Modals page.', body + modal);
}

/* ---- 09 · Choose -------------------------------------------------------------------------------- */
function monthGrid(year, month, { firstWeekday = 0, days = 31, prevDays = 30, selected = [], range = [], muted = true } = {}) {
  const dows = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const startPad = (firstWeekday + 6) % 7; // Monday-first
  let cells = '';
  dows.forEach((d) => { cells += `<div class="spui-calendar__dow">${d}</div>`; });
  for (let i = startPad; i > 0; i--) cells += `<button class="spui-calendar__day is-muted" type="button" tabindex="-1">${prevDays - i + 1}</button>`;
  for (let d = 1; d <= days; d++) {
    let cls = 'spui-calendar__day';
    if (selected.includes(d)) cls += ' is-selected';
    if (d === 12) cls += ' is-today';
    if (range.length === 2 && d > range[0] && d < range[1]) cls += ' is-in-range';
    if (range[0] === d) cls += ' is-range-start';
    if (range[1] === d) cls += ' is-range-end';
    cells += `<button class="${cls}" type="button">${d}</button>`;
  }
  const total = startPad + days;
  const tail = (7 - (total % 7)) % 7;
  for (let d = 1; d <= tail; d++) cells += `<button class="spui-calendar__day is-muted" type="button" tabindex="-1">${d}</button>`;
  return `<div class="spui-calendar__grid">${cells}</div>`;
}

function chooseSection() {
  const may = monthGrid(2026, 5, { firstWeekday: 5, days: 31, prevDays: 30, selected: [18] });
  const june = monthGrid(2026, 6, { firstWeekday: 1, days: 30, prevDays: 31, range: [8, 17] });
  const mayRange = monthGrid(2026, 5, { firstWeekday: 5, days: 31, prevDays: 30, range: [8, 17] });
  const menuItems = [['user', 'My Profile'], ['settings-sliders', 'Account Settings'], ['credit-card', 'Billing'], ['bell', 'Notifications']];
  const body = `
${demo('Calendar', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Regular calendar</div>
                <div class="spui-calendar">
                  <div class="spui-calendar__header"><span class="spui-calendar__title">May 2026</span><span class="spui-calendar__nav"><button type="button" aria-label="Previous month">${icon('chevron-left', { size: 18 })}</button><button type="button" aria-label="Next month">${icon('chevron-right', { size: 18 })}</button></span></div>
                  ${may}
                </div>
              </div>
              <div><div class="docs-label">Range calendar</div>
                <div class="spui-calendar spui-calendar--range">
                  <div class="spui-calendar__months">
                    <div><div class="spui-calendar__header"><span class="spui-calendar__title">May 2026</span></div>${mayRange}</div>
                    <div><div class="spui-calendar__header"><span class="spui-calendar__title">June 2026</span></div>${june}</div>
                  </div>
                </div>
              </div>
            </div>`)}
${demo('Dropdown lists & menus', `
            <div class="docs-row docs-row--start" style="gap:24px">
              <div><div class="docs-label">Regular dropdown list</div>
                <div class="spui-menu">${['Option one', 'Option two', 'Option three', 'Option four', 'Option five'].map((o, i) => `<button class="spui-menu__item${i === 0 ? ' is-active' : ''}" type="button">${o}</button>`).join('')}</div>
              </div>
              <div><div class="docs-label">Category dropdown</div>
                <div class="spui-menu"><div class="spui-menu__group-title">Categories</div>${['Women Clothes', 'Men Clothes', 'Accessories', 'Shoes'].map((o, i) => `<button class="spui-menu__item" type="button">${icon('folder', { size: 20 })}<span>${o}</span><span class="spui-menu__meta">${[46, 38, 24, 19][i]}</span></button>`).join('')}</div>
              </div>
              <div><div class="docs-label">Checkbox dropdown</div>
                <div class="spui-menu">${['Paid', 'Pending', 'Shipped', 'Failed'].map((o) => `<label class="spui-menu__item"><span class="spui-check"><input type="checkbox" checked><span class="spui-check__box">${icon('check', { size: 14 })}</span></span><span>${o}</span></label>`).join('')}</div>
              </div>
              <div><div class="docs-label">Regular menu</div>
                <div class="spui-menu">${menuItems.map(([ic, l]) => `<button class="spui-menu__item" type="button">${icon(ic, { size: 20 })}<span>${l}</span></button>`).join('')}</div>
              </div>
              <div><div class="docs-label">Separated menu</div>
                <div class="spui-menu">${menuItems.slice(0, 2).map(([ic, l]) => `<button class="spui-menu__item" type="button">${icon(ic, { size: 20 })}<span>${l}</span></button>`).join('')}<div class="spui-menu__divider"></div><button class="spui-menu__item spui-menu__item--danger" type="button">${icon('log-out', { size: 20 })}<span>Log Out</span></button></div>
              </div>
            </div>`)}
${demo('Autocomplete', `
            <div class="spui-autocomplete" data-spui-autocomplete>
              <label class="spui-field"><span class="spui-field__label">Search products</span>
                <span class="spui-input-wrap spui-w-100"><span class="spui-input-icon">${icon('search', { size: 20 })}</span><input class="spui-input" type="text" placeholder="Type to search..."></span>
              </label>
              <div class="spui-autocomplete__panel">
                ${[['Men Grey Hoodie', 0, 'Men Clothes'], ['Women Striped T-Shirt', 1, 'Women Clothes'], ['Women White T-Shirt', 2, 'Women Clothes'], ['Men White T-Shirt', 3, 'Men Clothes'], ['Women Red T-Shirt', 4, 'Women Clothes']].map(([n, i, c]) => `<button class="spui-autocomplete__item" type="button" data-value="${n}">${productThumb(i, 24)}<span>${n}</span><small>${c}</small></button>`).join('')}
              </div>
            </div>
            <p class="spui-body-sm spui-text-muted spui-mt-6">Type to filter the list, then click a result to fill the input.</p>`)}`;
  return docsSection('choose', '09 · Pickers', 'Choose', 'Calendars, dropdown lists, menus and an autocomplete combobox for picking dates and options.', body);
}

/* ---- 10 · Other -------------------------------------------------------------------------------- */
function otherSection() {
  const stars = (value) => `<span class="spui-rating" data-value="${value}" aria-label="${value} out of 5 stars">${[1, 2, 3, 4, 5].map((i) => `<button class="spui-rating__star" type="button" data-spui-rating-star="${i}" aria-label="${i} star">${icon('star', { size: 20 })}</button>`).join('')}</span>`;
  const body = `
${demo('Image thumbnail', `
            <div class="docs-row" style="gap:24px;align-items:flex-end">
              ${[[120, 0], [96, 1], [72, 2], [48, 3], [36, 4], [24, 5]].map(([s, i]) => `<div><div class="docs-label">${s}×${s}</div>${productThumb(i, s)}</div>`).join('')}
            </div>`)}
${demo('User avatar', `
            <div class="docs-stack">
              <div><div class="docs-label">Icon avatar · sizes</div><div class="docs-row" style="align-items:flex-end">${[120, 96, 72, 48, 36, 24].map((s) => avatar('', { size: s, tone: 'blue', iconName: 'user' })).join('')}</div></div>
              <div><div class="docs-label">Letter avatar · sizes</div><div class="docs-row" style="align-items:flex-end">${[120, 96, 72, 48, 36, 24].map((s) => avatar('JD', { size: s, tone: 'blue' })).join('')}</div></div>
              <div><div class="docs-label">Colors</div><div class="docs-row">${[['blue', 'JD'], ['grey', 'AK'], ['green', 'MS'], ['red', 'LP'], ['yellow', 'RT']].map(([tone, t]) => avatar(t, { size: 48, tone })).join('')}${['blue', 'grey', 'green', 'red', 'yellow'].map((tone) => avatar('', { size: 48, tone, iconName: 'user' })).join('')}</div></div>
              <div><div class="docs-label">Avatar stack</div><div class="spui-avatar-stack">${[['JS', 'blue'], ['AB', 'green'], ['KM', 'purple'], ['SD', 'yellow']].map(([t, tone]) => avatar(t, { size: 36, tone })).join('')}</div></div>
            </div>`)}
${demo('Badges', `
            <div class="docs-stack">
              <div><div class="docs-label">Light · medium (28px) & small (24px)</div>
                <div class="docs-row">${[['', 'Blue'], ['success', 'Green'], ['danger', 'Red'], ['warning', 'Yellow'], ['neutral', 'Grey']].map(([t, l]) => `<span class="spui-badge spui-badge--md${t ? ' spui-badge--' + t : ''}">${l}</span><span class="spui-badge${t ? ' spui-badge--' + t : ''}">${l}</span>`).join('')}</div>
              </div>
              <div><div class="docs-label">Solid</div>
                <div class="docs-row">${[['', 'Blue'], ['success', 'Green'], ['danger', 'Red'], ['warning', 'Yellow'], ['neutral', 'Grey']].map(([t, l]) => `<span class="spui-badge spui-badge--md spui-badge--solid${t ? ' spui-badge--' + t : ''}">${l}</span><span class="spui-badge spui-badge--solid${t ? ' spui-badge--' + t : ''}">${l}</span>`).join('')}</div>
              </div>
              <div><div class="docs-label">With dot</div><div class="docs-row"><span class="spui-badge spui-badge--success spui-badge--dot">Active</span><span class="spui-badge spui-badge--warning spui-badge--dot">Pending</span><span class="spui-badge spui-badge--danger spui-badge--dot">Failed</span><span class="spui-badge spui-badge--neutral spui-badge--dot">Draft</span></div></div>
            </div>`)}
${demo('Star rating', `
            <div class="docs-row" style="gap:32px;align-items:center">
              ${stars(5)} ${stars(4)} ${stars(3)} ${stars(2)} ${stars(1)} ${stars(0)}
              <span class="spui-body-sm spui-text-muted">Click a star to change the rating · <code>data-value="4.5"</code> renders a half star</span>
            </div>`)}
${demo('Tags', `
            <div class="docs-row">
              <span class="spui-tag spui-tag--lg">Large tag <button class="spui-tag__close" type="button" aria-label="Remove">${icon('close', { size: 12 })}</button></span>
              <span class="spui-tag">Medium tag <button class="spui-tag__close" type="button" aria-label="Remove">${icon('close', { size: 12 })}</button></span>
              <span class="spui-tag spui-tag--sm">Small tag <button class="spui-tag__close" type="button" aria-label="Remove">${icon('close', { size: 12 })}</button></span>
              <span class="spui-tag spui-tag--primary">Primary</span>
              <span class="spui-tag spui-tag--success">Delivered</span>
              <span class="spui-tag spui-tag--warning">Processing</span>
              <span class="spui-tag spui-tag--danger">Cancelled</span>
            </div>`)}
${demo('Counter', `
            <div class="docs-row" style="gap:32px">
              <div><div class="docs-label">Sizes</div><div class="docs-row"><span class="spui-counter">1</span><span class="spui-counter spui-counter--md">12</span><span class="spui-counter spui-counter--sm">99</span></div></div>
              <div><div class="docs-label">Digits</div><div class="docs-row"><span class="spui-counter">1</span><span class="spui-counter">12</span><span class="spui-counter">123</span><span class="spui-counter">123+</span></div></div>
              <div><div class="docs-label">Colors</div><div class="docs-row"><span class="spui-counter">5</span><span class="spui-counter spui-counter--grey">5</span><span class="spui-counter spui-counter--green">5</span><span class="spui-counter spui-counter--red">5</span><span class="spui-counter spui-counter--yellow">5</span></div></div>
            </div>`)}
${demo('Loader', `
            <div class="docs-row" style="gap:36px;align-items:center">
              <div><div class="docs-label">100px</div><span class="spui-loader spui-loader--xl"></span></div>
              <div><div class="docs-label">60px</div><span class="spui-loader spui-loader--lg"></span></div>
              <div><div class="docs-label">40px</div><span class="spui-loader spui-loader--md"></span></div>
              <div><div class="docs-label">24px</div><span class="spui-loader spui-loader--sm"></span></div>
              <div><div class="docs-label">Colors</div><div class="docs-row"><span class="spui-loader spui-loader--md spui-loader--success"></span><span class="spui-loader spui-loader--md spui-loader--danger"></span><span class="spui-loader spui-loader--md spui-loader--warning"></span></div></div>
              <div><div class="docs-label">Dots</div><span class="spui-loader-dots"><span></span><span></span><span></span></span></div>
            </div>`)}
${demo('Progress linear', `
            <div class="docs-stack" style="max-width:420px">
              ${[['100%', 100, ''], ['75%', 75, ''], ['50%', 50, ''], ['25%', 25, '']].map(([l, v, c]) => `<div><div class="docs-row docs-row--between spui-mb-2"><span class="spui-body-sm spui-text-body">${l}</span></div><div class="spui-progress ${c}"><div class="spui-progress__bar" style="--spui-value:${v}%"></div></div></div>`).join('')}
              <div class="docs-label spui-mt-4">Colors</div>
              <div class="spui-progress"><div class="spui-progress__bar" style="--spui-value:75%"></div></div>
              <div class="spui-progress spui-progress--grey"><div class="spui-progress__bar" style="--spui-value:75%"></div></div>
              <div class="spui-progress spui-progress--success"><div class="spui-progress__bar" style="--spui-value:75%"></div></div>
              <div class="spui-progress spui-progress--danger"><div class="spui-progress__bar" style="--spui-value:75%"></div></div>
              <div class="spui-progress spui-progress--warning"><div class="spui-progress__bar" style="--spui-value:75%"></div></div>
            </div>`)}
${demo('Progress circular', `
            <div class="docs-row" style="gap:28px">
              ${[[100, '100%', ''], [75, '75%', ''], [50, '50%', ''], [25, '25%', 'spui-ring--danger']].map(([v, l, c]) => `<div class="spui-ring ${c}" style="--spui-ring-value:${v}" data-spui-ring-label="${l}"></div>`).join('')}
            </div>
            <div class="docs-label spui-mt-6">Colors</div>
            <div class="docs-row" style="gap:28px">
              ${[['', 100, '100%'], ['spui-ring--grey', 75, '75%'], ['spui-ring--success', 50, '50%'], ['spui-ring--danger', 25, '25%'], ['spui-ring--warning', 60, '60%']].map(([c, v, l]) => `<div class="spui-ring ${c}" style="--spui-ring-value:${v}" data-spui-ring-label="${l}"></div>`).join('')}
            </div>`)}`;
  return docsSection('other', '10 · Data display', 'Other', 'Thumbnails, avatars, badges, star ratings, tags, counters, loaders and linear/circular progress.', body);
}

/* ---- 00 · General ------------------------------------------------------------------------------ */
function generalSection() {
  const cols = (n, label) => `<div style="width:100%"><div class="docs-label">${label}</div><div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:8px">${Array.from({ length: 12 }, (_, i) => `<div style="height:36px;border-radius:6px;background:${i < n ? 'var(--spui-primary-100)' : 'var(--spui-primary-30)'};opacity:${i < n ? 0.92 : 1}"></div>`).join('')}</div></div>`;
  const body = `
${demo('Responsive grid', `
            <div class="docs-stack" style="max-width:820px">
              ${cols(12, 'Extra Large · 12 columns')}
              ${cols(6, 'Large · 6 columns each')}
              ${cols(4, 'Medium · 4 columns each')}
              ${cols(3, 'Small · 3 columns each')}
            </div>
            <p class="spui-body-sm spui-text-muted spui-mt-6">Built on CSS Grid: <code>.spui-row</code> + <code>.spui-col-1 … .spui-col-12</code> with a 30px gap.</p>`, { code: `<div class="spui-row">\n  <div class="spui-col-8">…</div>\n  <div class="spui-col-4">…</div>\n</div>` })}

${demo('Card styles', `
            <div class="docs-grid docs-grid--4">
              <div class="spui-card spui-card--flat" style="padding:20px"><strong class="spui-text-heading">White</strong><p class="spui-body-sm spui-text-muted spui-mt-2">Flat, no shadow</p></div>
              <div class="spui-card" style="padding:20px"><strong class="spui-text-heading">Shadow</strong><p class="spui-body-sm spui-text-muted spui-mt-2">Default elevation</p></div>
              <div class="spui-card spui-card--bordered" style="padding:20px"><strong class="spui-text-heading">Border</strong><p class="spui-body-sm spui-text-muted spui-mt-2">1px border only</p></div>
              <div class="spui-card spui-card--bordered-shadow" style="padding:20px"><strong class="spui-text-heading">Border + Shadow</strong><p class="spui-body-sm spui-text-muted spui-mt-2">Both combined</p></div>
            </div>`)}

${demo('Spacer', `
            <div class="docs-row" style="align-items:flex-end;gap:16px">
              ${[96, 80, 64, 48, 32, 24, 16].map((s) => `<div style="text-align:center"><div class="spui-body-sm spui-text-muted spui-mb-2">${s}px</div><div style="width:${s}px;height:${s}px;border-radius:8px;background:var(--spui-primary-30);border:1px dashed var(--spui-primary-50)"></div></div>`).join('')}
            </div>`)}`;
  return docsSection('general', '00 · Layout', 'General', 'The grid, card surfaces and spacing helpers that the rest of the library is built on.', body);
}

/* ---- Assemble page ------------------------------------------------------------------------------ */
export function componentsDoc() {
  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('grid', { size: 14 })} Library · 11 groups</span>
          <h1>Components</h1>
          <p>Every component from the Figma “01. Components” page, rebuilt as clean HTML, CSS custom properties and small vanilla-JS hooks. Click, type and toggle — everything on this page is live.</p>
          <div class="docs-hero__actions">
            <a class="spui-btn spui-btn--md spui-btn--icon" href="../pages/dashboard.html">${icon('monitor', { size: 18 })}<span>Open a live page</span></a>
            <a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="getting-started.html">${icon('book', { size: 18 })}<span>How to use it</span></a>
          </div>
        </div>
        <div class="docs-row spui-mt-6" style="gap:8px">
          ${[['button', 'Button'], ['input', 'Input'], ['dropdown', 'Dropdown'], ['selection', 'Selection'], ['navigation', 'Navigation'], ['feedback', 'Feedback'], ['table', 'Table'], ['modal', 'Modal'], ['choose', 'Choose'], ['other', 'Other'], ['general', 'General']].map(([id, l]) => `<a class="spui-tag spui-tag--lg" href="#${id}">${l}</a>`).join('')}
        </div>
${buttonSection()}
${inputSection()}
${dropdownSection()}
${selectionSection()}
${navigationSection()}
${feedbackSection()}
${tableSection()}
${modalSection()}
${chooseSection()}
${otherSection()}
${generalSection()}
`;
  return docsPage({ title: 'Components', slug: 'components', description: 'All simple-portal-ui components: buttons, inputs, dropdowns, selection controls, navigation, feedback, tables, modals, pickers and more.', content });
}
