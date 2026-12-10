import { For } from 'solid-js';
import { t } from '../../i18n';
import './AboutPeople.css';

export function AboutPeople() {
  return (
    <section id="AboutPeople">
      <span class="eyebrow">{t('about.eyebrow')}</span>
      <h2 class="section-title">{t('about.title')}</h2>
      <p class="section-sub">{t('about.sub')}</p>

      <div class="mission-grid">
        <For each={t('about.cards')}>
          {(card, i) => (
            <div class={`mission-card ${i() === 0 ? 'dark' : 'light'}`}>
              <div class="mc-eyebrow">{card.label}</div>
              <div class="mc-title">{card.title}</div>
              <ul class="mc-list">
                <For each={card.items}>
                  {(item) => (
                    <li>
                      <div class="mc-key">{item.key}</div>
                      <p class="mc-body">{item.text}</p>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
