import { TechnologyHistory } from "../Technology/TechnologyHistory";

export function CoreTechnology() {
  return (
    <section id="core-tech">
      <h2 class="section-title">핵심 기술</h2>
      <p class="section-sub">
        10년 이상의 연구개발과 지속적인 기술 투자로 독자적인 병렬 컴퓨팅 기반
        모션 제어 기술을 구축하였습니다.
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
            IT 기반의 모션·제어 시스템과 소프트웨어를 통합하여 복잡한 프로그램
            없이 운영 가능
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
            Control Network 기반 모듈형 선형 로봇 시스템 PMMS로 누구나 쉽게 사용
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
            전력 사용량 절감, 재사용 가능한 모듈 구조로 운영 효율 극대화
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
            다축 다중 헤드 기발 제어기술로 조립/확장이 용이하여 다양한 산업에
            유연하게 작용
          </div>
        </div>
      </div>
    </section>
  );
}
