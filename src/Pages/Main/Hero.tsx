export function Hero() {
  return (
    <section id="hero">
      <div class="hero-bg"></div>
      <div class="hero-grid"></div>
      <div class="hero-track"></div>
      <div class="hero-module">
        <div class="hero-module-inner"></div>
      </div>

      <div class="hero-content">
        <p class="hero-label">주식회사 프리모 로보틱스 · Since 2023</p>
        <h1 class="hero-title">
          지능형
          <br />
          <span class="accent">이송시스템의</span>
          <br />
          새로운 주자
        </h1>
        <p class="hero-desc">
          프리모 로보틱스는 정밀 이송 기술로 모든 공정을 완벽하게 제어하며
          <br />
          글로벌 이송 시스템의 패러다임을 혁신합니다{" "}
        </p>
        <div class="hero-btns">
          <a class="btn-primary" href="#core-tech">
            기술 보기
          </a>
          <a class="btn-secondary" href="#contact">
            문의하기
          </a>
        </div>
      </div>

      <div class="hero-stats">
        <div class="stat-item">
          <div class="stat-num">3+</div>
          <div class="stat-label">Years Experience</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">4+</div>
          <div class="stat-label">Projects Delivered</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">1 μm</div>
          <div class="stat-label">Precision Accuracy</div>
        </div>
      </div>
    </section>
  );
}
