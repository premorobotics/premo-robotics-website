import { For } from 'solid-js';
import './TechnologyHistory.css';

export function TechnologyHistory() {
  const historyMeta: {
    year: string;
    history: { label: string; title: string; description: string }[];
  }[] = [
    {
      year: '2024',
      history: [
        {
          label: '3분기',
          title: 'PMXT 소형 순환형 로봇시스템 개발',
          description:
            '타사 XTS 와 유사한, 50mm 마그넷 캐리어가 별도 간격 없이, 다수의 병렬 배치 및 이송이 가능한 시스템 개발 및  데모 구현',
        },
        {
          label: '2분기',
          title: 'PMMS (순환형 로봇 시스템 개발',
          description:
            '타사 LMS 와 유사한, 무빙 마그넷 캐리어 기반의 모듈형 이송 시스템 모듈 출시',
        },
        {
          label: '1분기',
          title: '모션제어저작권 등록',
          description: '모션제어 저작권 등록및 특허 출원',
        },
        {
          label: '1분기',
          title: 'PMMS 48(순환형 로봇 시스템)',
          description:
            '타사 마그넷 캐리어를 구동할 수 있는 48mm magnet pitch carrier 호환 시스템 개발 및 구현',
        },
      ],
    },
    {
      year: '2023',
      history: [
        {
          label: '3분기',
          title: '9축 순환형 로봇 시스템 개발',
          description:
            '타 제어기와의 연계, PLC 의 유틸리티 프로그램만으로 구동하는 No Coding 운영 데모 구현',
        },
        {
          label: '2분기',
          title: '15축 양산용 로봇 시스템 개발',
          description: '수원 고색동 로봇 사업 본부 내 데모',
        },
        {
          label: '1분기',
          title: '통합형 선형 로봇 모듈 개발',
          description: '15축 Demo 시스템 구축',
        },
      ],
    },
  ];

  return (
    <section class="section">
      <div class="container">
        <div class="section-label">Technology History</div>
        <h2 class="section-title">기술 연혁</h2>

        <div class="timeline">
          <div class="timeline-spine"></div>

          <For each={historyMeta}>
            {(meta) => {
              return (
                <div class="timeline-item">
                  <div class="year-col">
                    <span class="year-badge">{meta.year}</span>
                  </div>
                  <div class="content-col">
                    <div class="multi-event">
                      <For each={meta.history}>
                        {(history) => {
                          return (
                            <div
                              class="event-card"
                              style={{ 'margin-bottom': '1rem' }}
                            >
                              <span class="event-tag">{history.label}</span>
                              <div class="event-title">{history.title}</div>
                              <div class="event-desc">
                                {history.description}
                              </div>
                            </div>
                          );
                        }}
                      </For>
                    </div>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </section>
  );
}
