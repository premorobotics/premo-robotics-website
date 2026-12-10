import { For, Show, createSignal } from 'solid-js';
import { Pages } from './Pages';
import logo from '../assets/logo.png';
import { A } from '@solidjs/router';
import { IconMoon, IconSun } from '@tabler/icons-solidjs';
import { theme, toggleTheme } from '../theme';
import { locale, t, toggleLocale } from '../i18n';

export function NavBar(props: {
  page: Pages;
  onNavigate: (page: Pages) => void;
}) {
  const [menuOpen, setMenuOpen] = createSignal(false);

  const pageMeta = [
    { page: 'technology', label: 'nav.technology' },
    { page: 'product', label: 'nav.products' },
    { page: 'aboutUs', label: 'nav.company' },
    { page: 'noticeBoard', label: 'nav.notice' },
    { page: 'dataRoom', label: 'nav.resources' },
  ] as const satisfies readonly { page: Pages; label: string }[];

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
                {t(meta.label)}
              </A>
            </li>
          )}
        </For>
      </ul>

      <div class="nav-actions">
        {/* 한국어 / 영어 전환 */}
        <button
          type="button"
          class="lang-toggle"
          onClick={toggleLocale}
          aria-label={t('nav.switchLang')}
          title={t('nav.switchLangTitle')}
        >
          <span classList={{ active: locale() === 'ko' }}>KO</span>
          <span classList={{ active: locale() === 'en' }}>EN</span>
        </button>

        {/* 야간 / 라이트 모드 전환 */}
        <button
          type="button"
          class="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme() === 'dark' ? t('nav.toLight') : t('nav.toDark')}
          title={theme() === 'dark' ? t('nav.light') : t('nav.dark')}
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
          {t('nav.contact')}
        </A>

        {/* 햄버거 버튼 (모바일) */}
        <button
          class={`hamburger-btn${menuOpen() ? ' open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={t('nav.openMenu')}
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
                  {t(meta.label)}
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
          {t('nav.contact')}
        </A>
      </div>
    </nav>
  );
}
