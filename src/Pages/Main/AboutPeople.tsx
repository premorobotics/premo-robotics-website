import { For } from 'solid-js';
import './AboutPeople.css';

const CARDS = [
  {
    variant: 'dark',
    label: 'Mission',
    title: '미션',
    items: [
      {
        key: 'TECHNOLOGY',
        text: '고속 통신·병렬 컴퓨팅·모션 제어 기술의 융합으로 차세대 모션 시스템을 구현합니다.',
      },
      {
        key: 'CUSTOMER VALUE',
        text: '누구나 쉽고 빠르게 사용할 수 있는 지능형 모션 솔루션을 제공합니다.',
      },
    ],
  },
  {
    variant: 'light',
    label: 'Vision',
    title: '목표',
    items: [
      {
        key: 'INDUSTRY EXPANSION',
        text: '물류·설비·자동화 산업 전반으로 스마트 솔루션을 확장합니다.',
      },
      {
        key: 'GLOBAL GROWTH',
        text: '세계 시장에서 신뢰받는 글로벌 스마트 모션 기업으로 성장합니다.',
      },
    ],
  },
];

export function AboutPeople() {
  return (
    <section id="AboutPeople">
      <span class="eyebrow">About Us</span>
      <h2 class="section-title">우리가 나아가는 방향</h2>
      <p class="section-sub">
        ㈜프리모 로보틱스는 병렬 컴퓨팅 기반의 지능형 모션 제어 기술로 스마트
        자동화의 새로운 기준을 만들어갑니다.
      </p>

      <div class="mission-grid">
        <For each={CARDS}>
          {(card) => (
            <div class={`mission-card ${card.variant}`}>
              <div class="mc-eyebrow">{card.label}</div>
              <div class="mc-title">{card.title}</div>
              <ul class="mc-list">
                <For each={card.items}>
                  {(item) => (
                    <li>
                      <div class="mc-key">{item.key}</div>
                      <p class="mc-body">{item.text}</p>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
