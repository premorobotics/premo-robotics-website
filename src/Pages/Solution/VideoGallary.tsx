import { For, onMount } from "solid-js";
import "./VideoGallary.css";

export function VideoGallary() {
  function playVideo(idx: number, videoId: string): void {
    const overlay = document.getElementById(
      `overlay${idx}`,
    ) as HTMLElement | null;
    const iframe = document.getElementById(
      `iframe${idx}`,
    ) as HTMLIFrameElement | null;

    if (iframe && overlay) {
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
      iframe.style.display = "block";
      overlay.classList.add("hidden");
    }
  }

  const VIDEO_ID_1 = "hCDcgLwPNxM";
  const VIDEO_ID_2 = "9gF9RIiH_mY";
  const VIDEO_ID_3 = "CshP1-oaqYI";
  const VIDEO_ID_4 = "2oH-0V1KbOE";
  const VIDEO_ID_5 = "1-1aK4NDvlc";
  const VIDEO_ID_6 = "kqyvhHG2_pw";

  onMount(() => {
    playVideo(0, VIDEO_ID_1);
    playVideo(1, VIDEO_ID_2);
    playVideo(2, VIDEO_ID_3);
    playVideo(3, VIDEO_ID_4);
    playVideo(4, VIDEO_ID_5);
    playVideo(5, VIDEO_ID_6);
  });

  const videoMeta: {
    tag: string;
    title: string;
    description: string;
    videoId: string;
  }[] = [
    {
      tag: "현장 적용",
      title: "국책 과제 LMS 멀티축 제어 수행 완",
      description:
        "미쯔비시 PLC 1세트 CC-LINK V2 제어 구성 \n 단일 PLC 모션108축 제어 / 이송 무버 104개 가동 영상 (LMS 기준 기존 92축 최다 제어 기록 / 경신 108축) \n 속도 1.2M/s / 3M/s 가능",
      videoId: VIDEO_ID_1,
    },
    {
      tag: "현장 적용",
      title: " 피엠에프 물류 시스템 (로보월드 2024, 전시회) 동영상",
      description:
        "전체 물류 시스템은 PLC 하나로 구성, 모션 및 물류 전체를 구동할 수 있도록 하였습니다. 물류의 반입과 반출구를 자유롭게 구성할 수 있으며, 모든 모션은 케이블 없는 마그넷 캐리어를 이용하였습니다템",
      videoId: VIDEO_ID_2,
    },
    {
      tag: "제품 소개",
      title: "Battery Line RockWell 연동 제어 영상",
      description:
        " 좌측 PMF LMS / 우측 RockWell LMS 연동 제어\n 자사 제어기로 RockWell LMS 모듈 제어 영상",
      videoId: VIDEO_ID_3,
    },
    {
      tag: "제품 소개",
      title: " 무빙 마그넷 캐리어 그룹 이동 기능 및 초소형 이송 시스템",
      description:
        "국내 유일한 동기식 그룹 이동을 지원 \n 5키로 이하의 제품 에 적합한 소형 이송 시스템 동영상, 이송 무버는 54mm 폭으로 구성됨\n개별 캐리어가 그룹으로 묶여서, 일정 간격으로 자유롭게 이동하는 기능을 선택하여 사용",
      videoId: VIDEO_ID_4,
    },
    {
      tag: "제품소개",
      title: "PMXT-XTS 제어기 데모 동영상",
      description: "하이비젼시스템 데모장비 테스트 동영상",
      videoId: VIDEO_ID_5,
    },
    {
      tag: "제품소개",
      title: " Video ScaleLess Linear Dual Synchronous Driving",
      description: "",
      videoId: VIDEO_ID_6,
    },
  ];

  return (
    <section>
      <div class="section-label">Video Gallery</div>
      <h2 class="section-title">제품 소개 영상</h2>
      <p class="section-sub">
        PMMS Robot 시스템의 주요 기능과 현장 적용 사례를 영상으로 확인하세요.
      </p>
      <div class="divider"></div>

      <div class="video-grid">
        <For each={videoMeta}>
          {(meta, index) => {
            const splitDecription = meta.description.split("\n");
            return (
              <div class="video-card" id={`card${index() + 1}`}>
                <div class="thumb-wrap">
                  <div class="thumb-overlay" id={`overlay${index()}`}>
                    <div class="thumb-placeholder">
                      <div class="thumb-bars">
                        <div class="thumb-bar" style="height:18px"></div>
                        <div class="thumb-bar" style="height:30px"></div>
                        <div class="thumb-bar" style="height:22px"></div>
                        <div class="thumb-bar" style="height:38px"></div>
                        <div class="thumb-bar" style="height:26px"></div>
                        <div class="thumb-bar" style="height:14px"></div>
                      </div>
                    </div>
                    <div
                      class="play-btn"
                      onClick={() => playVideo(index(), meta.videoId)}
                    >
                      <svg viewBox="0 0 24 24" fill="white">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                    </div>
                  </div>
                  <iframe
                    id={`iframe${index()}`}
                    allowfullscreen
                    allow="autoplay"
                  ></iframe>
                </div>
                <div class="video-info">
                  <span class="video-tag">{meta.tag}</span>
                  <div class="video-title">{meta.title}</div>
                  <div class="video-meta">
                    <For each={splitDecription}>
                      {(desc) => {
                        return (
                          <>
                            {desc}
                            <br />
                          </>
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
    </section>
  );
}
