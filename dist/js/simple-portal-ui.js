/*!
 * simple-portal-ui — core interactions (vanilla JS, no dependencies)
 * Dropdowns, modals, tabs, accordion, toasts, toggles, counters, sliders,
 * autocomplete, sidebar & theme helpers. Exposes window.SPUI.
 *
 * Include once at the end of <body>:
 *   <script src="dist/js/simple-portal-ui.js" defer></script>
 * Markup is wired through data-spui-* attributes — see docs/components.html.
 */
(function () {
  'use strict';

  var SPUI = (window.SPUI = window.SPUI || {});

  /* ---- Tiny helpers ------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function closest(el, sel) { return el && el.closest ? el.closest(sel) : null; }
  function fire(el, name, detail) {
    el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail }));
  }

  SPUI.$ = $;
  SPUI.$$ = $$;

  /* ---- Global click / key handlers --------------------------------------- */
  document.addEventListener('click', function (event) {
    var target = event.target;

    /* Toast trigger: <button data-spui-toast="Saved"> */
    var toastTrigger = closest(target, '[data-spui-toast]');
    if (toastTrigger) {
      var toastType = toastTrigger.getAttribute('data-spui-toast-type') || 'success';
      SPUI.toast(toastTrigger.getAttribute('data-spui-toast'), { type: toastType });
    }

    /* Dropdowns & menus */
    var toggle = closest(target, '[data-spui-dropdown-toggle]');
    if (toggle) {
      var dd = toggle.parentElement;
      var wasOpen = dd.classList.contains('is-open');
      closeAllDropdowns(dd);
      dd.classList.toggle('is-open', !wasOpen);
      toggle.setAttribute('aria-expanded', String(!wasOpen));
      event.preventDefault();
      return;
    }

    var item = closest(target, '.spui-dropdown__item');
    if (item && closest(item, '.spui-dropdown')) {
      var parent = closest(item, '.spui-dropdown');
      var valueEl = $('.spui-dropdown__value', parent);
      if (valueEl && item.dataset.value !== undefined) {
        valueEl.textContent = item.dataset.value;
        valueEl.classList.remove('is-placeholder');
        $$('.spui-dropdown__item', parent).forEach(function (i) {
          i.classList.toggle('is-selected', i === item);
        });
        fire(parent, 'spui:select', { value: item.dataset.value });
      }
      parent.classList.remove('is-open');
      var btn = $('[data-spui-dropdown-toggle]', parent);
      if (btn) btn.setAttribute('aria-expanded', 'false');
      return;
    }

    /* Modals */
    var opener = closest(target, '[data-spui-modal-open]');
    if (opener) {
      openModal($(opener.getAttribute('data-spui-modal-open')));
      event.preventDefault();
      return;
    }
    if (closest(target, '[data-spui-modal-close]') || target.hasAttribute('data-spui-modal-overlay')) {
      var modal = closest(target, '.spui-modal');
      if (modal) closeModal(modal);
      return;
    }

    /* Tabs */
    var tab = closest(target, '[data-spui-tab]');
    if (tab) {
      activateTab(tab);
      return;
    }

    /* Segmented (advanced toggle) */
    var seg = closest(target, '[data-spui-segment]');
    if (seg) {
      var group = closest(seg, '.spui-segmented');
      $$('[data-spui-segment]', group).forEach(function (s) {
        s.classList.toggle('is-active', s === seg);
        s.setAttribute('aria-selected', String(s === seg));
      });
      var panelSel = group && group.getAttribute('data-spui-segmented-target');
      if (panelSel) {
        $$(panelSel).forEach(function (p) { p.hidden = p.getAttribute('data-spui-panel') !== seg.getAttribute('data-spui-segment'); });
      }
      fire(group, 'spui:segment', { value: seg.getAttribute('data-spui-segment') });
      return;
    }

    /* Accordion */
    var trigger = closest(target, '[data-spui-accordion-trigger]');
    if (trigger) {
      var acc = closest(trigger, '.spui-accordion');
      var itemEl = closest(trigger, '.spui-accordion__item');
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      if (acc && acc.hasAttribute('data-spui-single')) {
        $$('.spui-accordion__trigger', acc).forEach(function (t) {
          t.setAttribute('aria-expanded', 'false');
          var it = closest(t, '.spui-accordion__item');
          if (it) it.classList.remove('is-open');
        });
      }
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (itemEl) itemEl.classList.toggle('is-open', !expanded);
      return;
    }

    /* Dismissible alerts / toasts */
    var dismisser = closest(target, '[data-spui-dismiss]');
    if (dismisser) {
      var box = closest(dismisser, '.spui-alert, .spui-toast');
      if (box) removeToast(box);
      return;
    }

    /* Standalone pagination (not managed by a table pager) */
    if (closest(target, '.spui-page-btn') && closest(target, '.spui-pagination:not([data-spui-table-pager])')) {
      var pageBtn = closest(target, '.spui-page-btn');
      var nav = closest(pageBtn, '.spui-pagination');
      if (!pageBtn.disabled && !pageBtn.classList.contains('spui-page-btn--ellipsis')) {
        var numeric = pageBtn.hasAttribute('data-spui-page-go') || /^\d+$/.test(pageBtn.textContent.trim());
        if (numeric) {
          $$('.spui-page-btn', nav).forEach(function (b) { b.classList.remove('is-active'); b.removeAttribute('aria-current'); });
          pageBtn.classList.add('is-active');
          pageBtn.setAttribute('aria-current', 'page');
        }
        fire(nav, 'spui:page', { page: Number(pageBtn.textContent.trim()) || null });
      }
      return;
    }

    /* Mark notifications as read */
    if (closest(target, '[data-spui-clear-badge]')) {
      $$('.spui-topbar .spui-count-dot').forEach(function (dot) { dot.remove(); });
      closeAllDropdowns();
      SPUI.toast('All notifications marked as read', { type: 'success' });
      return;
    }

    /* Password visibility */
    var pw = closest(target, '[data-spui-password-toggle]');
    if (pw) {
      var input = $(pw.getAttribute('data-spui-password-toggle'));
      if (input) {
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        pw.setAttribute('aria-pressed', String(show));
        pw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        var icon = $('svg', pw);
        if (icon) icon.outerHTML = SPUI.icon(show ? 'eye-off' : 'eye', { size: 20 });
      }
      return;
    }

    /* Counter steppers */
    var stepper = closest(target, '[data-spui-number-btn]');
    if (stepper) {
      var wrap = closest(stepper, '.spui-number');
      var field = $('input', wrap);
      if (field && !field.disabled) {
        var step = Number(field.step || 1);
        var min = field.min === '' ? -Infinity : Number(field.min);
        var max = field.max === '' ? Infinity : Number(field.max);
        var next = (Number(field.value) || 0) + (stepper.getAttribute('data-spui-number-btn') === 'up' ? step : -step);
        field.value = String(Math.min(max, Math.max(min, next)));
        fire(field, 'change');
      }
      return;
    }

    /* Checkbox "select all" */
    var checkAll = closest(target, 'input[data-spui-check-all]');
    if (checkAll) {
      var scope = checkAll.getAttribute('data-spui-check-all');
      $$('input[type="checkbox"][data-spui-check-item]', scope ? $(scope) : document).forEach(function (cb) {
        cb.checked = checkAll.checked;
      });
      return;
    }
    if (target.matches && target.matches('input[data-spui-check-item]')) {
      syncCheckAll(target);
      return;
    }

    /* Rating stars */
    var star = closest(target, '[data-spui-rating-star]');
    if (star) {
      var rating = closest(star, '.spui-rating');
      var value = Number(star.getAttribute('data-spui-rating-star'));
      rating.setAttribute('data-value', String(value));
      paintRating(rating);
      fire(rating, 'spui:rating', { value: value });
      return;
    }

    /* Sidebar toggle */
    if (closest(target, '[data-spui-sidebar-toggle]')) {
      var sidebar = $('.spui-sidebar');
      if (sidebar) sidebar.classList.toggle('is-open');
      return;
    }

    /* Theme toggle */
    if (closest(target, '[data-spui-theme-toggle]')) {
      var html = document.documentElement;
      var nextTheme = html.getAttribute('data-spui-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-spui-theme', nextTheme);
      /* Keep the vendored Lucian effects (effects/) in sync — they key on data-theme */
      html.setAttribute('data-theme', nextTheme);
      try { localStorage.setItem('spui-theme', nextTheme); } catch (e) { /* ignore */ }
      return;
    }

    /* Clicking outside closes open dropdowns */
    if (!closest(target, '.spui-dropdown')) closeAllDropdowns();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeAllDropdowns();
      $$('.spui-modal.is-open').forEach(closeModal);
    }
  });

  /* ---- Dropdowns ---------------------------------------------------------- */
  function closeAllDropdowns(except) {
    $$('.spui-dropdown.is-open').forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove('is-open');
      var btn = $('[data-spui-dropdown-toggle]', dd);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---- Modals --------------------------------------------------------------- */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('spui-modal-open');
    var focusable = $('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal);
    if (focusable) focusable.focus();
    fire(modal, 'spui:modal-open');
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!$('.spui-modal.is-open')) document.body.classList.remove('spui-modal-open');
    fire(modal, 'spui:modal-close');
  }
  SPUI.openModal = openModal;
  SPUI.closeModal = closeModal;

  /* ---- Tabs ------------------------------------------------------------------ */
  function activateTab(tab) {
    var group = closest(tab, '[data-spui-tabs]') || tab.parentElement;
    $$('[data-spui-tab]', group).forEach(function (t) {
      var active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    var targetSel = tab.getAttribute('data-spui-target');
    var scopeSel = group.getAttribute('data-spui-tabs');
    if (scopeSel) {
      $$(scopeSel + ' [data-spui-panel]').forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-spui-panel') !== targetSel;
      });
    }
    fire(tab, 'spui:tab', { target: targetSel });
  }

  /* ---- Toasts ---------------------------------------------------------------- */
  function removeToast(el) {
    el.classList.add('is-leaving');
    setTimeout(function () { if (el.parentElement) el.parentElement.removeChild(el); }, 180);
  }

  SPUI.toast = function (message, options) {
    options = options || {};
    var stack = $('.spui-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'spui-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    var toast = document.createElement('div');
    toast.className = 'spui-toast spui-toast--light' + (options.type ? ' spui-toast--' + options.type : '');
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      SPUI.icon(options.icon || 'check-circle', { size: 20 }) +
      '<span class="spui-toast__text"></span>' +
      '<button class="spui-toast__close" type="button" aria-label="Dismiss">' + SPUI.icon('close', { size: 18 }) + '</button>';
    $('.spui-toast__text', toast).textContent = message;
    stack.appendChild(toast);
    var timeout = options.duration === undefined ? 3200 : options.duration;
    if (timeout > 0) setTimeout(function () { if (toast.parentElement) removeToast(toast); }, timeout);
    return toast;
  };

  /* ---- Check all ------------------------------------------------------------- */
  function syncCheckAll(cb) {
    var scopeSel = cb.getAttribute('data-spui-check-scope');
    var group = scopeSel ? $(scopeSel) : closest(cb, 'table') || document;
    var master = $('input[data-spui-check-all]', group);
    if (!master) return;
    var items = $$('input[type="checkbox"][data-spui-check-item]', group);
    var checked = items.filter(function (i) { return i.checked; }).length;
    master.checked = checked === items.length && items.length > 0;
    master.indeterminate = checked > 0 && checked < items.length;
  }

  /* ---- Rating ---------------------------------------------------------------- */
  function paintRating(rating) {
    var value = Number(rating.getAttribute('data-value') || 0);
    $$('.spui-rating__star', rating).forEach(function (star, index) {
      var pos = index + 1;
      star.classList.toggle('is-full', pos <= Math.floor(value));
      star.classList.toggle('is-half', pos === Math.ceil(value) && value % 1 >= 0.5);
    });
  }

  /* ---- Sliders ---------------------------------------------------------------- */
  function paintSlider(slider) {
    var inputs = $$('input[type="range"]', slider);
    var fill = $('.spui-slider__fill', slider);
    if (!inputs.length || !fill) return;
    var min = Number(inputs[0].min || 0);
    var max = Number(inputs[0].max || 100);
    var low, high;
    if (inputs.length === 1) { low = min; high = Number(inputs[0].value); }
    else { low = Math.min(Number(inputs[0].value), Number(inputs[1].value)); high = Math.max(Number(inputs[0].value), Number(inputs[1].value)); }
    fill.style.left = ((low - min) / (max - min)) * 100 + '%';
    fill.style.width = ((high - low) / (max - min)) * 100 + '%';
  }

  /* ---- Autocomplete -------------------------------------------------------------- */
  function setupAutocomplete(root) {
    var input = $('input', root);
    var panel = $('.spui-autocomplete__panel', root);
    if (!input || !panel) return;
    var items = $$('.spui-autocomplete__item', panel);
    function filter() {
      var q = input.value.trim().toLowerCase();
      var visible = 0;
      items.forEach(function (it) {
        var match = !q || it.textContent.toLowerCase().indexOf(q) > -1;
        it.hidden = !match;
        if (match) visible++;
      });
      panel.hidden = visible === 0;
    }
    input.addEventListener('focus', function () { panel.hidden = false; filter(); panel.hidden = false; });
    input.addEventListener('input', function () { panel.hidden = false; filter(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.hidden = true; });
    items.forEach(function (it) {
      it.addEventListener('click', function () {
        input.value = it.getAttribute('data-value') || it.textContent.trim();
        panel.hidden = true;
        fire(input, 'spui:autocomplete', { value: input.value });
      });
    });
    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) panel.hidden = true;
    });
  }

  /* ---- Chart period switching ------------------------------------------------- */
  document.addEventListener('spui:select', function (event) {
    var dd = event.target;
    if (!dd || !dd.hasAttribute || !dd.hasAttribute('data-spui-chart-select')) return;
    applyChartSet(dd, event.detail && event.detail.value);
  });

  function applyChartSet(dd, value) {
    var chart = $(dd.getAttribute('data-spui-chart-select'));
    if (!chart) return;
    var sets;
    try { sets = JSON.parse(chart.getAttribute('data-spui-chart-sets') || '{}'); } catch (err) { return; }
    var set = sets[value];
    if (!set) return;
    chart.setAttribute('data-spui-chart', JSON.stringify(set.chart));
    if (SPUI.charts && SPUI.charts.render) SPUI.charts.render(chart);
    var scope = closest(chart, 'section') || document;
    if (set.metrics) {
      $$('[data-spui-metric]', scope).forEach(function (el, i) {
        if (set.metrics[i] != null) el.textContent = set.metrics[i];
      });
    }
    if (set.metricLabels) {
      $$('[data-spui-metric-label]', scope).forEach(function (el, i) {
        if (set.metricLabels[i] != null) el.textContent = set.metricLabels[i];
      });
    }
    if (set.legend) {
      $$('[data-spui-legend]', scope).forEach(function (el, i) {
        if (set.legend[i] != null) el.textContent = set.legend[i];
      });
    }
    fire(chart, 'spui:chart-period', { period: value });
  }

  /* ---- Table pagination + filtering ------------------------------------------- */
  function setupTablePager(pager) {
    var selector = pager.getAttribute('data-spui-table-pager');
    var table = $(selector);
    if (!table) return;
    var size = Number(pager.getAttribute('data-page-size') || 5);
    var page = 1;

    function allRows() { return $$('tbody tr', table); }

    function currentQuery() {
      var q = '';
      $$('[data-spui-table-filter]').forEach(function (input) {
        if (input.getAttribute('data-spui-table-filter') === selector) q = input.value.trim().toLowerCase();
      });
      return q;
    }

    function render() {
      var query = currentQuery();
      var rows = allRows();
      var visible = rows.filter(function (row) { return !query || row.textContent.toLowerCase().indexOf(query) !== -1; });
      var pages = Math.max(1, Math.ceil(visible.length / size));
      if (page > pages) page = pages;
      var start = (page - 1) * size;
      rows.forEach(function (row) { row.hidden = true; });
      visible.slice(start, start + size).forEach(function (row) { row.hidden = false; });

      var slots = $('[data-spui-pager-pages]', pager);
      if (slots) {
        var html = '';
        for (var i = 1; i <= pages; i++) {
          html += '<button class="spui-page-btn' + (i === page ? ' is-active' : '') + '" type="button" data-spui-page-go="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
        }
        slots.innerHTML = html;
      }
      var prev = $('[data-spui-page="prev"]', pager);
      var next = $('[data-spui-page="next"]', pager);
      if (prev) prev.disabled = page === 1;
      if (next) next.disabled = page === pages;

      var info = $('[data-spui-table-info="' + selector + '"]');
      if (info) {
        info.textContent = visible.length
          ? 'Showing ' + (start + 1) + '–' + Math.min(start + size, visible.length) + ' of ' + visible.length + ' results'
          : 'No matching results';
      }
      var master = $('input[data-spui-check-all]', table);
      if (master) { master.checked = false; master.indeterminate = false; }
    }

    pager.addEventListener('click', function (event) {
      var btn = closest(event.target, '.spui-page-btn');
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute('data-spui-page-go')) page = Number(btn.getAttribute('data-spui-page-go'));
      else if (btn.getAttribute('data-spui-page') === 'prev') page = Math.max(1, page - 1);
      else if (btn.getAttribute('data-spui-page') === 'next') page = page + 1;
      else if (/^\d+$/.test(btn.textContent.trim())) page = Number(btn.textContent.trim());
      render();
      fire(pager, 'spui:page', { page: page });
    });

    table._spuiReset = function () { page = 1; render(); };
    table._spuiRender = render;
    render();
  }

  /* ---- Inbox conversation switching ---------------------------------------------- */
  var AVATAR_TONES = {
    blue: ['#ecf2ff', '#1e5eff'], grey: ['#e6e9f4', '#5a607f'], green: ['#daf9ec', '#06a561'],
    red: ['#fde7ea', '#f0142f'], yellow: ['#fff9e1', '#f99600'], purple: ['#f0e9ff', '#7b4dff'], cyan: ['#e0f8ff', '#0aa5d8']
  };

  function initInbox(inbox) {
    var items = $$('.spui-mail-item[data-thread]', inbox);
    var chat = $('.spui-inbox__chat', inbox);
    if (!items.length || !chat) return;
    items.forEach(function (item) {
      item.addEventListener('click', function () {
        items.forEach(function (i) {
          i.classList.toggle('is-active', i === item);
          i.setAttribute('aria-selected', String(i === item));
        });
        var dot = $('.spui-mail-item__dot', item);
        if (dot) dot.remove();
        var tpl = $('#' + item.getAttribute('data-thread'));
        if (!tpl) return;
        var nameEl = $('.spui-inbox__chat-name', chat);
        if (nameEl) nameEl.textContent = item.getAttribute('data-name') || '';
        var av = $('.spui-inbox__avatar', chat);
        if (av) {
          var tone = AVATAR_TONES[item.getAttribute('data-tone') || 'blue'] || AVATAR_TONES.blue;
          av.style.setProperty('--spui-avatar-bg', tone[0]);
          av.style.setProperty('--spui-avatar-fg', tone[1]);
          av.textContent = item.getAttribute('data-initials') || '';
        }
        var statusEl = $('.spui-inbox__status', chat);
        if (statusEl) statusEl.textContent = item.hasAttribute('data-online') ? 'Online' : 'Away';
        var msgs = $('.spui-inbox__messages', chat);
        if (msgs) { msgs.innerHTML = tpl.innerHTML; msgs.scrollTop = msgs.scrollHeight; }
      });
    });

    var search = $('[data-spui-inbox-search]', inbox);
    if (search) {
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        items.forEach(function (i) { i.hidden = !!q && i.textContent.toLowerCase().indexOf(q) === -1; });
      });
    }

    var composer = $('[data-spui-composer]', chat);
    if (composer) {
      composer.addEventListener('submit', function (event) {
        event.preventDefault();
        var input = $('input[type="text"], input:not([type])', composer);
        var text = input ? input.value.trim() : '';
        if (!text) { if (input) input.focus(); return; }
        var msgs = $('.spui-inbox__messages', chat);
        var time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        var wrap = document.createElement('div');
        wrap.className = 'spui-msg spui-msg--out';
        var bubble = document.createElement('div');
        var b = document.createElement('div'); b.className = 'spui-msg__bubble'; b.textContent = text;
        var t = document.createElement('div'); t.className = 'spui-msg__time'; t.textContent = time;
        bubble.appendChild(b); bubble.appendChild(t); wrap.appendChild(bubble);
        msgs.appendChild(wrap);
        msgs.scrollTop = msgs.scrollHeight;
        input.value = '';
        input.focus();
        var preview = $('.spui-mail-item.is-active .spui-mail-item__preview', inbox);
        if (preview) preview.textContent = text;
        SPUI.toast('Message sent', { type: 'success' });
      });
    }
  }

  /* ---- Init ----------------------------------------------------------------------- */
  function init() {
    var savedTheme = null;
    try { savedTheme = localStorage.getItem('spui-theme'); } catch (e) { /* ignore */ }
    if (savedTheme) {
      document.documentElement.setAttribute('data-spui-theme', savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    $$('input[data-indeterminate]').forEach(function (cb) { cb.indeterminate = true; });
    $$('[data-spui-rating][data-value]').forEach(paintRating);
    $$('[data-spui-slider]').forEach(function (slider) {
      paintSlider(slider);
      $$('input[type="range"]', slider).forEach(function (input) {
        input.addEventListener('input', function () { paintSlider(slider); });
      });
    });
    $$('[data-spui-autocomplete]').forEach(setupAutocomplete);
    $$('[data-spui-table-pager]').forEach(setupTablePager);
    $$('.spui-inbox').forEach(initInbox);
    $$('.spui-modal').forEach(function (modal) {
      if (!modal.hasAttribute('aria-hidden')) modal.setAttribute('aria-hidden', 'true');
    });
    $$('.spui-alert [data-spui-dismiss]').forEach(function (btn) {
      // Static dismiss buttons work through the global click handler.
      if (!btn.hasAttribute('type')) btn.setAttribute('type', 'button');
    });

    /* Table search filter: <input data-spui-table-filter="#tableId"> */
    $$('[data-spui-table-filter]').forEach(function (input) {
      var table = $(input.getAttribute('data-spui-table-filter'));
      if (!table) return;
      input.addEventListener('input', function () {
        if (table._spuiReset) { table._spuiReset(); return; }
        var q = input.value.trim().toLowerCase();
        $$('tbody tr', table).forEach(function (row) {
          row.hidden = !!q && row.textContent.toLowerCase().indexOf(q) === -1;
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
