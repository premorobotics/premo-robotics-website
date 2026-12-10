import { createSignal, For, Show } from 'solid-js';
import { t } from '../../i18n';
import './CompanyHistory.css';

export function CompanyHistory() {
  const groups = () => t('history.groups');
  const [selected, setSelected] = createSignal(0);
  const group = () => groups()[selected()] ?? groups()[0];

  return (
    <section class="history-section">
      <span class="eyebrow">{t('history.eyebrow')}</span>
      <h2 class="section-title">{t('history.title')}</h2>
      <p class="section-sub">
        {t('history.sub1')}
        <br />
        {t('history.sub2')}
      </p>

      <div class="hist">
        {/* year picker — vertical on desktop, scrollable pills on mobile */}
        <nav class="hist-years" aria-label={t('history.years')}>
          <For each={groups()}>
            {(g, i) => (
              <button
                type="button"
                class="hist-year"
                classList={{ active: selected() === i() }}
                aria-pressed={selected() === i()}
                onClick={() => setSelected(i())}
              >
                <span class="hist-year-num">{g.year}</span>
                <span class="hist-year-count">{g.events.length}</span>
              </button>
            )}
          </For>
        </nav>

        <Show when={group()} keyed>
          {(g) => (
            <div class="hist-panel">
              <div class="hist-panel-head">
                <span class="hist-panel-year">{g.year}</span>
                <span class="hist-panel-count">
                  {t('history.count', { n: String(g.events.length) })}
                </span>
              </div>

              <ol class="hist-list">
                <For each={g.events}>
                  {(event, i) => (
                    <li
                      class="hist-item"
                      classList={{ key: event.highlight }}
                      style={{ '--i': i() }}
                    >
                      <span class="hist-month">{event.month}</span>
                      <span class="hist-dot" />
                      <div class="hist-card">
                        <div class="hist-meta">
                          <span class="hist-tag">{event.tag}</span>
                          <Show when={event.highlight}>
                            <span class="hist-key">{t('history.key')}</span>
                          </Show>
                        </div>
                        <h3 class="hist-title">{event.title}</h3>
                        <p class="hist-desc">{event.desc}</p>
                      </div>
                    </li>
                  )}
                </For>
              </ol>
            </div>
          )}
        </Show>
      </div>
    </section>
  );
}
