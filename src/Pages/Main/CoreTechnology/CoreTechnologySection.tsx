import { createSignal, For, Index } from 'solid-js';
import { IconCpu, IconDeviceDesktop } from '@tabler/icons-solidjs';
import { t } from '../../../i18n';
import './CoreTechnologySection.css';

/* ─── Architecture: steps + live diagram ─────────────────── */
// Diagram layers, in the same order as `techArch.cards`.
type Layer = 0 | 1 | 2;

const DRIVERS = [0, 1, 2];
const MOVERS = [0, 1, 2, 3];

function ArchitectureDiagram(props: { active: Layer }) {
  const d = () => t('techArch.diagram');
  const on = (layer: Layer) => props.active === layer;

  return (
    <figure class="dg" aria-label={d().caption}>
      <figcaption class="dg-caption">
        <span class="dg-caption-dot" />
        {d().caption}
      </figcaption>

      <div class="dg-layer dg-host" classList={{ on: on(0) }}>
        <div class="dg-box">
          <span class="dg-box-icon">
            <IconDeviceDesktop stroke="1.6" />
          </span>
          <span class="dg-box-text">
            <strong>{d().controller}</strong>
            <span>{d().controllerSub}</span>
          </span>
        </div>
      </div>

      <div class="dg-wire dg-wire--single" classList={{ on: on(0) }} />

      <div class="dg-layer dg-bus" classList={{ on: on(0) }}>
        <span class="dg-bus-pulse" />
        <strong>{d().network}</strong>
        <span>{d().networkSub}</span>
      </div>

      <div class="dg-wires" classList={{ on: on(1) }}>
        <For each={DRIVERS}>{() => <span class="dg-wire" />}</For>
      </div>

      <div class="dg-layer dg-drivers" classList={{ on: on(1) }}>
        <For each={DRIVERS}>
          {() => (
            <div class="dg-chip">
              <IconCpu stroke="1.6" />
              <strong>{d().driver}</strong>
              <span>{d().driverSub}</span>
            </div>
          )}
        </For>
      </div>

      <div class="dg-wires" classList={{ on: on(2) }}>
        <For each={DRIVERS}>{() => <span class="dg-wire" />}</For>
      </div>

      <div class="dg-layer dg-track" classList={{ on: on(2) }}>
        <div class="dg-rail">
          <For each={MOVERS}>
            {(i) => <span class={`dg-mover dg-mover--${i}`} />}
          </For>
        </div>
        <span class="dg-track-label">{d().track}</span>
      </div>
    </figure>
  );
}

function ArchitectureSection() {
  const [active, setActive] = createSignal<Layer>(0);

  return (
    <section class="ct-arch-section">
      <span class="eyebrow">{t('techArch.eyebrow')}</span>
      <h2 class="section-title">
        {t('techArch.title1')}
        <br />
        {t('techArch.title2')}
      </h2>
      <p class="section-sub">{t('techArch.sub')}</p>

      <div class="ct-arch">
        <ol class="ct-steps">
          <Index each={t('techArch.cards')}>
            {(card, i) => (
              <li>
                <button
                  type="button"
                  class="ct-step"
                  classList={{ active: active() === i }}
                  aria-expanded={active() === i}
                  onClick={() => setActive(i as Layer)}
                  onMouseEnter={() => setActive(i as Layer)}
                  onFocus={() => setActive(i as Layer)}
                >
                  <span class="ct-step-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span class="ct-step-main">
                    <span class="ct-step-label">{card().label}</span>
                    <span class="ct-step-title">{card().title}</span>
                    <span class="ct-step-sub">{card().sub}</span>
                    <span class="ct-step-body">
                      <span>{card().body}</span>
                    </span>
                  </span>
                </button>
              </li>
            )}
          </Index>
        </ol>

        <div class="ct-arch-visual">
          <ArchitectureDiagram active={active()} />
        </div>
      </div>
    </section>
  );
}

/* ─── R&D timeline ───────────────────────────────────────── */
function TimelineSection() {
  const items = () => t('techJourney.items');

  return (
    <section class="ct-timeline-section">
      <span class="eyebrow">{t('techJourney.eyebrow')}</span>
      <h2 class="section-title">
        {t('techJourney.title1')}
        <br />
        {t('techJourney.title2')}
      </h2>
      <p class="section-sub">{t('techJourney.sub')}</p>

      <ol class="ct-track">
        <For each={items()}>
          {(item, i) => (
            <li
              class="ct-node"
              classList={{ current: i() === items().length - 1 }}
            >
              <span class="ct-node-dot" />
              <span class="ct-node-period">{item.period}</span>
              <span class="ct-node-tag">{item.tag}</span>
              <h3 class="ct-node-title">{item.title}</h3>
              <p class="ct-node-desc">{item.desc}</p>
            </li>
          )}
        </For>
      </ol>
    </section>
  );
}

export function CoreTechnologyPage() {
  return (
    <>
      <ArchitectureSection />
      <TimelineSection />
    </>
  );
}
