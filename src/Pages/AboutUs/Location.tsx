import "./Location.css";

export function Location() {
  const ADDRESS = "경기도 의왕시 경수대로 257, 대영골든밸리 1006호";
  const POSTAL = "16074";
  const TEL = "031-8067-6652";
  const EMAIL = "premorobo@premorobo.com";

  // 카카오맵 좌표 (대영골든밸리, 의왕시 경수대로 257)
  const LAT = 37.3447;
  const LNG = 126.9687;

  const kakaoUrl = `https://map.kakao.com/link/map/프리모 로보틱스,${LAT},${LNG}`;

  const iframeSrc = `https://map.kakao.com/link/map/${encodeURIComponent("프리모 로보틱스")},${LAT},${LNG}`;

  return (
    <section id="location" class="location-section">
      <div class="location-inner">
        {/* ── 텍스트 패널 ── */}
        <div class="location-info">
          <p class="sl">오시는 길</p>
          <h2 class="location-title">찾아오시는 방법</h2>
          <div class="location-divider" />

          <div class="info-rows">
            <div class="info-row">
              <div class="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div class="info-text">
                <div class="info-label">주소</div>
                <div class="info-value">{ADDRESS}</div>
                <div class="info-sub">우편번호 {POSTAL}</div>
              </div>
            </div>

            <div class="info-row">
              <div class="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2
                    19.79 19.79 0 0 1-8.63-3.07
                    A19.5 19.5 0 0 1 4.69 12
                    19.79 19.79 0 0 1 1.21 3.4
                    A2 2 0 0 1 3.22 1h3a2 2 0 0 1 2 1.72
                    c.127.96.361 1.903.7 2.81
                    a2 2 0 0 1-.45 2.11L7.09 8.91
                    a16 16 0 0 0 6 6l1.27-1.27
                    a2 2 0 0 1 2.11-.45
                    c.907.339 1.85.573 2.81.7
                    A2 2 0 0 1 21 16z"
                  />
                </svg>
              </div>
              <div class="info-text">
                <div class="info-label">전화</div>
                <a href={`tel:${TEL}`} class="info-value info-link">
                  {TEL}
                </a>
              </div>
            </div>

            <div class="info-row">
              <div class="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12
                    c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6
                    c0-1.1.9-2 2-2z"
                  />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div class="info-text">
                <div class="info-label">이메일</div>
                <a href={`mailto:${EMAIL}`} class="info-value info-link">
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* 지도 앱으로 열기 버튼 */}
          <div class="location-ctas">
            <a
              href={kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-map"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              카카오맵으로 보기
            </a>
            <a
              href={`https://map.naver.com/v5/search/${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-map btn-map--ghost"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path
                  d="M12 2a15.3 15.3 0 0 1 4 10
                  15.3 15.3 0 0 1-4 10
                  15.3 15.3 0 0 1-4-10
                  15.3 15.3 0 0 1 4-10z"
                />
              </svg>
              네이버맵으로 보기
            </a>
          </div>
        </div>

        {/* ── 지도 패널 ── */}
        <div class="location-map">
          <iframe
            src={iframeSrc}
            title="프리모 로보틱스 위치 지도"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />

          <div class="map-pin-label">
            <span class="map-pin-dot" />
            프리모 로보틱스 · 대영골든밸리 1006호
          </div>
        </div>
      </div>
    </section>
  );
}
