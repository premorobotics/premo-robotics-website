import { createSignal, For } from "solid-js";

export function Solutions() {
  const solutions = [
    {
      icon: "🔋",
      label: "고속이송 기술",
      desc: "프리모 로보틱스의 선형 모션 기반 이송 시스템은 생산 공정에서 요구되는 고속 이동과 안정적인 동기 제어를 구현합니다. 기존 컨베이어 시스템보다 빠른 속도와 높은 처리량을 제공하여 생산 효율을 극대화합니다.",
    },
    {
      icon: "💻",
      label: "초정밀 위치제어",
      desc: "프리모 로보틱스 시스템은 μm 단위의 정밀 위치 제어를 통해 고정밀 생산 공정에 최적화된 모션 성능을 제공합니다. 정밀 부품 제조 및 검사 공정에서 높은 정확도와 안정성을 확보할 수 있습니다.",
    },
    {
      icon: "🏭",
      label: "유연한 생산 라인",
      desc: "프리모 로보틱스의 모듈형 선형 로봇 구조는 생산 환경 변화에 맞춰 라인 확장 및 재구성이 가능하여 다양한 생산 시나리오에 대응할 수 있습니다.",
    },
    {
      icon: "⚙️",
      label: "지능형 자동화 시스템",
      desc: "프리모 로보틱스의 자동화 시스템은 PLC 기반 제어와 통합 모션 제어 기술을 통해 기존 생산 설비와 쉽게 연동됩니다. 이를 통해 빠른 시스템 구축과 효율적인 공정 운영이 가능합니다",
    },
  ];

  const [selectedSolution, setSelectedSolution] = createSignal<number>(0);

  return (
    <section id="solutions">
      <h2 class="section-title ">산업 솔루션</h2>
      <p class="section-sub ">
        프리모 로보틱스의 PMMS(PMF Moving Magnet Solution) 와 PMXT 기술은 기존
        컨베이어 시스템을 대체하여 스마트 제조 환경에 최적화된 솔루션을
        제공합니다
      </p>

      <div class="solutions-layout">
        <div class="solution-list ">
          <For each={solutions}>
            {(solution, index) => {
              return (
                <div
                  class={
                    selectedSolution() === index()
                      ? "solution-item active"
                      : "solution-item"
                  }
                  onClick={(e) => {
                    setSelectedSolution(index());
                  }}
                >
                  <div class="solution-item-num">{`0${index() + 1}`}</div>
                  <div class="solution-item-info">
                    <div class="solution-item-name">{solution.label}</div>
                    <div class="solution-item-desc">{solution.desc}</div>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
        <div class="solution-visual " id="sol-visual">
          <div class="sol-vis-inner">
            <span class="sol-vis-icon" id="sol-icon">
              {solutions[selectedSolution()].icon}
            </span>
            <div class="sol-vis-label" id="sol-name">
              {solutions[selectedSolution()].label}
            </div>
            <p
              id="sol-desc"
              style="font-size: 13px; color: var(--gray-3); margin-top: 12px; padding: 0 32px; line-height: 1.7; font-weight: 300;"
            >
              {solutions[selectedSolution()].desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
