import { Component } from "solid-js";
import "./ProductIntro.css";
import { setPage } from "../../../../GlobalState";

const BADGES = [
  "무빙 마그넷 구동",
  "±20 μm 반복 정밀도",
  "최고 3,000 mm/s",
  "모듈식 자유 확장",
];

const ProductIntro: Component = () => (
  <section>
    <h1 class="intro-title">
      지능형 이송시스템의
      <em>새로운 표준 프리모 로보틱스</em>
    </h1>
    <div class="dv" />
    <p class="intro-desc">
      (주)프리모 로보틱스는 세계 최고 수준의 분산 제어기술을 바탕으로 시장의
      핵심 플레이어들에게 그 가치를 입증하여 지능형 자동화의 미래를 주도하고
      있습니다.
    </p>
    <div class="intro-badges">
      {BADGES.map((b) => (
        <span class="badge">
          <span class="badge-dot" />
          {b}
        </span>
      ))}
    </div>
    <div class="intro-ctas">
      <a
        style={{ cursor: "pointer" }}
        onClick={() => setPage("product")}
        class="btn-p"
      >
        제품 자세히 보기 →
      </a>
      <a
        style={{ cursor: "pointer" }}
        onClick={() => setPage("contact")}
        class="btn-g"
      >
        문의하기
      </a>
    </div>
  </section>
);

export default ProductIntro;
