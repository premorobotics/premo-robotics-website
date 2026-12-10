import { createMemo, createSignal } from 'solid-js';
import * as i18n from '@solid-primitives/i18n';
import { ko, type Dictionary } from './locales/ko';
import { en } from './locales/en';

export type Locale = 'ko' | 'en';

const dictionaries: Record<Locale, Dictionary> = { ko, en };
const STORAGE_KEY = 'lang';

function storedLocale(): Locale | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'ko' || value === 'en' ? value : null;
  } catch {
    return null;
  }
}

function applyDocument(next: Locale) {
  document.documentElement.lang = next;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', dictionaries[next].meta.description);
}

// Korean is the primary audience; English only when explicitly chosen.
const initial: Locale = storedLocale() ?? 'ko';
applyDocument(initial);

const [locale, setLocaleSignal] = createSignal<Locale>(initial);

const dict = createMemo(() => i18n.flatten(dictionaries[locale()]));

/**
 * Typed translator. `t('nav.products')` returns a string; keys that point to
 * objects or arrays (e.g. `t('history.groups')`) return the structured value.
 * Templates: `t('footer.copyright', { year: '2026' })`.
 */
export const t = i18n.translator(dict, i18n.resolveTemplate);

export { locale };

export function setLocale(next: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode — still switch for this session */
  }
  applyDocument(next);
  setLocaleSignal(next);
}

export function toggleLocale() {
  setLocale(locale() === 'ko' ? 'en' : 'ko');
}
