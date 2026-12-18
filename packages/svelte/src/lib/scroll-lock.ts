// Reference-counted body scroll lock shared by every open SpModal instance.
let lockCount = 0;

export function lockScroll(): void {
  if (typeof document === 'undefined') return;
  lockCount += 1;
  document.body.classList.add('spui-modal-open');
}

export function unlockScroll(): void {
  if (typeof document === 'undefined') return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.body.classList.remove('spui-modal-open');
}
