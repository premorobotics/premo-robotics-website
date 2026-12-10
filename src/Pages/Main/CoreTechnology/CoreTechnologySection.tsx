import { For } from 'solid-js';
import './CoreTechnologySection.css';

/* ─── Data ───────────────────────────────────────────────── */
const timelineData = [
  {
    period: '2014 – 2018',
    title: '기술 벤치마킹',
    tag: 'R&D',
    desc: '정부지원사업 선진 장비사 제어기 벤치마킹 — 고속 다중 다축 제어 기술 개발',
  },
  {
    period: '2018 – 2022',
    title: '자체 LMS 제어기 개발',
    tag: '개발',
    desc: 'LMS 제어기 자체 개발 착수. 3축 LMS 제어기 상용 버전 개발 (FPGA & DSP)',
  },
  {
    period: '2022',
    title: '법인 설립',
    tag: '설립',
    desc: '프리모 로보틱스 법인 설립',
  },
  {
    period: '2023',
    title: '벤처기업 인증 & 투자 유치',
    tag: '성장',
    desc: '벤처기업 인증 및 중앙연구소 설립. 미래에셋 컴퍼니제어 투자 유치',
  },
  {
    period: '2024',
    title: '제품 상용화',
    tag: '출시',
    desc: '시제품 첫 수주 및 납품 성공. Smart Driver LMD 1500 상용 제품 출시. 15축 확장형 로봇 데모기 개발 완료',
  },
];

const techCards = [
  {
    icon: '⬡',
    label: 'NETWORK',
    title: '네트워크 병렬 컴퓨팅',
    sub: '분산 제어 기술',
    body: '고속 네트워크 통신 기술과 다중 채널 통신에 기반하여 데이터 전송과 제어 명령을 효율적으로 처리하며, 시스템의 높은 신뢰성과 운용 효율성을 확보했습니다.',
  },
  {
    icon: '◎',
    label: 'INTELLIGENCE',
    title: '온보드 인텔리전스',
    sub: '내장형 지능 소프트웨어',
    body: '온보드 인텔리전스와 고속 네트워크 인터페이스를 갖춘 모듈식 설계를 통해 수많은 Mover를 정밀하고 효율적으로 제어합니다.',
  },
  {
    icon: '⊕',
    label: 'MOVER CONTROL',
    title: 'Mover 중심 제어',
    sub: '모터가 아닌 Mover',
    body: '실시간으로 공유되는 정보와 분산제어를 통해, 중앙 집중식 모션 시스템의 복잡함을 없애고, 모든 Mover를 독립적으로 제어합니다.',
  },
];

/* ─── Timeline (always expanded) ────────────────────────── */
function TimelineSection() {
  return (
    <section class="ct-timeline-section">
      <span class="eyebrow">R&amp;D Journey</span>
      <h2 class="section-title">
        10년 이상의 연구개발과
        <br />
        지속적인 기술 투자
      </h2>
      <p class="section-sub">
        독자적인 병렬 컴퓨팅 기반 모션 제어 기술을 구축하였습니다
      </p>

      <div class="ct-track">
        <For each={timelineData}>
          {(item) => (
            <div class="ct-node">
              <div class="ct-node-dot" />
              <div class="ct-node-header">
                <span class="ct-node-period">{item.period}</span>
                <span class="ct-node-tag">{item.tag}</span>
              </div>
              <div class="ct-node-card">
                <h3 class="ct-node-title">{item.title}</h3>
                <p class="ct-node-desc">{item.desc}</p>
              </div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

/* ─── Tech ───────────────────────────────────────────────── */
function TechSection() {
  return (
    <section class="ct-tech-section">
      <span class="eyebrow">Architecture</span>
      <h2 class="section-title">
        하드웨어와 소프트웨어가
        <br />
        완벽하게 통합된 기술
      </h2>
      <div class="ct-cards">
        <For each={techCards}>
          {(card, i) => (
            <div class="ct-card">
              <div class="ct-card-top">
                <span class="ct-card-num">
                  {String(i() + 1).padStart(2, '0')}
                </span>
                <span class="ct-card-label">{card.label}</span>
              </div>
              <h3 class="ct-card-title">{card.title}</h3>
              <p class="ct-card-sub">{card.sub}</p>
              <p class="ct-card-body">{card.body}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

export function CoreTechnologyPage() {
  return (
    <>
      <TimelineSection />
      <TechSection />
    </>
  );
}
