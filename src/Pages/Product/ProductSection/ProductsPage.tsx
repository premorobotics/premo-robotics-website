import { Component, For } from 'solid-js';
import ProductDetail from './components/ProductDetail';
import { PRODUCTS } from './data/products';

const ProductsPage: Component = () => (
  <main>
    <For each={PRODUCTS}>
      {(product) => <ProductDetail product={product} />}
    </For>
  </main>
);

export default ProductsPage;
