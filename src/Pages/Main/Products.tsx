// src/components/Products.tsx
import { Component, For, Index } from "solid-js";
import { products, Product } from "../data/content";
import { IMGS } from "../../assets/images";
import { useReveal } from "../hooks/useReveal";
import styles from "./Products.module.css";
import { setPage } from "../../GlobalState";

interface ProductSlideProps {
  product: Product;
  index: number;
}

const ProductSlide: Component<ProductSlideProps> = (props) => {
  let slideRef!: HTMLDivElement;
  useReveal(() => slideRef);

  const isEven = () => props.index % 2 !== 1;

  return (
    <div
      ref={slideRef}
      class={`${styles.productSlide} ${isEven() ? styles.even : ""} reveal`}
    >
      {/* Image pane */}
      <div class={styles.productImgPane} style={{ background: "var(--black)" }}>
        <img
          src={IMGS[props.product.imgKey as keyof typeof IMGS]}
          alt={props.product.title}
          loading="lazy"
        />
      </div>

      {/* Info pane */}
      <div
        class={styles.productInfoPane}
        data-index={String(props.index + 1).padStart(2, "0")}
      >
        <p class={styles.productTag}>{props.product.tag}</p>
        <h3 class={styles.productTitle}>{props.product.title}</h3>
        <div class={styles.productDivider} />
        <p class={styles.productDesc}>{props.product.desc}</p>
        <div class={styles.productChips}>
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
      {/* Section header */}
      <div ref={headerRef} class={`${styles.productsHeader} reveal`}>
        <p class="section-label" style={{ color: "var(--blue-light)" }}>
          Product Line-up
        </p>
        <h2
          class="section-title"
          style={{ color: "var(--white)", width: "40rem" }}
        >
          정밀 선형 이송 시스템
        </h2>

        <div class="divider" />
        <p class="section-sub" style={{ color: "rgba(255,255,255,0.45)" }}>
          수량 및 모터 용량, 크기/형태/재질, Elevation, 가이드 형태, PLC/구동
          제어 시스템까지 고객 요구에 맞게 자유롭게 설계됩니다.
        </p>
        <p
          class="section-label"
          style={{
            color: "var(--blue-light)",
            "text-decoration": "underline",
            "margin-top": "1rem",
            cursor: "grab",
          }}
          onClick={() => setPage("product")}
        >
          {`View more`}
        </p>
      </div>

      {/* Full-screen product slides */}
      <For each={products}>
        {(product, i) => <ProductSlide product={product} index={i()} />}
      </For>
    </section>
  );
};

export default Products;
