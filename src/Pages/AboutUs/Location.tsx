import { onMount } from "solid-js";
import "./Location.css";

declare global {
  interface Window {
    kakao: any;
  }
}

export function Location() {
  const ADDRESS = "경기도 의왕시 경수대로 257, 대영골든밸리 1006호";
  const POSTAL = "16074";
  const TEL = "031-8067-6652";
  const EMAIL = "premorobo@premorobo.com";

  // 프리모 로보틱스 좌표
  const LAT = 37.3447;
  const LNG = 126.9687;

  let mapRef!: HTMLDivElement;

  const kakaoUrl = `https://map.kakao.com/link/map/프리모 로보틱스,${LAT},${LNG}`;

  onMount(() => {
    const script = document.createElement("script");

    script.src =
      "https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey=YOUR_APP_KEY";

    script.async = true;

    document.head.appendChild(script);

    script.onload = () => {
      window.kakao.maps.load(() => {
        const container = mapRef;

        const options = {
          center: new window.kakao.maps.LatLng(LAT, LNG),
          level: 3,
        };

        const map = new window.kakao.maps.Map(container, options);

        // 마커 생성
        const markerPosition = new window.kakao.maps.LatLng(LAT, LNG);

        const marker = new window.kakao.maps.Marker({
          position: markerPosition,
        });

        marker.setMap(map);

        // 인포윈도우
        const infowindow = new window.kakao.maps.InfoWindow({
          content: `
            <div style="
              padding:10px 14px;
              font-size:14px;
              font-weight:600;
              white-space:nowrap;
            ">
              프리모 로보틱스
            </div>
          `,
        });

        infowindow.open(map, marker);
      });
    };
  });

  return (
    <section id="location" class="location-section">
      <div class="location-inner">
        {/* 텍스트 패널 */}
        <div class="location-info">
          <p class="sl">오시는 길</p>
          <h2 class="location-title">찾아오시는 방법</h2>
          <div class="location-divider" />

          <div class="info-rows">
            <div class="info-row">
              <div class="info-text">
                <div class="info-label">주소</div>
                <div class="info-value">{ADDRESS}</div>
                <div class="info-sub">우편번호 {POSTAL}</div>
              </div>
            </div>

            <div class="info-row">
              <div class="info-text">
                <div class="info-label">전화</div>
                <a href={`tel:${TEL}`} class="info-value info-link">
                  {TEL}
                </a>
              </div>
            </div>

            <div class="info-row">
              <div class="info-text">
                <div class="info-label">이메일</div>
                <a href={`mailto:${EMAIL}`} class="info-value info-link">
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div class="location-ctas">
            <a
              href={kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-map"
            >
              카카오맵으로 보기
            </a>

            <a
              href={`https://map.naver.com/v5/search/${encodeURIComponent(
                ADDRESS,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-map btn-map--ghost"
            >
              네이버맵으로 보기
            </a>
          </div>
        </div>

        {/* 지도 */}
        <div class="location-map">
          <div ref={mapRef} class="kakao-map" />

          <div class="map-pin-label">
            <span class="map-pin-dot" />
            프리모 로보틱스 · 대영골든밸리 1006호
          </div>
        </div>
      </div>
    </section>
  );
}
