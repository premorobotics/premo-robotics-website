import "./ProductCompetitor.css";

export function ProductCompetitor() {
  return (
    <section>
      <div class="section-label">Why Premo Robotics</div>
      <h2 class="section-title">경쟁사 대비 차별점</h2>
      <p class="section-sub">
        프리모 로보틱스의 선형 로봇이 일반 경쟁 제품과 어떻게 다른지 확인하세요.
      </p>
      <div class="divider"></div>

      <div class="compare-wrap">
        <div class="compare-header">
          <div class="col-empty"></div>
          <div class="col-head competitor">
            <span class="col-head-label">일반 경쟁사</span>
            <span class="col-head-name">기존 선형 로봇</span>
          </div>
          <div class="col-head primo">
            <span class="col-head-label">Primo Robotics</span>
            <span class="col-head-name">PMMS LMS</span>
          </div>
        </div>

        <div class="compare-body">
          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              셋업 기간
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>수 주~수 개월 소요
              <span class="badge-bad">느림</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              최대 10 MD 이내
              <span class="badge-good">초고속</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              모션 제어기
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              별도 메인 제어기 필수
              <span class="badge-bad">추가 비용</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              PC / PLC 직접 명령
              <span class="badge-good">불필요</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              전력 사용량
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              축별 개별 전원 공급
              <span class="badge-bad">비효율</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              공통 전원 공유
              <span class="badge-good">최대 70% 절감</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 .49-4.5" />
              </svg>
              장애 복구
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              수동 점검·재설정 필요
              <span class="badge-bad">시간 소요</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              축별 자동 복구
              <span class="badge-good">자동</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <polyline points="5 9 2 12 5 15" />
                <polyline points="19 9 22 12 19 15" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
              모듈 확장
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              재설계·재배선 필요
              <span class="badge-bad">복잡</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>1 m 모듈 연결만으로 확장
              <span class="badge-good">간편</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              클린룸·진공 챔버
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              별도 케이블 처리 필요
              <span class="badge-bad">제한적</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              케이블 불필요 설계
              <span class="badge-good">바로 적용</span>
            </div>
          </div>

          <div class="compare-row">
            <div class="cell-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
              운영 인력
            </div>
            <div class="cell-val competitor">
              <div class="dot-bad"></div>
              전문 엔지니어 상시 필요
              <span class="badge-bad">인건비↑</span>
            </div>
            <div class="cell-val primo">
              <div class="dot-good"></div>
              현장 담당자 직접 운영
              <span class="badge-good">인건비 절감</span>
            </div>
          </div>
        </div>

        <div class="compare-footer">
          <div class="foot-empty"></div>
          <div class="foot-cap competitor"></div>
          <div class="foot-cap primo">
            <strong>P → C → U</strong>
            <p>3단계만으로 즉시 가동</p>
          </div>
        </div>
      </div>

      <div class="summary-strip">
        <div class="sum-card">
          <span class="sum-card-label">전력 절감</span>
          <span class="sum-card-value">70%+</span>
          <span class="sum-card-desc">
            공통 전원 공유로 전력 사용량 최대 70% 이상 절감
          </span>
        </div>
        <div class="sum-card">
          <span class="sum-card-label">셋업 기간</span>
          <span class="sum-card-value">10 MD</span>
          <span class="sum-card-desc">
            복잡한 물류 환경도 10 MD 이내 셋업 완료
          </span>
        </div>
        <div class="sum-card">
          <span class="sum-card-label">도입 단계</span>
          <span class="sum-card-value">3 Step</span>
          <span class="sum-card-desc">
            Plug in → Calibration → Usage, 3단계로 즉시 가동
          </span>
        </div>
      </div>
    </section>
  );
}
