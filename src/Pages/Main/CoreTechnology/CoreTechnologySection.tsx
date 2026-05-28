import { createSignal, For, onMount } from "solid-js";
import { render } from "solid-js/web";

/* ─── CSS ────────────────────────────────────────────────── */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Pretendard:wght@300;400;500;600;700&display=swap');

  :root {
    --blue:        #0057ff;
    --blue-light:  #3d82ff;
    --blue-dark:   #003acc;
    --blue-faint:  #ebf1ff;
    --white:       #ffffff;
    --black:       #0a0a0f;
    --gray-1:      #f5f7fa;
    --gray-2:      #e8ecf2;
    --gray-3:      #9ba5b4;
    --gray-4:      #4a5568;
    --text:        #1a202c;
    --section-gap: 120px;
    --radius-sm:   6px;
    --radius-md:   12px;
    --radius-lg:   20px;
    --transition:  0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Pretendard', -apple-system, 'Apple SD Gothic Neo', sans-serif;
    background: var(--white);
    color: var(--text);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* ── Shared ──────────────────────────── */
  .section-label {
    font-size: 11px; font-weight: 700; letter-spacing: 0.15em;
    color: var(--blue); text-transform: uppercase; margin-bottom: 16px;
  }
  .section-title {
    font-size: clamp(28px, 4vw, 44px); font-weight: 700;
    letter-spacing: -0.03em; line-height: 1.15; color: var(--black);
    margin-bottom: 16px;
  }
  .section-sub {
    font-size: 16px; color: var(--gray-4); line-height: 1.7;
    max-width: 540px; margin-bottom: 64px;
  }

  /* ── HERO ────────────────────────────── */
  .hero-section {
    min-height: 100vh;
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center;
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
  }
  .hero-grid {
    display: grid; grid-template-columns: repeat(10, 1fr);
    grid-template-rows: repeat(8, 1fr);
    height: 100%; opacity: 0.35;
  }
  .grid-cell {
    border-right: 1px solid var(--gray-2);
    border-bottom: 1px solid var(--gray-2);
    animation: cellPulse 4s ease-in-out infinite;
    animation-delay: calc(var(--i) * 0.05s);
  }
  @keyframes cellPulse {
    0%, 100% { background: transparent; }
    50%       { background: var(--blue-faint); }
  }
  .hero-inner {
    position: relative; z-index: 1;
    padding: 80px 0 80px 80px;
  }
  .hero-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 0.18em;
    color: var(--blue); margin-bottom: 24px;
    display: flex; align-items: center; gap: 12px;
  }
  .hero-eyebrow::before {
    content: ''; display: block; width: 32px; height: 2px; background: var(--blue);
  }
  .hero-heading {
    font-size: clamp(36px, 5vw, 60px);
    font-weight: 700; letter-spacing: -0.04em;
    line-height: 1.1; color: var(--black); margin-bottom: 24px;
    opacity: 0; transform: translateY(24px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .hero-heading em { font-style: normal; color: var(--blue); position: relative; }
  .hero-heading em::after {
    content: ''; position: absolute;
    left: 0; bottom: -4px; right: 0; height: 3px;
    background: var(--blue-faint); border-radius: 2px;
  }
  .hero-body {
    font-size: 17px; color: var(--gray-4); line-height: 1.75; margin-bottom: 40px;
    opacity: 0; transform: translateY(16px);
    transition: opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s;
  }
  .hero-cta-row {
    display: flex; align-items: center; gap: 20px;
    opacity: 0; transform: translateY(16px);
    transition: opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s;
  }
  .hero-section.is-loaded .hero-heading,
  .hero-section.is-loaded .hero-body,
  .hero-section.is-loaded .hero-cta-row {
    opacity: 1; transform: translateY(0);
  }
  .btn-primary {
    background: var(--blue); color: var(--white); border: none;
    border-radius: var(--radius-md); padding: 14px 28px;
    font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit;
    transition: background var(--transition), transform var(--transition);
  }
  .btn-primary:hover { background: var(--blue-dark); transform: translateY(-1px); }
  .btn-ghost {
    background: none; color: var(--blue);
    border: 1.5px solid var(--blue-light); border-radius: var(--radius-md);
    padding: 14px 24px; font-size: 15px; font-weight: 600;
    cursor: pointer; font-family: inherit;
    transition: background var(--transition);
  }
  .btn-ghost:hover { background: var(--blue-faint); }
  .hero-photo-placeholder {
    position: relative; z-index: 1; height: 100%; min-height: 520px;
    display: flex; align-items: center; justify-content: center;
    padding: 80px 80px 80px 40px;
  }
  .photo-frame {
    width: 100%; max-width: 460px; height: 380px;
    background: linear-gradient(135deg, var(--gray-1) 0%, var(--blue-faint) 100%);
    border-radius: var(--radius-lg); border: 1.5px solid var(--gray-2);
    position: relative; overflow: hidden;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px;
  }
  .photo-label {
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
    color: var(--gray-3); position: absolute; top: 24px; left: 24px;
  }
  .photo-lines { display: flex; flex-direction: column; gap: 10px; width: 200px; }
  .motion-line {
    height: 3px; border-radius: 2px;
    background: linear-gradient(90deg, var(--blue) 0%, var(--blue-light) 60%, transparent 100%);
    animation: lineMove 2s ease-in-out infinite;
    animation-delay: var(--d);
    transform-origin: left;
  }
  @keyframes lineMove {
    0%, 100% { transform: scaleX(0.3); opacity: 0.4; }
    50%       { transform: scaleX(1);   opacity: 1; }
  }
  .photo-badge {
    position: absolute; bottom: 24px; right: 24px;
    background: var(--blue); color: var(--white);
    font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
    padding: 6px 14px; border-radius: var(--radius-sm);
  }

  /* ── STATS ───────────────────────────── */
  .stats-section {
    display: grid; grid-template-columns: repeat(4, 1fr);
    background: var(--black); border-top: 1px solid #1a1a2e;
  }
  .stat-item {
    padding: 48px 40px; text-align: center;
    border-right: 1px solid #1c1c28;
  }
  .stat-item:last-child { border-right: none; }
  .stat-num {
    font-size: 44px; font-weight: 700; letter-spacing: -0.04em; color: var(--white);
  }
  .stat-num em { font-style: normal; color: var(--blue-light); }
  .stat-label { font-size: 13px; color: var(--gray-3); margin-top: 6px; font-weight: 500; }

  /* ── TIMELINE (always expanded) ──────── */
  .timeline-section {
    padding: var(--section-gap) 80px;
    background: var(--gray-1);
  }
  .timeline-track {
    position: relative;
    display: flex; flex-direction: column;
  }
  .timeline-line {
    position: absolute; left: 6px; top: 16px; bottom: 16px;
    width: 2px; background: var(--gray-2); border-radius: 2px;
  }
  /* blue fill that grows as you scroll */
  .timeline-line-fill {
    position: absolute; left: 6px; top: 16px;
    width: 2px; background: var(--blue); border-radius: 2px;
    height: 0; transition: height 0.6s ease;
  }
  .timeline-node {
    position: relative; padding-left: 40px; padding-bottom: 40px;
  }
  .timeline-node:last-child { padding-bottom: 0; }
  .node-dot {
    position: absolute; left: 0; top: 4px;
    width: 14px; height: 14px; border-radius: 50%;
    background: var(--blue); border: 2px solid var(--blue);
    box-shadow: 0 0 0 4px var(--blue-faint);
  }
  .node-header {
    display: flex; align-items: center; gap: 12px; margin-bottom: 12px;
  }
  .node-period {
    font-size: 13px; font-weight: 700; color: var(--blue);
    letter-spacing: 0.02em; white-space: nowrap;
  }
  .node-tag {
    display: inline-block;
    background: var(--blue-faint); color: var(--blue);
    font-size: 10px; font-weight: 700; letter-spacing: 0.1em;
    padding: 3px 10px; border-radius: 4px;
  }
  .node-card {
    background: var(--white);
    border: 1.5px solid var(--gray-2);
    border-radius: var(--radius-md);
    padding: 22px 26px;
  }
  .node-title {
    font-size: 17px; font-weight: 700; color: var(--black);
    letter-spacing: -0.02em; margin-bottom: 8px;
  }
  .node-desc {
    font-size: 14px; color: var(--gray-4); line-height: 1.75;
  }

  /* ── TECH CARDS ──────────────────────── */
  .tech-section { padding: var(--section-gap) 80px; }
  .tech-header { margin-bottom: 56px; }
  .tech-cards {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
  }
  .tech-card {
    border: 1.5px solid var(--gray-2); border-radius: var(--radius-lg);
    padding: 36px 32px; position: relative; overflow: hidden;
    transition: border-color var(--transition), transform var(--transition);
  }
  .tech-card.is-hovered {
    border-color: var(--blue-light); transform: translateY(-4px);
  }
  .card-bar {
    position: absolute; bottom: 0; left: 0;
    height: 3px; width: 0; background: var(--blue);
    border-radius: 0; transition: width 0.4s ease;
  }
  .tech-card.is-hovered .card-bar { width: 100%; }
  .card-top { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
  .card-icon { font-size: 26px; color: var(--blue); line-height: 1; }
  .card-label {
    font-size: 10px; font-weight: 700; letter-spacing: 0.16em;
    color: var(--gray-3); text-transform: uppercase;
  }
  .card-title {
    font-size: 20px; font-weight: 700; letter-spacing: -0.025em;
    color: var(--black); margin-bottom: 6px; line-height: 1.2;
  }
  .card-sub {
    font-size: 13px; font-weight: 600; color: var(--blue); margin-bottom: 16px;
  }
  .card-body { font-size: 14px; color: var(--gray-4); line-height: 1.75; }

  /* ── FOOTER ──────────────────────────── */
  .footer {
    background: var(--black); border-top: 1px solid #1c1c28;
    padding: 40px 80px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .footer-logo { font-size: 16px; font-weight: 700; color: var(--white); letter-spacing: -0.02em; }
  .footer-logo span { color: var(--blue-light); }
  .footer-copy { font-size: 13px; color: var(--gray-4); }

  /* ── Responsive ──────────────────────── */
  @media (max-width: 900px) {
    .hero-section { grid-template-columns: 1fr; }
    .hero-inner { padding: 60px 24px; }
    .hero-photo-placeholder { display: none; }
    .stats-section { grid-template-columns: repeat(2, 1fr); }
    .timeline-section { padding: 60px 24px; }
    .tech-section { padding: 60px 24px; }
    .tech-cards { grid-template-columns: 1fr; }
    .footer { padding: 32px 24px; flex-direction: column; gap: 12px; text-align: center; }
  }
`;

/* ─── Data ───────────────────────────────────────────────── */
const timelineData = [
  {
    period: "2014 – 2018",
    title: "기술 벤치마킹",
    tag: "R&D",
    desc: "정부지원사업 선진 장비사 제어기 벤치마킹 — 고속 다중 다축 제어 기술 개발",
  },
  {
    period: "2018 – 2022",
    title: "자체 LMS 제어기 개발",
    tag: "개발",
    desc: "LMS 제어기 자체 개발 착수. 3축 LMS 제어기 상용 버전 개발 (FPGA & DSP)",
  },
  {
    period: "2022",
    title: "법인 설립",
    tag: "설립",
    desc: "프리모 로보틱스 법인 설립",
  },
  {
    period: "2023",
    title: "벤처기업 인증 & 투자 유치",
    tag: "성장",
    desc: "벤처기업 인증 및 중앙연구소 설립. 미래에셋 컴퍼니제어 투자 유치",
  },
  {
    period: "2024",
    title: "제품 상용화",
    tag: "출시",
    desc: "시제품 첫 수주 및 납품 성공. Smart Driver LMD 1500 상용 제품 출시. 15축 확장형 로봇 데모기 개발 완료",
  },
];

const techCards = [
  {
    icon: "⬡",
    label: "NETWORK",
    title: "네트워크 병렬 컴퓨팅",
    sub: "분산 제어 기술",
    body: "고속 네트워크 통신 기술과 다중 채널 통신에 기반하여 데이터 전송과 제어 명령을 효율적으로 처리하며, 시스템의 높은 신뢰성과 운용 효율성을 확보했습니다.",
  },
  {
    icon: "◎",
    label: "INTELLIGENCE",
    title: "온보드 인텔리전스",
    sub: "내장형 지능 소프트웨어",
    body: "온보드 인텔리전스와 고속 네트워크 인터페이스를 갖춘 모듈식 설계를 통해 수많은 Mover를 정밀하고 효율적으로 제어합니다.",
  },
  {
    icon: "⊕",
    label: "MOVER CONTROL",
    title: "Mover 중심 제어",
    sub: "모터가 아닌 Mover",
    body: "실시간으로 공유되는 정보와 분산제어를 통해, 중앙 집중식 모션 시스템의 복잡함을 없애고, 모든 Mover를 독립적으로 제어합니다.",
  },
];

/* ─── Hero ───────────────────────────────────────────────── */
function HeroSection() {
  const [loaded, setLoaded] = createSignal(false);
  onMount(() => setTimeout(() => setLoaded(true), 80));

  return (
    <section class={`hero-section ${loaded() ? "is-loaded" : ""}`}>
      <div class="hero-bg">
        <div class="hero-grid" aria-hidden="true">
          <For each={Array.from({ length: 80 })}>
            {(_, i) => <div class="grid-cell" style={`--i:${i()}`} />}
          </For>
        </div>
      </div>

      <div class="hero-inner">
        <div class="hero-eyebrow">PRIMO ROBOTICS</div>
        <h1 class="hero-heading">
          완벽한 제어와
          <br />
          <em>압도적인 움직임</em>
        </h1>
        <p class="hero-body">
          모션 시스템의 복잡함을 없애고,
          <br />
          고객이 원하는 모든 움직임을 쉽고 빠르게
          <br />
          구현할 수 있는 솔루션을 제공합니다
        </p>
        <div class="hero-cta-row">
          <button class="btn-primary">제품 살펴보기</button>
          <button class="btn-ghost">기술 소개 →</button>
        </div>
      </div>

      <div class="hero-photo-placeholder">
        <div class="photo-frame">
          <div class="photo-label">MOTION SYSTEM</div>
          <div class="photo-lines" aria-hidden="true">
            <For each={[0, 0.12, 0.24, 0.36, 0.48]}>
              {(d) => <div class="motion-line" style={`--d:${d}s`} />}
            </For>
          </div>
          <div class="photo-badge">LMD 1500</div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats ──────────────────────────────────────────────── */
function StatsSection() {
  const stats = [
    { num: "10+", unit: "년", label: "연구개발 경력" },
    { num: "15", unit: "축", label: "확장형 로봇 제어" },
    { num: "FPGA", unit: "&DSP", label: "자체 제어기 구현" },
    { num: "2024", unit: "", label: "상용 제품 출시" },
  ];

  return (
    <div class="stats-section">
      <For each={stats}>
        {(s) => (
          <div class="stat-item">
            <div class="stat-num">
              {s.num}
              <em>{s.unit}</em>
            </div>
            <div class="stat-label">{s.label}</div>
          </div>
        )}
      </For>
    </div>
  );
}

/* ─── Timeline (always expanded) ────────────────────────── */
function TimelineSection() {
  return (
    <section class="timeline-section">
      <div class="section-label">HISTORY</div>
      <h2 class="section-title">
        10년 이상의 연구개발과
        <br />
        지속적인 기술 투자
      </h2>
      <p class="section-sub">
        독자적인 병렬 컴퓨팅 기반 모션 제어 기술을 구축하였습니다
      </p>

      <div class="timeline-track">
        <div class="timeline-line" />
        <For each={timelineData}>
          {(item) => (
            <div class="timeline-node">
              <div class="node-dot" />
              <div class="node-header">
                <span class="node-period">{item.period}</span>
                <span class="node-tag">{item.tag}</span>
              </div>
              <div class="node-card">
                <h3 class="node-title">{item.title}</h3>
                <p class="node-desc">{item.desc}</p>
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
  const [hovered, setHovered] = createSignal<number | null>(null);

  return (
    <section class="tech-section">
      <div class="tech-header">
        <div class="section-label">TECHNOLOGY</div>
        <h2 class="section-title">
          하드웨어와 소프트웨어가
          <br />
          완벽하게 통합된 기술
        </h2>
      </div>
      <div class="tech-cards">
        <For each={techCards}>
          {(card, i) => (
            <div
              class={`tech-card ${hovered() === i() ? "is-hovered" : ""}`}
              onMouseEnter={() => setHovered(i())}
              onMouseLeave={() => setHovered(null)}
            >
              <div class="card-top">
                <span class="card-icon" aria-hidden="true">
                  {card.icon}
                </span>
                <span class="card-label">{card.label}</span>
              </div>
              <h3 class="card-title">{card.title}</h3>
              <p class="card-sub">{card.sub}</p>
              <p class="card-body">{card.body}</p>
              <div class="card-bar" />
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */
function Footer() {
  return (
    <footer class="footer">
      <div class="footer-logo">
        PRIMO <span>ROBOTICS</span>
      </div>
      <div class="footer-copy">
        © 2024 프리모 로보틱스. All rights reserved.
      </div>
    </footer>
  );
}

export function CoreTechnologyPage() {
  return (
    <>
      <style>{globalCSS}</style>
      <TimelineSection />
      <TechSection />
    </>
  );
}
