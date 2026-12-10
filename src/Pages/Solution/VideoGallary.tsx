import { For, onMount } from 'solid-js';
import './VideoGallary.css';
import { t } from '../../i18n';
import type { Dictionary } from '../../locales/ko';

type VideoKey = keyof Dictionary['videos']['items'];

export function VideoGallary() {
  function playVideo(idx: number, videoId: string): void {
    const overlay = document.getElementById(
      `overlay${idx}`
    ) as HTMLElement | null;
    const iframe = document.getElementById(
      `iframe${idx}`
    ) as HTMLIFrameElement | null;

    if (iframe && overlay) {
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
      iframe.style.display = 'block';
      overlay.classList.add('hidden');
    }
  }

  const VIDEO_ID_1 = 'hCDcgLwPNxM';
  const VIDEO_ID_2 = '9gF9RIiH_mY';
  const VIDEO_ID_3 = 'CshP1-oaqYI';
  const VIDEO_ID_4 = '2oH-0V1KbOE';
  const VIDEO_ID_5 = '1-1aK4NDvlc';
  const VIDEO_ID_6 = 'kqyvhHG2_pw';

  onMount(() => {
    playVideo(0, VIDEO_ID_1);
    playVideo(1, VIDEO_ID_2);
    playVideo(2, VIDEO_ID_3);
    playVideo(3, VIDEO_ID_4);
    playVideo(4, VIDEO_ID_5);
    playVideo(5, VIDEO_ID_6);
  });

  const videos: { key: VideoKey; videoId: string }[] = [
    { key: 'lms108', videoId: VIDEO_ID_1 },
    { key: 'robotworld2024', videoId: VIDEO_ID_2 },
    { key: 'rockwell', videoId: VIDEO_ID_3 },
    { key: 'groupMove', videoId: VIDEO_ID_4 },
    { key: 'xts', videoId: VIDEO_ID_5 },
    { key: 'scaleless', videoId: VIDEO_ID_6 },
  ];
  const text = (key: VideoKey) => t('videos.items')[key];

  return (
    <section class="video-section">
      <span class="eyebrow">{t('videos.eyebrow')}</span>
      <h2 class="section-title">{t('videos.title')}</h2>
      <p class="section-sub">{t('videos.sub')}</p>
      <div class="video-grid">
        <For each={videos}>
          {(meta, index) => {
            const lines = () => text(meta.key).description.split('\n');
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
                      role="button"
                      aria-label={t('videos.play', {
                        title: text(meta.key).title,
                      })}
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
                  <span class="video-tag">{text(meta.key).tag}</span>
                  <div class="video-title">{text(meta.key).title}</div>
                  <div class="video-meta">
                    <For each={lines()}>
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
