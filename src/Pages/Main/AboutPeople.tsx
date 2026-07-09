import './AboutPeople.css';

export function AboutPeople() {
  const peopleMeta: {}[] = [];
  return (
    <div id="AboutPeople">
      {/* */}
      <section>
        <div class="section-label">Mission & Vision</div>
        <h2 class="section-title">우리가 나아가는 방향</h2>
        <p class="section-sub">
          ㈜프리모 로보틱스는 병렬 컴퓨팅 기반의 지능형 모션 제어 기술로 스마트
          자동화의 새로운 기준을 만들어갑니다.
        </p>

        <div class="mission-grid">
          <div class="mission-card dark">
            <div class="mc-title">미션</div>
            <div class="mc-body" style={{ color: '#fff', opacity: '0.7' }}>
              <a style={{ 'font-weight': 'bold' }}>TECHNOLOGY</a>
              <br />
              고속 통신·병렬 컴퓨팅·모션 제어 기술의 융합으로 차세대 모션
              시스템을 구현합니다.
              <br />
              <a style={{ 'font-weight': 'bold' }}>CUSTOMER VALUE</a>
              <br />
              누구나 쉽고 빠르게 사용할 수 있는 지능형 모션 솔루션을 제공합니다
            </div>
            <span class="mc-accent">차세대 모션시스템</span>
          </div>
          <div class="mission-card light">
            <div class="mc-title">목표</div>
            <div class="mc-body">
              <a style={{ 'font-weight': 'bold' }}>INDUSTRY EXPANSION</a>
              <br />
              물류·설비·자동화 산업 전반으로 스마트 솔루션을 확장합니다.
              <br />
              <a style={{ 'font-weight': 'bold' }}>GLOBAL GROWTH</a>
              <br />
              세계 시장에서 신뢰받는 글로벌 스마트 모션 기업으로 성장합니다
            </div>
            <span class="mc-accent">국산화 · 글로벌 확장</span>
          </div>
        </div>
      </section>
    </div>
  );
}
