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
          <div /*class="featured-visual"*/>
            <div
            // class="featured-visual-inner"
            >
              <img
                style={{
                  width: "100%",
                  height: "50%",
                  "object-fit": "cover",
                  display: "block",
                  "object-position": "center",
                }}
                src={"/images/article-image.jpg"}
              />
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
            href="https://www.fnnews.com/news/202503100914403186"
            target="_blank"
            rel="noopener"
          >
            <div class="news-card-meta">
              <span class="news-outlet">뉴스핌</span>
              <span class="news-date">2025. 3. 10</span>
            </div>
            <div class="news-card-title">
              프리모로보틱스, 고속정밀 이송 시스템 ‘최초 공개’
            </div>
            <div class="news-card-desc">
              프리모 로보틱스는 코엑스에서 열리는 ‘2025
              스마트공장·자동화산업전(AW 2025)'에 참여한다
            </div>
            <div class="news-card-footer">
              <span class="news-card-outlet">Financial News</span>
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
              <span class="news-outlet">ZDNET</span>
              <span class="news-date">2025. 3. 10</span>
            </div>
            <div class="news-card-title">
              프리모 로보틱스, AW2025고속정밀 이송 시스템 선봬
            </div>
            <div class="news-card-desc">
              프리모 로보틱스가 출품한 이번 전시품목은 무빙 마그넷 이송 방식의
              물류 및 이송 솔루션인 PMMS와 PMXT다
            </div>
            <div class="news-card-footer">
              <span class="news-card-outlet">ZDNET</span>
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
