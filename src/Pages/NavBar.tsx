import { For, Show, createSignal } from 'solid-js';
import { Pages } from './Pages';
import logo from '../assets/logo.png';
import { A } from '@solidjs/router';
import { IconMoon, IconSun } from '@tabler/icons-solidjs';
import { theme, toggleTheme } from '../theme';

export function NavBar(props: {
  page: Pages;
  onNavigate: (page: Pages) => void;
}) {
  const [menuOpen, setMenuOpen] = createSignal(false);

  const pageMeta: { page: Pages; label: string }[] = [
    { page: 'technology', label: '핵심 기술' },
    { page: 'product', label: '제품' },
    { page: 'aboutUs', label: '회사 소개' },
    { page: 'noticeBoard', label: '공지사항' },
    { page: 'dataRoom', label: '자료실' },
  ];

  const currentPage = () => props.page;

  const handleNavigate = (page: Pages) => {
    props?.onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <nav id="navbar">
      <A
        href={`/`}
        class="nav-logo"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          handleNavigate('main');
        }}
      >
        <img src={logo} alt="Premo Robotics" />
      </A>

      {/* 데스크탑 메뉴 */}
      <ul class="nav-links">
        <For each={pageMeta}>
          {(meta) => (
            <li
              onClick={() => {
                props?.onNavigate(meta.page);
              }}
            >
              <A
                href={`/${meta.page}`}
                class={currentPage() === meta.page ? 'active' : ''}
                style={{ cursor: 'pointer' }}
              >
                {meta.label}
              </A>
            </li>
          )}
        </For>
      </ul>

      <div class="nav-actions">
        {/* 야간 / 라이트 모드 전환 */}
        <button
          type="button"
          class="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme() === 'dark' ? '라이트 모드로 전환' : '야간 모드로 전환'
          }
          title={theme() === 'dark' ? '라이트 모드' : '야간 모드'}
        >
          <Show when={theme() === 'dark'} fallback={<IconMoon size={18} />}>
            <IconSun size={18} />
          </Show>
        </button>

        <A
          href={'/contact'}
          onClick={() => {
            props?.onNavigate('contact');
          }}
          class="nav-cta"
        >
          문의하기
        </A>

        {/* 햄버거 버튼 (모바일) */}
        <button
          class={`hamburger-btn${menuOpen() ? ' open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="메뉴 열기"
          aria-expanded={menuOpen()}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      <div class={`mobile-menu${menuOpen() ? ' open' : ''}`}>
        <ul>
          <For each={pageMeta}>
            {(meta) => (
              <li
                onClick={() => {
                  handleNavigate(meta.page);
                }}
                style={{ cursor: 'pointer' }}
              >
                <A
                  href={`/${meta.page}`}
                  class={currentPage() === meta.page ? 'active' : ''}
                >
                  {meta.label}
                </A>
              </li>
            )}
          </For>
        </ul>
        <A
          href={`/contact`}
          onClick={() => {
            handleNavigate('contact');
          }}
          class="mobile-cta"
        >
          문의하기
        </A>
      </div>
    </nav>
  );
}
