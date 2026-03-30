import "./SolutionExplanation.css";

export function SolutionExplanation() {
  return (
    <div class="section">
      <div class="top-label">PMMS Robot System</div>
      <h2 class="section-title">
        선형 이송 로봇 모듈 <span>LMS</span>
      </h2>
      <p class="section-desc">
        전·후·좌·우 이동이 가능한 선형 이송 로봇 시스템으로, 당사의 네트워크
        병렬 컴퓨터 기반 제어 시스템을 탑재한
        <strong>Smart Driver LMD 1500</strong>에 의해 동작합니다.
        <br />1 m 길이의 모듈을 여러 개 손쉽게 연결하여 다양한 선형 모션을
        자유롭게 구성할 수 있습니다.
      </p>

      <div class="driver-chip">
        <div class="driver-dot"></div>
        <span class="driver-name">Smart Driver LMD 1500</span>
        <span class="driver-sub">네트워크 병렬 컴퓨터 기반 제어</span>
      </div>

      <div class="robot-stage">
        <div class="robot-stage-label">모듈 구성 예시 — 1 m × 5개 연결</div>
        <svg
          class="rail-wrap"
          viewBox="0 0 680 148"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id="arrR"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="#0057ff"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </marker>
            <marker
              id="arrL"
              viewBox="0 0 10 10"
              refX="2"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M8 1L2 5L8 9"
                fill="none"
                stroke="#0057ff"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </marker>
          </defs>
          <rect x="20" y="112" width="640" height="10" rx="3" fill="#e8ecf2" />
          <rect x="20" y="104" width="640" height="6" rx="2" fill="#c8d0dc" />
          <line
            x1="20"
            y1="107"
            x2="660"
            y2="107"
            stroke="#b0bac8"
            stroke-width="0.5"
          />

          <rect
            x="22"
            y="64"
            width="118"
            height="44"
            rx="6"
            fill="#ebf1ff"
            stroke="#0057ff"
            stroke-width="1"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="11"
            font-weight="700"
            fill="#003acc"
            x="81"
            y="83"
            text-anchor="middle"
          >
            Module 01
          </text>
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#4a5568"
            x="81"
            y="98"
            text-anchor="middle"
          >
            1 m
          </text>
          <rect x="138" y="78" width="10" height="16" rx="2.5" fill="#9ba5b4" />

          <rect
            x="148"
            y="64"
            width="118"
            height="44"
            rx="6"
            fill="#ebf1ff"
            stroke="#0057ff"
            stroke-width="1"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="11"
            font-weight="700"
            fill="#003acc"
            x="207"
            y="83"
            text-anchor="middle"
          >
            Module 02
          </text>
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#4a5568"
            x="207"
            y="98"
            text-anchor="middle"
          >
            1 m
          </text>
          <rect x="264" y="78" width="10" height="16" rx="2.5" fill="#9ba5b4" />

          <rect
            x="274"
            y="64"
            width="118"
            height="44"
            rx="6"
            fill="#dce8ff"
            stroke="#0057ff"
            stroke-width="1.5"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="11"
            font-weight="700"
            fill="#003acc"
            x="333"
            y="83"
            text-anchor="middle"
          >
            Module 03
          </text>
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#4a5568"
            x="333"
            y="98"
            text-anchor="middle"
          >
            1 m
          </text>
          <rect x="390" y="78" width="10" height="16" rx="2.5" fill="#9ba5b4" />

          <rect
            x="400"
            y="64"
            width="118"
            height="44"
            rx="6"
            fill="#ebf1ff"
            stroke="#0057ff"
            stroke-width="1"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="11"
            font-weight="700"
            fill="#003acc"
            x="459"
            y="83"
            text-anchor="middle"
          >
            Module 04
          </text>
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#4a5568"
            x="459"
            y="98"
            text-anchor="middle"
          >
            1 m
          </text>
          <rect x="516" y="78" width="10" height="16" rx="2.5" fill="#9ba5b4" />

          <rect
            x="526"
            y="64"
            width="118"
            height="44"
            rx="6"
            fill="#ebf1ff"
            stroke="#0057ff"
            stroke-width="1"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="11"
            font-weight="700"
            fill="#003acc"
            x="585"
            y="83"
            text-anchor="middle"
          >
            Module 05
          </text>
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#4a5568"
            x="585"
            y="98"
            text-anchor="middle"
          >
            1 m
          </text>

          <g class="carrier-anim">
            <rect x="290" y="48" width="86" height="20" rx="5" fill="#0057ff" />
            <text
              font-family="Pretendard,sans-serif"
              font-size="10"
              font-weight="700"
              fill="#ffffff"
              x="333"
              y="62"
              text-anchor="middle"
            >
              CARRIER
            </text>
            <rect x="308" y="68" width="6" height="8" rx="1.5" fill="#003acc" />
            <rect x="352" y="68" width="6" height="8" rx="1.5" fill="#003acc" />
          </g>

          <line
            x1="38"
            y1="22"
            x2="210"
            y2="22"
            stroke="#0057ff"
            stroke-width="1.2"
            marker-end="url(#arrR)"
            marker-start="url(#arrL)"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            font-weight="600"
            fill="#0057ff"
            x="124"
            y="16"
            text-anchor="middle"
          >
            X축 (전·후 이동)
          </text>

          <line
            x1="22"
            y1="132"
            x2="644"
            y2="132"
            stroke="#9ba5b4"
            stroke-width="0.8"
            stroke-dasharray="3 2"
          />
          <line
            x1="22"
            y1="128"
            x2="22"
            y2="136"
            stroke="#9ba5b4"
            stroke-width="1"
          />
          <line
            x1="644"
            y1="128"
            x2="644"
            y2="136"
            stroke="#9ba5b4"
            stroke-width="1"
          />
          <text
            font-family="Pretendard,sans-serif"
            font-size="10"
            fill="#9ba5b4"
            x="333"
            y="146"
            text-anchor="middle"
          >
            총 구성 길이: 5 m (1 m 모듈 × 5개 연결)
          </text>
        </svg>
      </div>

      <div class="feat-grid">
        <div class="feat-card">
          <span class="feat-num">Feature 01</span>
          <div class="feat-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
              <polyline points="7 10 10 13 17 8" />
            </svg>
          </div>
          <div class="feat-title">PC/PLC 직접 명령</div>
          <div class="feat-body">
            메인 모션 제어기가 불필요하며, 복잡한 물류 환경도 최대 10 MD 이내
            셋업이 가능합니다. 별도 컨트롤러 없이 PC 또는 PLC에서 직접 명령을
            내릴 수 있어 구성이 단순합니다.
          </div>
        </div>

        <div class="feat-card">
          <span class="feat-num">Feature 02</span>
          <div class="feat-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-4.5" />
            </svg>
          </div>
          <div class="feat-title">축별 자동 복구 & 쉬운 확장성</div>
          <div class="feat-body">
            축 단위 자동 복구 기능으로 장애 발생 시 빠른 대응이 가능합니다.
            슬라이드·모터 변경 및 모듈 추가 확장이 용이하여 현장 요구 변화에
            유연하게 대응합니다.
          </div>
        </div>

        <div class="feat-card">
          <span class="feat-num">Feature 03</span>
          <div class="feat-icon">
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
          <div class="feat-title">공통 전원으로 전력 절감</div>
          <div class="feat-body">
            모든 모듈이 공통 전원을 공유하여 개별 전원 대비 전력 사용량을 최대
            70% 이상 절감합니다. 운영 비용 절감과 에너지 효율화를 동시에
            실현합니다.
          </div>
        </div>

        <div class="feat-card">
          <span class="feat-num">Feature 04</span>
          <div class="feat-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0057ff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <line x1="9" y1="12" x2="15" y2="12" stroke-dasharray="2 1" />
            </svg>
          </div>
          <div class="feat-title">클린룸·진공 챔버 적용 가능</div>
          <div class="feat-body">
            케이블이 불필요한 설계로 클린룸 및 진공 챔버 환경에 그대로 적용할 수
            있습니다. 이물질 발생 원인을 최소화하여 반도체·디스플레이·바이오
            공정에 최적입니다.
          </div>
        </div>
      </div>
    </div>
  );
}
