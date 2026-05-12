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
  <section class="intro">
    <div class="intro-text">
      <span class="sl">Premo Robotics</span>
      <h1 class="intro-title">
        국내 최초
        <em>No Coding 이송 시스템</em>
      </h1>
      <div class="dv" />
      <p class="intro-desc">
        피엠에프의 선형 이송 시스템은 복잡한 제어 프로그램 없이,
        속도·가속도·질량·거리만 입력하면 바로 동작합니다. 국내 최고 수준의
        제어기와 모듈 방식 설계로 어떤 공정 요건에도 맞춤 대응이 가능합니다.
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
    </div>

    <div class="intro-img-wrap">
      <div class="intro-img-main">
        <img src="/images/product-main.png" alt="PMMS 선형 이송 시스템" />
      </div>
      <div class="intro-img-badge">
        <div class="iib-val">2.4 G</div>
        <div class="iib-label">최대 가속도</div>
      </div>
    </div>
  </section>
);

export default ProductIntro;
