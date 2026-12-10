import { Component, For } from 'solid-js';
import ProductIntro from './components/ProductIntro';
import ProductFeatureRow from './components/ProductFeatureRow';
import { PRODUCTS } from './data/products';

const ProductsPage: Component = () => (
  <>
    {/* 1. 인트로 */}
    <ProductIntro />

    {/* 2. 제품 카드 그리드 */}
    <section class="feat-section">
      <div class="feat-section-head">
        <span class="eyebrow">Products</span>
        <h2 class="section-title">제품 라인업</h2>
      </div>
      <div class="feat-grid">
        <For each={PRODUCTS}>
          {(product) => <ProductFeatureRow product={product} />}
        </For>
      </div>
    </section>
  </>
);

export default ProductsPage;
