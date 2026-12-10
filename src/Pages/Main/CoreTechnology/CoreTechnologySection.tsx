import { For } from 'solid-js';
import { t } from '../../../i18n';
import './CoreTechnologySection.css';

/* ─── Timeline (always expanded) ────────────────────────── */
function TimelineSection() {
  return (
    <section class="ct-timeline-section">
      <span class="eyebrow">{t('techJourney.eyebrow')}</span>
      <h2 class="section-title">
        {t('techJourney.title1')}
        <br />
        {t('techJourney.title2')}
      </h2>
      <p class="section-sub">{t('techJourney.sub')}</p>

      <div class="ct-track">
        <For each={t('techJourney.items')}>
          {(item) => (
            <div class="ct-node">
              <div class="ct-node-dot" />
              <div class="ct-node-header">
                <span class="ct-node-period">{item.period}</span>
                <span class="ct-node-tag">{item.tag}</span>
              </div>
              <div class="ct-node-card">
                <h3 class="ct-node-title">{item.title}</h3>
                <p class="ct-node-desc">{item.desc}</p>
              </div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

/* ─── Tech ───────────────────────────────────────────────── */
function TechSection() {
  return (
    <section class="ct-tech-section">
      <span class="eyebrow">{t('techArch.eyebrow')}</span>
      <h2 class="section-title">
        {t('techArch.title1')}
        <br />
        {t('techArch.title2')}
      </h2>
      <div class="ct-cards">
        <For each={t('techArch.cards')}>
          {(card, i) => (
            <div class="ct-card">
              <div class="ct-card-top">
                <span class="ct-card-num">
                  {String(i() + 1).padStart(2, '0')}
                </span>
                <span class="ct-card-label">{card.label}</span>
              </div>
              <h3 class="ct-card-title">{card.title}</h3>
              <p class="ct-card-sub">{card.sub}</p>
              <p class="ct-card-body">{card.body}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

export function CoreTechnologyPage() {
  return (
    <>
      <TimelineSection />
      <TechSection />
    </>
  );
}
