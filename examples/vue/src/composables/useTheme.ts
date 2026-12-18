import { ref } from 'vue';

export type ThemeName = 'light' | 'dark';

const STORAGE_KEY = 'spui-theme';
const theme = ref<ThemeName>('light');
let initialized = false;

function apply(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-spui-theme', theme.value);
}

export function useTheme(): { theme: typeof theme; toggle: () => void; setTheme: (next: ThemeName) => void } {
  if (!initialized && typeof document !== 'undefined') {
    initialized = true;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved === 'dark' || saved === 'light') {
      theme.value = saved;
      apply();
    }
  }

  function setTheme(next: ThemeName): void {
    theme.value = next;
    apply();
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for the session.
    }
  }

  function toggle(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark');
  }

  return { theme, toggle, setTheme };
}
