import { Component, For } from "solid-js";
import type { ProductSection } from "../types";
import "./ProductFeatureRow.css";

interface Props {
  product: ProductSection;
}

const ProductFeatureRow: Component<Props> = (props) => {
  const p = props.product;

  return (
    <div
      id={p.id}
      class={`feat-row feat-row--${p.variant}${p.reverse ? " feat-row--reverse" : ""}`}
    >
      {/* 이미지 */}
      <div class="feat-img">
        <img
          src={p.img}
          alt={p.imgAlt}
          style={p.imgStyle ?? ""}
        />
        <div class="feat-img-overlay" />
      </div>

      {/* 텍스트 */}
      <div class="feat-body">
        <div class="feat-eyebrow">{p.eyebrow}</div>
        <h2 class="feat-title">{p.name}</h2>
        <p class="feat-desc">{p.desc}</p>

        <div class="feat-specs">
          <For each={p.specs}>
            {(spec) => (
              <div class="fs">
                <div class="fs-l">{spec.label}</div>
                <div class="fs-v">{spec.value}</div>
              </div>
            )}
          </For>
        </div>

        <div class="feat-tags">
          <For each={p.tags}>
            {(tag) => <span class="ftag">{tag}</span>}
          </For>
        </div>
      </div>
    </div>
  );
};

export default ProductFeatureRow;
