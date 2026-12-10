import { For, JSX } from 'solid-js';
import { t } from '../../i18n';

// One icon per entry in `tech.cards`, in the same order.
const ICONS: (() => JSX.Element)[] = [
  () => (
    <svg viewBox="0 0 24 24">
      <rect x="2" y="8" width="20" height="8" rx="2" />
      <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
      <circle cx="8" cy="12" r="1" fill="currentColor" />
      <circle cx="16" cy="12" r="1" fill="currentColor" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 24 24">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
];

export function CoreTechnology() {
  return (
    <section id="core-tech">
      <span class="eyebrow">{t('tech.eyebrow')}</span>
      <h2 class="section-title">{t('tech.title')}</h2>
      <p class="section-sub">{t('tech.sub')}</p>

      <div class="tech-grid">
        <For each={t('tech.cards')}>
          {(card, i) => (
            <div class="tech-card">
              <div class="tech-icon">{ICONS[i()]?.()}</div>
              <div class="tech-name">{card.name}</div>
              <div class="tech-desc">{card.desc}</div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
