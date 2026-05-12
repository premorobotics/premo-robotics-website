import { Component, For } from "solid-js";
import ProductIntro from "./components/ProductIntro";
import ProductFeatureRow from "./components/ProductFeatureRow";
import ProductGallery from "./components/ProductGallery";
import StatsBand from "./components/StatsBand";
import ProductCTA from "./components/ProductCTA";
import { PRODUCTS, GALLERY_ITEMS, STATS } from "./data/products";

const ProductsPage: Component = () => (
  <main>
    {/* 1. 인트로 */}
    <ProductIntro />

    {/* 2. 제품별 교차 레이아웃 */}
    <For each={PRODUCTS}>
      {(product) => <ProductFeatureRow product={product} />}
    </For>

    {/* 5. CTA */}
    <ProductCTA />
  </main>
);

export default ProductsPage;
