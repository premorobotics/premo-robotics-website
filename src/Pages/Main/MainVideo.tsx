import "./MainVideo.css";

export function MainVideo() {
  const MAIN_VIDEO_ID = "A47RzBHWjwo";

  return (
    <section id="hero" style={{ "margin-bottom": "75vh" }}>
      <div class="hero">
        <div class="video-bg">
          <iframe
            id="yt-bg"
            src={`https://www.youtube.com/embed/${MAIN_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${MAIN_VIDEO_ID}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1`}
            allow="autoplay; encrypted-media"
            allowfullscreen
          ></iframe>
        </div>

        <div class="overlay"></div>
        <div class="overlay-grain"></div>

        <div class="hero-content">
          <h1 class="hero-title">
            <span class="line2">Just Motion</span>
          </h1>
          <p class="hero-sub">
            제어 프로그램 없이 누구나 즉시 사용하는
            <br />
            국내 최초 지능형 이송 로봇 시스템
          </p>
        </div>

        <div class="hero-stats">
          <div class="hero-stat">
            <div class="stat-value">
              10x<span>+</span>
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
    </section>
  );
}
