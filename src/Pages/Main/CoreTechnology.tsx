export function CoreTechnology() {
  return (
    <section id="core-tech">
      <h2 class="section-title">핵심 기술</h2>
      <p class="section-sub">
        완벽한 제어와 압도적인 움직임으로, 프리모 로보틱스는 모션 시스템의
        복잡함을 없애고,
        <br />
        고객이 원하는 모든 움직임을 쉽고 빠르게 구현할 수 있는 선형 로봇을
        제공합니다.
      </p>

      <div class="tech-grid">
        <div class="tech-card">
          <div class="tech-icon">
            <svg viewBox="0 0 24 24">
              <rect x="2" y="8" width="20" height="8" rx="2" />
              <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
              <circle cx="8" cy="12" r="1" fill="currentColor" />
              <circle cx="16" cy="12" r="1" fill="currentColor" />
            </svg>
          </div>
          <div class="tech-num">01</div>
          <div class="tech-name">제품의 노코딩 구현</div>
          <div class="tech-desc">
            IT 기반의 모션·제어 시스템과 소프트웨어를 통합한 융합 기술을 통해,
            별도의 복잡한 프로그램 없이도 효율적인 운영이 가능합니다.
          </div>
        </div>
        <div class="tech-card">
          <div class="tech-icon">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div class="tech-num">02</div>
          <div class="tech-name">쉽고 빠른 셋업</div>
          <div class="tech-desc">
            어려운 셋업 없이 누구나 쉽게 사용할 수 있는 Control Network 기반의
            모듈형 선형 로봇 시스템 PMMS(Premo Robotics Moving Magnet
            Solution)를 개발하였습니다.
          </div>
        </div>
        <div class="tech-card">
          <div class="tech-icon">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
            </svg>
          </div>
          <div class="tech-num">03</div>
          <div class="tech-name">더욱 높은 운영 효율</div>
          <div class="tech-desc">
            고속 모션 제어를 기반으로 한 모듈형 로봇 시스템을 합리적인 비용으로
            제공하며, 전력 사용량 절감과 다중 채널 통신, 재사용 가능한 모듈
            구조를 통해 운영 효율을 극대화합니다.
          </div>
        </div>
        <div class="tech-card">
          <div class="tech-icon">
            <svg viewBox="0 0 24 24">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div class="tech-num">04</div>
          <div class="tech-name">커스텀 솔루션</div>
          <div class="tech-desc">
            프리모 로보틱스에서 개발한 다축·다중 헤드 기반의 로봇 모션 제어
            기술은 조립과 확장이 가능한 구조로 설계되어, 다양한 산업 환경에
            유연하게 적용 가능합니다.
          </div>
        </div>
      </div>
    </section>
  );
}
