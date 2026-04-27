import "./AboutPeople.css";

export function AboutPeople() {
  const peopleMeta: {}[] = [];
  return (
    <div id="AboutPeople">
      {/* */}
      <section>
        <div class="section-label">Mission & Vision</div>
        <h2 class="section-title">우리가 나아가는 방향</h2>
        <p class="section-sub">
          국내 유일 No Coding 기반 지능형 이송 시스템으로
          <br />
          한국 로봇 신산업에 공헌합니다.
        </p>

        <div class="mission-grid">
          <div class="mission-card dark">
            <div class="mc-eyebrow">Mission</div>
            <div class="mc-title">
              제어의 관점을 바꾸다
              <br />
              모터가 아닌 'Mover' 중심 제어
            </div>
            <div class="mc-body">
              프리모 로보틱스는 개별 모터를 제어하는 기존 방식에서 벗어납니다.{" "}
              <br />
              이송되는 제품, 'Mover'를 기준으로 모든 시스템이 유기적으로
              제어됩니다.
              <br />이 철학의 전환이 최고의 정밀도와 효율성을 확보하는
              핵심입니다.
            </div>
            <span class="mc-accent">Mover </span>
          </div>
          <div class="mission-card light">
            <div class="mc-eyebrow">Vision</div>
            <div class="mc-title">
              스마트 팩토리의 핵심
              <br />
              프리모 로보틱스
            </div>
            <div class="mc-body">
              프리모로보틱스는 단순한 부품회사가 아닌 4차 산업혁명을 완성할
              <br />
              스마트팩토리의 중추신경계입니다.
              <br />
              셰계 최고 수준의 분산제어 기존 시장의 패러다임을 전환하고
              있습니다.
            </div>
            <span class="mc-accent">국산화 · 글로벌 확장</span>
          </div>
        </div>
      </section>
    </div>
  );
}
