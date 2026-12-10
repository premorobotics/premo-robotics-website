import { createSignal } from 'solid-js';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLOR: Record<Theme, string> = {
  light: '#ffffff',
  dark: '#0e1117',
};

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLOR[theme]);
}

// index.html sets data-theme before first paint; fall back if it didn't.
const initial: Theme =
  (document.documentElement.dataset.theme as Theme | undefined) ??
  storedTheme() ??
  systemTheme();

const [theme, setThemeSignal] = createSignal<Theme>(initial);
apply(initial);

// Follow OS changes until the user picks a theme explicitly.
window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', (e) => {
    if (storedTheme()) return;
    const next: Theme = e.matches ? 'dark' : 'light';
    apply(next);
    setThemeSignal(next);
  });

export { theme };

export function toggleTheme() {
  const next: Theme = theme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode — still switch for this session */
  }
  apply(next);
  setThemeSignal(next);
}
