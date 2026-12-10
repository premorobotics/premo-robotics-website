import { For } from 'solid-js';
import { t } from '../../i18n';
import './CompanyHistory.css';
export function CompanyHistory() {
  return (
    <section class="history-section">
      <span class="eyebrow">{t('history.eyebrow')}</span>
      <h2 class="section-title">{t('history.title')}</h2>
      <p class="section-sub">
        {t('history.sub1')}
        <br />
        {t('history.sub2')}
      </p>

      <div class="timeline">
        <For each={t('history.groups')}>
          {(group) => (
            <div class="tl-group">
              <div class="tl-year-row">
                <div class="tl-year-badge">{group.year}</div>
                <div class="tl-year-dot"></div>
              </div>

              <div class="tl-events">
                <For each={group.events}>
                  {(event) => (
                    <div
                      class={`tl-event ${event.highlight ? 'highlight' : ''}`}
                    >
                      <div class="tl-event-inner">
                        <div class="tl-event-meta">
                          <span class="tl-month">{event.month}</span>
                          <span class="tl-tag">{event.tag}</span>
                        </div>

                        <div class="tl-event-title">{event.title}</div>
                        <div class="tl-event-desc">{event.desc}</div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
