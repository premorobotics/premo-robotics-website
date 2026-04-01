import "./MainVideo.css";

export function MainVideo() {
  return (
    <div class="hero">
      <div class="video-bg">
        <iframe
          id="yt-bg"
          src="https://www.youtube.com/embed/hCDcgLwPNxM?autoplay=1&mute=1&loop=1&playlist=ScMzIvxBSi4&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1"
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>
      </div>

      <div class="overlay"></div>
      <div class="overlay-grain"></div>

      <div class="hero-content">
        <div class="hero-eyebrow">Precision Motion Forward</div>
        <h1 class="hero-title">
          <span class="accent">No Coding.</span>
          <span class="line2">Just Motion.</span>
        </h1>
        <p class="hero-sub">
          제어 프로그램 없이 누구나 즉시 사용하는
          <br />
          국내 최초 지능형 이송 로봇 시스템
        </p>
        <div class="hero-ctas">
          <a href="#" class="btn-primary">
            제품 보기
            <svg
              viewBox="0 0 14 14"
              fill="none"
              stroke="#fff"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="2" y1="7" x2="12" y2="7" />
              <polyline points="8,3 12,7 8,11" />
            </svg>
          </a>
          <a href="#" class="btn-ghost">
            회사 소개
          </a>
        </div>
      </div>

      <div class="scroll-down">
        <span class="scroll-down-label">Scroll</span>
        <div class="scroll-arrow">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="rgba(255,255,255,.5)"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="2,4 6,8 10,4" />
          </svg>
        </div>
      </div>

      <div class="vid-ctrl">
        <div
          class="vid-btn"
          id="btn-mute"
          /*  onclick="toggleMute()" */ title="음소거 토글"
        >
          <svg
            id="icon-mute"
            viewBox="0 0 14 14"
            fill="none"
            stroke="rgba(255,255,255,.7)"
            stroke-width="1.5"
            stroke-linecap="round"
          >
            <polygon points="1,4 5,4 9,1 9,13 5,10 1,10" />
            <line x1="11" y1="4" x2="13" y2="10" class="unmuted" />
            <line x1="13" y1="4" x2="11" y2="10" class="unmuted" />
          </svg>
        </div>
        <div
          class="vid-btn"
          id="btn-pause"
          /*  onclick="togglePause()"*/ title="일시정지 토글"
        >
          <svg
            id="icon-pause"
            viewBox="0 0 14 14"
            fill="none"
            stroke="rgba(255,255,255,.7)"
            stroke-width="1.5"
            stroke-linecap="round"
          >
            <line x1="4" y1="2" x2="4" y2="12" />
            <line x1="10" y1="2" x2="10" y2="12" />
          </svg>
        </div>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <div class="stat-value">
            10<span>+</span>
          </div>
          <div class="stat-label">년 R&D 연구개발</div>
        </div>
        <div class="hero-stat">
          <div class="stat-value">
            3<span>-step</span>
          </div>
          <div class="stat-label">P·C·U 즉시 가동</div>
        </div>
        <div class="hero-stat">
          <div class="stat-value">
            70<span>%</span>
          </div>
          <div class="stat-label">전력 사용량 절감</div>
        </div>
        <div class="hero-stat">
          <div class="stat-value">
            10<span>MD</span>
          </div>
          <div class="stat-label">이내 셋업 완료</div>
        </div>
      </div>
    </div>
  );
}
