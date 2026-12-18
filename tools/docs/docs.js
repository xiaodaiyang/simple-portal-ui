// simple-portal-ui — documentation interactivity (icon name copy, small helpers)
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var cell = e.target.closest('.docs-icon-cell');
    if (cell && cell.getAttribute('data-icon-name')) {
      var name = cell.getAttribute('data-icon-name');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(name).then(function () { if (window.SPUI && SPUI.toast) SPUI.toast('Copied "' + name + '"', { type: 'success', duration: 1600 }); });
      }
      return;
    }
    var copy = e.target.closest('[data-docs-copy]');
    if (copy) {
      var code = copy.parentElement.querySelector('code');
      if (code && navigator.clipboard) navigator.clipboard.writeText(code.textContent);
      if (window.SPUI && SPUI.toast) SPUI.toast('Code copied to clipboard', { type: 'success', duration: 1600 });
    }
  });
})();
