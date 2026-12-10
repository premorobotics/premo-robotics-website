import { Component } from 'solid-js';
import { A } from '@solidjs/router';
import './ProductIntro.css';
import { setPage } from '../../../../GlobalState';

const BADGES = [
  { value: '±20 μm', label: '반복 정밀도' },
  { value: '3,000 mm/s', label: '최고 속도' },
  { value: 'Moving Magnet', label: '구동 방식' },
  { value: 'Modular', label: '자유 확장' },
];

const ProductIntro: Component = () => (
  <section class="intro">
    <div class="intro-head">
      <span class="eyebrow">About Premo Robotics</span>
      <h2 class="intro-title">
        지능형 이송시스템의
        <br />
        <em>새로운 표준</em>
      </h2>
      <div class="intro-side">
        <p class="intro-desc">
          (주)프리모 로보틱스는 세계 최고 수준의 분산 제어기술을 바탕으로 시장의
          핵심 플레이어들에게 그 가치를 입증하여 지능형 자동화의 미래를 주도하고
          있습니다.
        </p>
        <div class="intro-ctas">
          <A
            href="/product"
            onClick={() => setPage('product')}
            class="btn btn--primary"
          >
            제품 자세히 보기
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </A>
          <A
            href="/contact"
            onClick={() => setPage('contact')}
            class="btn btn--secondary"
          >
            문의하기
          </A>
        </div>
      </div>
    </div>

    <div class="intro-badges">
      {BADGES.map((b) => (
        <div class="badge">
          <div class="badge-value">{b.value}</div>
          <div class="badge-label">{b.label}</div>
        </div>
      ))}
    </div>
  </section>
);

export default ProductIntro;
