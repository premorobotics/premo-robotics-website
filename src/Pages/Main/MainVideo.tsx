import { For } from 'solid-js';
import { A } from '@solidjs/router';
import { setPage } from '../../GlobalState';
import { t } from '../../i18n';
import './MainVideo.css';

export function MainVideo() {
  const MAIN_VIDEO_ID = 'EWEQVcPasSA';

  return (
    <section id="hero" class="hero">
      <div class="video-bg">
        <iframe
          id="yt-bg"
          title={t('hero.videoTitle')}
          src={`https://www.youtube.com/embed/${MAIN_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${MAIN_VIDEO_ID}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1`}
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>
      </div>

      <div class="overlay"></div>

      <div class="hero-content">
        <span class="hero-eyebrow">
          <span class="hero-eyebrow-dot" />
          {t('hero.eyebrow')}
        </span>
        <h1 class="hero-title">Just Motion</h1>
        <p class="hero-sub">
          {t('hero.sub1')}
          <br />
          {t('hero.sub2')}
        </p>
        <div class="hero-ctas">
          <A
            href="/product"
            class="btn btn--primary"
            onClick={() => setPage('product')}
          >
            {t('hero.ctaProducts')}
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
            class="btn btn--glass"
            onClick={() => setPage('contact')}
          >
            {t('hero.ctaContact')}
          </A>
        </div>
      </div>

      <div class="hero-stats">
        <For each={t('hero.stats')}>
          {(s) => (
            <div class="hero-stat">
              <div class="stat-value">
                {s.value}
                <span>{s.unit}</span>
              </div>
              <div class="stat-label">{s.label}</div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
