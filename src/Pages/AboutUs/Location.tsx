import { onMount, createSignal } from "solid-js";
import "./Location.css";

export function Location() {
  const [activeOffice, setActiveOffice] = createSignal(0);

  const offices = [
    {
      id: "uiwang",
      label: "의왕 본사",
      name: "대영골든밸리",
      address: "경기도 의왕시 경수대로 257",
      detail: "대영골든밸리 1006호",
      postal: "16074",
      mapImage: "/images/map-uiwang.svg",
      mapAlt: "의왕 사무소 지도 - 경기도 의왕시 경수대로 257",
      kakaoUrl:
        "https://map.kakao.com/link/map/프리모 로보틱스 의왕,37.3447,126.9687",
      naverUrl:
        "https://map.naver.com/v5/search/" +
        encodeURIComponent("경기도 의왕시 경수대로 257 대영골든밸리"),
    },
    {
      id: "suwon",
      label: "수원 사무소",
      name: "델타원지식산업센터",
      address: "경기도 수원시 권선구 산업로 198",
      detail: "델타원지식산업센터 832호",
      postal: "16648",
      mapImage: "/images/map-suwon.svg",
      mapAlt: "수원 사무소 지도 - 경기도 수원시 권선구 산업로 198",
      kakaoUrl:
        "https://map.kakao.com/link/map/프리모 로보틱스 수원,37.2480,127.0000",
      naverUrl:
        "https://map.naver.com/v5/search/" +
        encodeURIComponent(
          "경기도 수원시 권선구 산업로 198 델타원지식산업센터",
        ),
    },
  ];

  const TEL = "031-8067-6652";
  const EMAIL = "premorobo@premorobo.com";

  const office = () => offices[activeOffice()];

  return (
    <section id="location" class="location-section">
      <div class="location-inner">
        {/* ── 텍스트 패널 ── */}
        <div class="location-info">
          <p class="sl">오시는 길</p>
          <h2 class="location-title">찾아오시는 방법</h2>
          <div class="location-divider" />

          {/* 사무소 탭 */}
          <div class="office-tabs">
            {offices.map((o, i) => (
              <button
                class={`office-tab${activeOffice() === i ? " is-active" : ""}`}
                onClick={() => setActiveOffice(i)}
                type="button"
              >
                <span class="office-tab-dot" />
                {o.label}
              </button>
            ))}
          </div>

          {/* 주소 정보 */}
          <div class="info-rows">
            <div class="info-row">
              <div class="info-icon">
                {/* location pin */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div class="info-text">
                <div class="info-label">주소</div>
                <div class="info-value">{office().address}</div>
                <div class="info-sub">{office().detail}</div>
                <div class="info-sub">우편번호 {office().postal}</div>
              </div>
            </div>

            <div class="info-row">
              <div class="info-icon">
                {/* phone */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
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
                {/* mail */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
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

          {/* CTA 버튼 */}
          <div class="location-ctas">
            <a
              href={office().kakaoUrl}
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
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              카카오맵으로 보기
            </a>
            <a
              href={office().naverUrl}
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
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              네이버맵으로 보기
            </a>
          </div>
        </div>

        {/* ── 지도 패널 ── */}
        <div class="location-map">
          <div class="map-image-wrap">
            <img
              src={office().mapImage}
              alt={office().mapAlt}
              class="map-screenshot"
            />
            {/* 이미지 없을 때 폴백 플레이스홀더 */}
            <div class="map-placeholder" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <circle
                  cx="32"
                  cy="27"
                  r="12"
                  stroke="#0057ff"
                  stroke-width="2.5"
                />
                <circle cx="32" cy="27" r="4" fill="#0057ff" />
                <path
                  d="M32 39c0 0-14 14-14 22h28c0-8-14-22-14-22z"
                  stroke="#0057ff"
                  stroke-width="2.5"
                  stroke-linejoin="round"
                />
              </svg>
              <span>
                지도 이미지를
                <br />
                /images/
                {office().id === "uiwang" ? "map-uiwang.svg" : "map-suwon.svg"}
                <br />
                경로에 넣어주세요
              </span>
            </div>
          </div>
          <div class="map-pin-label">
            <span class="map-pin-dot" />
            프리모 로보틱스 · {office().name}
          </div>
        </div>
      </div>
    </section>
  );
}
