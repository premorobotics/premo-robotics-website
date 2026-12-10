import { For, JSX } from 'solid-js';
import {
  IconBolt,
  IconCodeOff,
  IconLeaf,
  IconPuzzle,
} from '@tabler/icons-solidjs';
import { t } from '../../i18n';
import './CoreTechnology/CoreTechnologySection.css';

// One icon per entry in `tech.cards`, in the same order.
const ICONS: (() => JSX.Element)[] = [
  () => <IconCodeOff stroke="1.6" />,
  () => <IconBolt stroke="1.6" />,
  () => <IconLeaf stroke="1.6" />,
  () => <IconPuzzle stroke="1.6" />,
];

export function CoreTechnology() {
  return (
    <section id="core-tech">
      <span class="eyebrow">{t('tech.eyebrow')}</span>
      <h2 class="section-title">{t('tech.title')}</h2>
      <p class="section-sub">{t('tech.sub')}</p>

      <div class="bento">
        <For each={t('tech.cards')}>
          {(card, i) => (
            <article class="bento-card" classList={{ featured: i() === 0 }}>
              <div class="bento-top">
                <span class="bento-num">
                  {String(i() + 1).padStart(2, '0')}
                </span>
                <span class="bento-icon">{ICONS[i()]?.()}</span>
              </div>
              <div>
                <h3 class="bento-title">{card.name}</h3>
                <p class="bento-desc">{card.desc}</p>
              </div>
            </article>
          )}
        </For>
      </div>
    </section>
  );
}
