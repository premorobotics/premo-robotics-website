import { Component } from "solid-js";
import "./ProductCTA.css";
import { setPage } from "../../../../GlobalState";

const ProductCTA: Component = () => (
  <div class="prod-cta">
    <div class="prod-cta-text">
      <div class="prod-cta-title">최적의 이송 시스템을 제안해 드립니다</div>
      <div class="prod-cta-sub">
        하중·속도·이송 거리 조건을 알려주시면 맞춤 사양으로 답변드립니다.
      </div>
    </div>
    <div class="prod-cta-btns">
      <a
        style={{ cursor: "pointer" }}
        onClick={() => setPage("contact")}
        class="btn-p"
      >
        문의하기 →
      </a>
      <a href="tel:031-8067-6652" class="btn-w">
        031-8067-6652
      </a>
    </div>
  </div>
);

export default ProductCTA;
