import "./CompanyNews.css";

export function CompanyNews() {
  return (
    <section>
      <div class="section-label">Premo Robotics on the Media</div>
      <h2 class="section-title">언론 보도</h2>
      <p class="section-sub">
        프리모 로보틱스의 최신 소식과 기술을 국내 주요 매체에서 확인하세요.
      </p>
      <div class="divider"></div>

      <div class="news-layout">
        <a
          class="news-featured"
          href="https://www.fnnews.com/news/202410170937493114"
          target="_blank"
          rel="noopener"
        >
          <div class="featured-visual">
            <div class="featured-visual-inner">
              <div class="featured-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,.7)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <polyline points="8 21 12 17 16 21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div class="featured-event">
                <span>2024 ROBOT WORLD</span>
                <strong>스마트 드라이버 LMD 1500</strong>
              </div>
            </div>
          </div>
          <div class="featured-body">
            <div class="featured-meta">
              <span class="news-badge">주요 보도</span>
              <span class="news-outlet">파이낸셜뉴스</span>
              <span class="news-date">2024. 10. 17</span>
            </div>
            <div class="featured-title">
              프리모 로보틱스, '2024 로보월드' 참가
              <br />
              지능형 이송 시스템 공개
            </div>
            <div class="featured-desc">
              지능형 로봇 제어 및 이송 시스템 전문기업 프리모 로보틱스가 일산
              킨텍스 '2024 로보월드'에 참가, PC 프로그램 없이 작동하는 PLC 기반
              자체 분산제어 기술과 스마트 드라이버 LMD 1500을 선보였습니다. 해외
              의존 기술의 국산화 성공 사례로 주목받았습니다.
            </div>
            <span class="read-link">
              기사 보기
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="2" y1="7" x2="12" y2="7" />
                <polyline points="8,3 12,7 8,11" />
              </svg>
            </span>
          </div>
        </a>

        <div class="news-grid">
          <a
            class="news-card"
            href="https://www.newspim.com/news/view/20241017000156"
            target="_blank"
            rel="noopener"
          >
            <div class="news-card-meta">
              <span class="news-outlet">뉴스핌</span>
              <span class="news-date">2024. 10. 17</span>
            </div>
            <div class="news-card-title">
              프리모 로보틱스, '2024 로보월드' 참가… '지능형 이송 시스템' 공개
            </div>
            <div class="news-card-desc">
              국내 유일 PLC 기반 분산제어 기술 자체 개발, 수천 개
              액추에이터·센서 동시 제어 시연. 내년 본격 양산 계획 발표.
            </div>
            <div class="news-card-footer">
              <span class="news-card-outlet">Newspim</span>
              <div class="arrow-icon">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#0057ff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="2" y1="6" x2="10" y2="6" />
                  <polyline points="7,3 10,6 7,9" />
                </svg>
              </div>
            </div>
          </a>

          <a
            class="news-card"
            href="https://www.irobotnews.com/news/articleView.html?idxno=36363"
            target="_blank"
            rel="noopener"
          >
            <div class="news-card-meta">
              <span class="news-outlet">로봇신문</span>
              <span class="news-date">2024. 10. 17</span>
            </div>
            <div class="news-card-title">
              프리모 로보틱스, '2024 로보월드'서 지능형 이송 시스템 공개
            </div>
            <div class="news-card-desc">
              '스마트 드라이버 LMD 1500' 물류 자동화 장비 적용 데모 시현.
              제약·자동차·바이오·스마트팩토리 등 다분야 확장 계획.
            </div>
            <div class="news-card-footer">
              <span class="news-card-outlet">iRobot News</span>
              <div class="arrow-icon">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#0057ff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="2" y1="6" x2="10" y2="6" />
                  <polyline points="7,3 10,6 7,9" />
                </svg>
              </div>
            </div>
          </a>

          <a
            class="news-card"
            href="https://kidd.co.kr/news/238818"
            target="_blank"
            rel="noopener"
          >
            <div class="news-card-meta">
              <span class="news-outlet">산업일보</span>
              <span class="news-date">2024. 10. 25</span>
            </div>
            <div class="news-card-title">
              분산 제어 기술 국산화… "수백 개 이송로봇 동시 제어"
            </div>
            <div class="news-card-desc">
              병렬 컴퓨팅 기반 지능형 이송 시스템 전시. 구간별 분산 제어로 속도
              저하 없이 전체 제조 라인 제어 가능, 이차전지 분야 중심 활용.
            </div>
            <div class="news-card-footer">
              <span class="news-card-outlet">KIDD</span>
              <div class="arrow-icon">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#0057ff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="2" y1="6" x2="10" y2="6" />
                  <polyline points="7,3 10,6 7,9" />
                </svg>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
