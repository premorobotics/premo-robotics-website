import { Component, createSignal, For, Show } from 'solid-js';
import type { Product } from '../types';
import './ProductDetail.css';
import { t } from '../../../../i18n';
import type { Dictionary } from '../../../../locales/ko';

type ProductId = keyof Dictionary['productDetail']['items'];

interface Props {
  product: Product;
}

const ProductDetail: Component<Props> = (props) => {
  const p = props.product;
  const [drawingOpen, setDrawingOpen] = createSignal(false);
  const text = () => t('productDetail.items')[p.id as ProductId];
  const drawingAlt = () => t('productDetail.drawingAlt', { name: p.name });

  return (
    <section id={p.id} class={`pd pd--${p.variant}`}>
      <div class="pd-inner">
        {/* ── 좌: 제품 이미지 + 도면 ── */}
        <div class="pd-visual">
          {/* 메인 제품 이미지 */}
          <div class="pd-hero-img">
            <img src={p.heroImg} alt={p.name} />
          </div>

          {/* 도면 썸네일 + 액션 */}
          <div class="pd-drawing-card">
            <div
              class="pd-drawing-thumb"
              onClick={() => setDrawingOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setDrawingOpen(true)}
              aria-label={t('productDetail.viewDrawing', { name: p.name })}
            >
              <img src={p.drawingImg} alt={drawingAlt()} />
              <div class="pd-drawing-overlay">
                <div class="pd-drawing-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </div>
                <span>{t('productDetail.viewLarger')}</span>
              </div>
            </div>

            <Show when={false}>
              <a href={p.drawingFile} download="true" class="pd-drawing-dl">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {p.drawingLabel}
              </a>
            </Show>
          </div>
        </div>

        {/* ── 우: 텍스트 정보 ── */}
        <div class="pd-body">
          <h2 class="pd-name">{p.name}</h2>
          <div class="pd-subtitle">{p.subtitle}</div>
          <p class="pd-tagline">{text().tagline}</p>
          <div class="pd-divider" />
          <p class="pd-desc">{text().desc}</p>

          {/* 스펙 테이블 */}
          <div class="pd-spec-table">
            <For each={text().specs}>
              {(spec) => (
                <div class="pd-spec-row">
                  <div class="pd-spec-label">{spec.label}</div>
                  <div class="pd-spec-value">{spec.value}</div>
                </div>
              )}
            </For>
          </div>

          {/* 태그 */}
          <div class="pd-tags">
            <For each={text().tags}>
              {(tag) => <span class="pd-tag">{tag}</span>}
            </For>
          </div>
        </div>
      </div>

      {/* ── 도면 라이트박스 ── */}
      <Show when={drawingOpen()}>
        <div
          class="pd-lightbox"
          onClick={() => setDrawingOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('productDetail.lightbox')}
        >
          <div class="pd-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              class="pd-lightbox-close"
              onClick={() => setDrawingOpen(false)}
              aria-label={t('productDetail.close')}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img src={p.drawingImg} alt={drawingAlt()} />
            <a
              href={p.drawingFile}
              download="true"
              class="pd-lightbox-dl"
              onClick={(e) => e.stopPropagation()}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {t('productDetail.download')}
            </a>
          </div>
        </div>
      </Show>
    </section>
  );
};

export default ProductDetail;
