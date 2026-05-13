import { Component, For } from "solid-js";
import ProductIntro from "./components/ProductIntro";
import ProductDetail from "./components/ProductDetail";
import ProductGallery from "./components/ProductGallery";
import StatsBand from "./components/StatsBand";
import ProductCTA from "./components/ProductCTA";
import { PRODUCTS, GALLERY_ITEMS, STATS } from "./data/products";

const ProductsPage: Component = () => (
  <main>
    <ProductIntro />
    <For each={PRODUCTS}>
      {(product) => <ProductDetail product={product} />}
    </For>
  </main>
);

export default ProductsPage;
