import { Component, For } from 'solid-js';
import ProductIntro from './components/ProductIntro';
import ProductFeatureRow from './components/ProductFeatureRow';
import { PRODUCTS } from './data/products';

const ProductsPage: Component = () => (
  <main>
    {/* 1. 인트로 */}
    <ProductIntro />

    {/* 2. 제품별 교차 레이아웃 */}
    <For each={PRODUCTS}>
      {(product) => <ProductFeatureRow product={product} />}
    </For>
  </main>
);

export default ProductsPage;
