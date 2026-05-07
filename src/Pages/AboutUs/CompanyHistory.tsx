import { For } from "solid-js";
import "./CompanyHistory.css";
type Event = {
  month: string;
  tag: string;
  title: string;
  desc: string;
  highlight?: boolean;
};

type TimelineGroup = {
  year: string;
  events: Event[];
};
export function CompanyHistory() {
  const timelineData: TimelineGroup[] = [
    {
      year: "2025",
      events: [
        {
          month: "Nov",
          tag: "납품",
          title: "연구기관 평가설비",
          desc: "연구기관 평가설비 수주",
          highlight: false,
        },
        {
          month: "Jul",
          tag: "납품",
          title: "식품분야설비",
          desc: "식품분야설비 시제품 수주",
          highlight: false,
        },
        {
          month: "Jun",
          tag: "납품",
          title: "창업성장기술 개발 사업 과제",
          desc: "창업성장기술 개발 사업 과제 종료",
          highlight: false,
        },
        {
          month: "Mar",
          tag: "전시",
          title: "2025 AW 스마트공장·자동화산업전 참가",
          desc: "최신 소형 이송 시스템 PMXT 전시 및 다양한 물류·자동화 시스템 소개. 총 4개 고객사 납품 이력과 25년 신규 4건 수주 달성.",
          highlight: true,
        },
      ],
    },
    {
      year: "2024",
      events: [
        {
          month: "Oct",
          tag: "전시",
          title: "2024 로보월드 전시회 참가 (킨텍스)",
          desc: "지능형 이송 시스템 기반 자동화 물류 이송 시스템 및 이송 로봇 전시. 다양한 업계 관계자 교류.",
          highlight: true,
        },
        {
          month: "Aug–Sep",
          tag: "투자",
          title: "개인투자조합 제3자 유상증자 완료 — Seed 투자 마무리",
          desc: "Seed 단계 투자 모집 종료. 지능형 이송 시스템 개발을 통해 세계 최고 수준의 자동화 물류 이송 시스템을 목표로 성장 지속.",
        },
        {
          month: "Jun",
          tag: "R&D",
          title: "중소벤처기업부 디딤돌창업과제 R&D 협약 완료",
          desc: "이송 시스템 관련 특허 출원 및 SW 지적재산권 등록 완료.",
          highlight: true,
        },
        {
          month: "May",
          tag: "납품",
          title: "이차전지 장비 선두 기업 — 선형 로봇 시스템 납품 완료",
          desc: "지능형 이송 시스템 자동화 라인에 선형 로봇 시스템 일체 납품.",
          highlight: true,
        },
        {
          month: "Feb",
          tag: "수주",
          title: "협력 파트너사로부터 선형 로봇 시스템 수주",
          desc: "이차전지 장비 선두 기업 자동화 라인 전체 수주.",
        },
      ],
    },
    {
      year: "2023",
      events: [
        {
          month: "Dec",
          tag: "사무실",
          title: "델타원 지식산업센터 사무실 추가 개설",
          desc: "신규 사무실 추가. 데모 및 로봇 개발 활성화.",
        },
        {
          month: "Nov",
          tag: "투자",
          title: "제3자 배정 유상증자 약 12억 원 완료",
          desc: "신규 인력 합류 및 시스템 개발 확대.",
          highlight: true,
        },
        {
          month: "Oct",
          tag: "인재",
          title: "실리콘밸리 SW 전문가 John 합류",
          desc: "제어기 SW 및 Firmware 개발 참여.",
        },
        {
          month: "Sep",
          tag: "경영",
          title: "CFO 김문섭 합류",
          desc: "금융 전문가 합류로 재무 구조 강화.",
        },
        {
          month: "Aug",
          tag: "인증",
          title: "벤처기업 확인 (혁신성장 유형)",
          desc: "혁신성장 유형 벤처기업 인증 획득.",
          highlight: true,
        },
        {
          month: "Q2",
          tag: "투자",
          title: "1차 Seed 투자 마무리",
          desc: "약 4억 5천만 원 자본 확보.",
        },
        {
          month: "May",
          tag: "기술",
          title: "모션제어 스마트 드라이버 데모",
          desc: "모션제어 스마트 드라이버 데모 조립 완료.",
        },
        {
          month: "Apr",
          tag: "설립",
          title: "수원 공장 개설",
          desc: "수원에 공장 설립.",
        },
      ],
    },
    {
      year: "2022",
      events: [
        {
          month: "Sep",
          tag: "설립",
          title: "로봇 사업본부 설립",
          desc: "수원 고색동 사업장 구축.",
          highlight: true,
        },
      ],
    },
  ];

  return (
    <section class="section">
      <div class="section-label">Company History</div>
      <h2 class="section-title">프리모 로보틱스 연혁</h2>
      <p class="section-sub">
        No Coding — 제어 프로그램이 필요없는 모션.
        <br />
        프리모 로보틱스는 과거에 없는 새로운 기술을 만들어갑니다.
      </p>
      <div class="divider"></div>

      <div class="timeline">
        <For each={timelineData}>
          {(group) => (
            <div class="tl-group">
              <div class="tl-year-row">
                <div class="tl-year-badge">{group.year}</div>
                <div class="tl-year-dot"></div>
              </div>

              <div class="tl-events">
                <For each={group.events}>
                  {(event) => (
                    <div
                      class={`tl-event ${event.highlight ? "highlight" : ""}`}
                    >
                      <div class="tl-event-inner">
                        <div class="tl-event-meta">
                          <span class="tl-month">{event.month}</span>
                          <span class="tl-tag">{event.tag}</span>
                        </div>

                        <div class="tl-event-title">{event.title}</div>
                        <div class="tl-event-desc">{event.desc}</div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
