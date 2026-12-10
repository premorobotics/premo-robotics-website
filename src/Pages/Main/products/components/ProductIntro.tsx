import { Component, For } from 'solid-js';
import { t } from '../../../../i18n';
import { A } from '@solidjs/router';
import './ProductIntro.css';
import { setPage } from '../../../../GlobalState';

const ProductIntro: Component = () => (
  <section class="intro">
    <div class="intro-head">
      <span class="eyebrow">{t('intro.eyebrow')}</span>
      <h2 class="intro-title">
        {t('intro.title1')}
        <br />
        <em>{t('intro.title2')}</em>
      </h2>
      <div class="intro-side">
        <p class="intro-desc">{t('intro.desc')}</p>
        <div class="intro-ctas">
          <A
            href="/product"
            onClick={() => setPage('product')}
            class="btn btn--primary"
          >
            {t('intro.ctaProducts')}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </A>
          <A
            href="/contact"
            onClick={() => setPage('contact')}
            class="btn btn--secondary"
          >
            {t('intro.ctaContact')}
          </A>
        </div>
      </div>
    </div>

    <div class="intro-badges">
      <For each={t('intro.badges')}>
        {(b) => (
          <div class="badge">
            <div class="badge-value">{b.value}</div>
            <div class="badge-label">{b.label}</div>
          </div>
        )}
      </For>
    </div>
  </section>
);

export default ProductIntro;
