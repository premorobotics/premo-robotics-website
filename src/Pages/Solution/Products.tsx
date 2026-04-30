// src/components/Products.tsx
import { Component, For } from "solid-js";
import { products, Product } from "../data/content";
import { IMGS, ImgKey } from "../../assets/images";
import { useReveal } from "../hooks/useReveal";
import styles from "./Products.module.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard: Component<ProductCardProps> = (props) => {
  let cardRef!: HTMLDivElement;
  useReveal(() => cardRef);

  return (
    <div
      ref={cardRef}
      class={`${styles.productCard} ${props.product.featured ? styles.featured : ""} reveal`}
    >
      <div class={styles.productImgWrap}>
        <img
          src={IMGS[props.product.imgKey as ImgKey]}
          alt={props.product.title}
          loading="lazy"
        />
      </div>
      <div class={styles.productInfo}>
        <p class={styles.productTag}>{props.product.tag}</p>
        <h3>{props.product.title}</h3>
        <p>{props.product.desc}</p>
        <div class={styles.productSpecs}>
          <For each={props.product.chips}>
            {(chip) => <span class={styles.specChip}>{chip}</span>}
          </For>
        </div>
      </div>
    </div>
  );
};

const Products: Component = () => {
  let headerRef!: HTMLDivElement;
  useReveal(() => headerRef);

  return (
    <section class={styles.products} id="products">
      <div ref={headerRef} class={`${styles.productsHeader} reveal`}>
        <p class="section-label">Product Line-up</p>
        <h2 class="section-title">정밀 선형 이송 시스템</h2>
        <div class="divider" />
        <p class="section-sub">
          수량 및 모터 용량, 크기/형태/재질, Elevation, 가이드 형태, PLC/구동
          제어 시스템까지 고객 요구에 맞게 자유롭게 설계됩니다.
        </p>
      </div>

      <div class={styles.productGrid}>
        <For each={products}>
          {(product) => <ProductCard product={product} />}
        </For>
      </div>
    </section>
  );
};

export default Products;
