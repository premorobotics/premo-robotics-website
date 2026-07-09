import './ProductExplanation.css';

export function ProductExplanation() {
  return (
    <section>
      <div class="section-label">Premo Robotics</div>
      <h2 class="section-title">쉽고 빠른 선형 로봇</h2>
      <p class="section-sub">
        프리모 로보틱스가 추구하는 제품 — 구입 후 단 3단계만으로 필요한 모션을
        즉시 수행합니다.
      </p>
      <div class="divider"></div>

      <div class="pcu-row">
        <div class="pcu-connector"></div>
        <div class="pcu-arrow pcu-arrow-1">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="#9ba5b4"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="4,2 8,6 4,10" />
          </svg>
        </div>
        <div class="pcu-arrow pcu-arrow-2">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="#9ba5b4"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="4,2 8,6 4,10" />
          </svg>
        </div>

        <div class="pcu-step">
          <div class="pcu-circle">
            <div class="pcu-letter">P</div>
            <div class="pcu-abbr">Plug in</div>
          </div>
          <div class="pcu-step-num">Step 01</div>
          <div class="pcu-step-title">전원 연결</div>
          <div class="pcu-step-desc">
            전원 케이블을 연결하는 것만으로 준비가 시작됩니다. 복잡한 배선
            작업이 필요 없습니다.
          </div>
        </div>

        <div class="pcu-step">
          <div class="pcu-circle">
            <div class="pcu-letter">C</div>
            <div class="pcu-abbr">Calibration</div>
          </div>
          <div class="pcu-step-num">Step 02</div>
          <div class="pcu-step-title">자동 조정</div>
          <div class="pcu-step-desc">
            시스템이 스스로 캘리브레이션을 수행합니다. 별도 엔지니어 개입 없이
            최적 상태로 설정됩니다.
          </div>
        </div>

        <div class="pcu-step">
          <div class="pcu-circle">
            <div class="pcu-letter">U</div>
            <div class="pcu-abbr">Usage</div>
          </div>
          <div class="pcu-step-num">Step 03</div>
          <div class="pcu-step-title">고객 사용</div>
          <div class="pcu-step-desc">
            즉시 원하는 모션을 수행할 수 있습니다. 속도·가속도·질량·거리
            정보만으로 바로 운영 가능합니다.
          </div>
        </div>
      </div>

      <div class="body-block">
        <p class="body-lead">
          히엠에프의 선형 로봇은 기계 설계·부품 선정·프로파일 설계·제어 프로그램
          등<strong>복잡한 단계를 모두 건너뜁니다.</strong>
          <br />
          필요한 정보(속도, 가속도, 이동 물체의 질량, 이동 거리)만 입력하면 바로
          선택하고 사용할 수 있는 선형 로봇을 <strong>프리모 로보틱스</strong>가
          제작합니다.
        </p>
      </div>

      <div class="benefit-grid">
        <div class="benefit-card">
          <div class="benefit-num">01</div>
          <div class="benefit-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>
          <div class="benefit-title">인건비 절감</div>
          <div class="benefit-body">
            모션 제어 프로그램이 불필요합니다. 전문 엔지니어 없이도 현장
            담당자가 직접 운영할 수 있어 인건비를 대폭 절감합니다.
          </div>
          <span class="benefit-tag">모션 제어 불필요</span>
        </div>

        <div class="benefit-card">
          <div class="benefit-num">02</div>
          <div class="benefit-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              <line x1="12" y1="12" x2="12" y2="16" />
              <line x1="10" y1="14" x2="14" y2="14" />
            </svg>
          </div>
          <div class="benefit-title">투자비 절감</div>
          <div class="benefit-body">
            드라이버 수량 절감 및 별도 모션 제어기가 불필요합니다. 초기 도입
            비용을 최소화하여 빠른 ROI를 실현합니다.
          </div>
          <span class="benefit-tag">드라이버·제어기 절감</span>
        </div>

        <div class="benefit-card">
          <div class="benefit-num">03</div>
          <div class="benefit-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div class="benefit-title">셋업 단축 & 유지비 절감</div>
          <div class="benefit-body">
            시스템 통합·배선 작업이 간소화되어 셋업 기간이 단축됩니다. 공통 전원
            사용으로 전력 사용량도 크게 절감됩니다.
          </div>
          <span class="benefit-tag">전력 최대 70% 절감</span>
        </div>
      </div>
    </section>
  );
}
