export function AboutUs() {
  return (
    <section id="about">
      <div class="about-layout">
        <div class="about-text-content ">
          <p class="section-label">ABOUT US</p>
          <h2 class="section-title">프리모 로보틱스</h2>
          <div class="divider"></div>
          <p class="about-detail">
            세계 최고 수준의 네트워크 병렬 컴퓨터 기술을 보유한 프리모
            로보틱스의 기술진은, 어려운 셋업이 필요없는, 사용이 쉽고, 유연한
            확장이 가능한, Control Network 기반의 모듈형의 선형 로봇 시스템 PMMS
            (Premo Robotics Moving Magnet Solution) 를 개발하였습니다.
          </p>
          <div class="team-row">
            <div class="team-card">
              <div class="team-avatar">👨‍💼</div>
              <div class="team-name">R&D Team</div>
              <div class="team-role">Engineering</div>
            </div>
            <div class="team-card">
              <div class="team-avatar">👩‍💻</div>
              <div class="team-name">SW Team</div>
              <div class="team-role">Software</div>
            </div>
            <div class="team-card">
              <div class="team-avatar">🤝</div>
              <div class="team-name">Sales Team</div>
              <div class="team-role">Business</div>
            </div>
          </div>
        </div>
        <div class="about-card-grid ">
          <div class="about-card">
            <div class="about-card-title">VISION</div>
            <div class="about-card-body">
              프리모 로보틱스는 더 이상 고객이 모션 시스템에 대해 걱정하지 않고,
              간단하게 사용할 수 있는 선형 로봇을 개발하여, 고객들이 원하는
              모션을, 쉽고 빠르게 구현할 수 있도록, 최선을 다하겠습니다
            </div>
          </div>
          <div class="about-card">
            <div class="about-card-title" style={{ color: 'var(--black)' }}>
              설립
            </div>
            <div class="about-card-body">
              2023년 창립 이후 정밀 이송기술을 개척해왔습니다.
            </div>
          </div>
          <div class="about-card">
            <div class="about-card-title" style={{ color: 'var(--black)' }}>
              특허
            </div>
            <div class="about-card-body">
              이송 시스템 관련 특허 출원과 SW 지적 재산권 등록을 마쳤습니다
            </div>
          </div>
          <div class="about-card">
            <div class="about-card-title" style={{ color: 'var(--black)' }}>
              인증
            </div>
            <div class="about-card-body">
              23년 8월 30일자로, 피엠에프는 혁신 성장 유형의 벤처 기업으로 확인
              되었습니다.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
