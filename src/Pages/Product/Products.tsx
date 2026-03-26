export function Products() {
  return (
    <section id="products">
      <h2 class="section-title ">제품 라인업</h2>
      <p class="section-sub ">
        프리모 로보틱스의 핵심 제품군으로 최적의 이송 시스템을 구성하세요.
      </p>

      <div class="products-grid ">
        <div class="product-card">
          <span class="product-tag">01</span>
          <div class="product-name">PMMS</div>
          <div class="product-desc">
            PMMS는 프리모 로보틱스의 핵심 기술이 적용된 무빙 마그넷 기반 선형
            이송 시스템입니다. <br />
            기존 컨베이어 시스템을 대체하여 고속·정밀·유연한 생산 공정을
            구현합니다.
          </div>
        </div>
        <div class="product-card">
          <span class="product-tag">02</span>
          <div class="product-name">PMXT</div>
          <div class="product-desc">
            PMXT는 소형 제품 생산 공정을 위해 설계된 고속 정밀 이송
            시스템입니다.
            <br />
            초정밀 위치 제어와 빠른 캐리어 이동을 통해 생산 효율을 향상시킵니다.
          </div>
        </div>
        <div class="product-card">
          <span class="product-tag">03</span>
          <div class="product-name">모션 제어 시스템</div>
          <div class="product-desc">
            프리모 로보틱스의 모션 제어 시스템은 선형 로봇과 이송 시스템을 통합
            제어하여 안정적인 자동화 공정 운영을 지원합니다.
          </div>
        </div>
        <div class="product-card">
          <span class="product-tag">04</span>
          <div class="product-name">모듈형 이송 시스템</div>
          <div class="product-desc">
            프리모 로보틱스의 모듈형 이송 시스템은 다양한 생산 환경에 맞게 확장
            가능한 자동화 라인 구축을 가능하게 합니다.
          </div>
        </div>
      </div>
    </section>
  );
}
