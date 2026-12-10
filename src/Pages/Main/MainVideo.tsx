import { A } from '@solidjs/router';
import { setPage } from '../../GlobalState';
import './MainVideo.css';

const STATS = [
  { value: '10', unit: '년+', label: 'R&D 연구개발' },
  { value: '3', unit: '-step', label: 'P·C·U 즉시 가동' },
  { value: '70', unit: '%', label: '전력 사용량 절감' },
  { value: '10', unit: 'MD', label: '이내 셋업 완료' },
];

export function MainVideo() {
  const MAIN_VIDEO_ID = 'EWEQVcPasSA';

  return (
    <section id="hero" class="hero">
      <div class="video-bg">
        <iframe
          id="yt-bg"
          title="Premo Robotics 소개 영상"
          src={`https://www.youtube.com/embed/${MAIN_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${MAIN_VIDEO_ID}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1`}
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>
      </div>

      <div class="overlay"></div>

      <div class="hero-content">
        <span class="hero-eyebrow">
          <span class="hero-eyebrow-dot" />
          Intelligent Transport System
        </span>
        <h1 class="hero-title">Just Motion</h1>
        <p class="hero-sub">
          제어 프로그램 없이 누구나 즉시 사용하는
          <br />
          국내 최초 지능형 이송 로봇 시스템
        </p>
        <div class="hero-ctas">
          <A
            href="/product"
            class="btn btn--primary"
            onClick={() => setPage('product')}
          >
            제품 살펴보기
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </A>
          <A
            href="/contact"
            class="btn btn--glass"
            onClick={() => setPage('contact')}
          >
            도입 문의
          </A>
        </div>
      </div>

      <div class="hero-stats">
        {STATS.map((s) => (
          <div class="hero-stat">
            <div class="stat-value">
              {s.value}
              <span>{s.unit}</span>
            </div>
            <div class="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
