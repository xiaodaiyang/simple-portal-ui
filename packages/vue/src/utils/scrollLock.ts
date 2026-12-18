let openCount = 0;

export function lockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  openCount += 1;
  document.body.classList.add('spui-modal-open');
}

export function unlockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  if (openCount > 0) openCount -= 1;
  if (openCount === 0) document.body.classList.remove('spui-modal-open');
}
