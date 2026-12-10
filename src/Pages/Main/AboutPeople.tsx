import { For, JSX } from 'solid-js';
import {
  IconBuildingFactory2,
  IconCpu,
  IconUserHeart,
  IconWorld,
} from '@tabler/icons-solidjs';
import { t } from '../../i18n';
import './AboutPeople.css';

// Icons for `about.cards[card].items[item]`, in the same order.
const ICONS: (() => JSX.Element)[][] = [
  [() => <IconCpu stroke="1.6" />, () => <IconUserHeart stroke="1.6" />],
  [
    () => <IconBuildingFactory2 stroke="1.6" />,
    () => <IconWorld stroke="1.6" />,
  ],
];

export function AboutPeople() {
  return (
    <section id="AboutPeople">
      <div class="about-head">
        <div>
          <span class="eyebrow">{t('about.eyebrow')}</span>
          <h2 class="section-title">{t('about.title')}</h2>
        </div>
        <p class="about-sub">{t('about.sub')}</p>
      </div>

      <dl class="about-facts">
        <For each={t('about.facts')}>
          {(fact) => (
            <div class="about-fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          )}
        </For>
      </dl>

      <div class="mission-grid">
        <For each={t('about.cards')}>
          {(card, c) => (
            <article class={`mission-card ${c() === 0 ? 'dark' : 'light'}`}>
              <div class="mc-eyebrow">{card.label}</div>
              <h3 class="mc-title">{card.title}</h3>
              <ul class="mc-list">
                <For each={card.items}>
                  {(item, i) => (
                    <li>
                      <span class="mc-icon">{ICONS[c()]?.[i()]?.()}</span>
                      <div>
                        <div class="mc-key">{item.key}</div>
                        <p class="mc-body">{item.text}</p>
                      </div>
                    </li>
                  )}
                </For>
              </ul>
            </article>
          )}
        </For>
      </div>
    </section>
  );
}
