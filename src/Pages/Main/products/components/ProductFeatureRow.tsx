import { Component, For } from 'solid-js';
import { A } from '@solidjs/router';
import type { ProductSection } from '../types';
import type { Dictionary } from '../../../../locales/ko';
import { setPage } from '../../../../GlobalState';
import { t } from '../../../../i18n';
import './ProductFeatureRow.css';

type LineupId = keyof Dictionary['lineup']['items'];

interface Props {
  product: ProductSection;
}

const ProductFeatureRow: Component<Props> = (props) => {
  const p = props.product;
  const text = () => t('lineup.items')[p.id as LineupId];

  return (
    <A
      href="/product"
      onClick={() => setPage('product')}
      id={p.id}
      class="feat-card"
    >
      <div class="feat-img">
        <img src={p.img} alt={text().imgAlt} loading="lazy" />
      </div>

      <div class="feat-body">
        <div class="feat-eyebrow">{p.eyebrow}</div>
        <h3 class="feat-title">{p.name}</h3>
        <p class="feat-desc">{text().desc}</p>

        <div class="feat-foot">
          <div class="feat-tags">
            <For each={text().tags}>
              {(tag) => <span class="ftag">{tag}</span>}
            </For>
          </div>
          <span class="feat-arrow" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
        </div>
      </div>
    </A>
  );
};

export default ProductFeatureRow;
