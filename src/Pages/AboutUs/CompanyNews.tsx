import { For } from 'solid-js';
import { t } from '../../i18n';
import type { Dictionary } from '../../locales/ko';
import './CompanyNews.css';

type NewsId = keyof Dictionary['news']['items'];

const FEATURED: { id: NewsId; url: string; img: string } = {
  id: 'zdnet',
  url: 'https://zdnet.co.kr/view/?no=20250310155239',
  img: '/images/article-image.png',
};

const ARTICLES: { id: NewsId; url: string }[] = [
  { id: 'newspim', url: 'https://www.fnnews.com/news/202503100914403186' },
  { id: 'kidd', url: 'https://kidd.co.kr/news/238818' },
  { id: 'fnnews', url: 'https://www.fnnews.com/news/202410170937493114' },
];

const ArrowIcon = () => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    stroke="#0057ff"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <line x1="2" y1="6" x2="10" y2="6" />
    <polyline points="7,3 10,6 7,9" />
  </svg>
);

export function CompanyNews() {
  const item = (id: NewsId) => t('news.items')[id];

  return (
    <section class="news-section">
      <span class="eyebrow">{t('news.eyebrow')}</span>
      <h2 class="section-title">{t('news.title')}</h2>
      <p class="section-sub">{t('news.sub')}</p>

      <div class="news-layout">
        <a
          class="news-featured"
          href={FEATURED.url}
          target="_blank"
          rel="noopener"
        >
          <div class="featured-visual">
            <img
              src={FEATURED.img}
              alt={t('news.featuredAlt')}
              loading="lazy"
            />
          </div>
          <div class="featured-body">
            <div class="featured-meta">
              <span class="news-outlet">{item(FEATURED.id).outlet}</span>
              <span class="news-date">{item(FEATURED.id).date}</span>
            </div>
            <div class="featured-title">{item(FEATURED.id).title}</div>
            <div class="featured-desc">{item(FEATURED.id).desc}</div>
            <span class="read-link">
              {t('news.readMore')}
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="2" y1="7" x2="12" y2="7" />
                <polyline points="8,3 12,7 8,11" />
              </svg>
            </span>
          </div>
        </a>

        <div class="news-grid">
          <For each={ARTICLES}>
            {(article) => (
              <a
                class="news-card"
                href={article.url}
                target="_blank"
                rel="noopener"
              >
                <div class="news-card-meta">
                  <span class="news-outlet">{item(article.id).outlet}</span>
                  <span class="news-date">{item(article.id).date}</span>
                </div>
                <div class="news-card-title">{item(article.id).title}</div>
                <div class="news-card-desc">{item(article.id).desc}</div>
                <div class="news-card-footer">
                  <div class="arrow-icon">
                    <ArrowIcon />
                  </div>
                </div>
              </a>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
