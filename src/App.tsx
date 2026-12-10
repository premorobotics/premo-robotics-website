import './App.css';
import '@fontsource/pretendard';

import { NavBar } from './Pages/NavBar';
import {
  page,
  setAnnouncement,
  setDataRoomContent,
  setPage,
} from './GlobalState';
import { on, createEffect, onMount } from 'solid-js';
import { fetchNotices } from './Pages/hooks/useNotice';
import { Pages } from './Pages/Pages';
import { fetchDataRoom } from './Pages/hooks/useDataRoom';
import { A, RouteSectionProps } from '@solidjs/router';
import { t } from './i18n';

export function App(props: RouteSectionProps) {
  let root: HTMLDivElement | undefined;

  onMount(async () => {
    const noticeDataBase = await fetchNotices();
    setAnnouncement(noticeDataBase);
    const dataRoomDataBase = await fetchDataRoom();
    setDataRoomContent(dataRoomDataBase);
  });

  createEffect(
    on(
      () => page(),
      () => {
        if (root) {
          root.scrollTo({ top: 0 });
        }
      }
    )
  );

  window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
      const page: Pages = event.state.page;
      if (page.length > 0) {
        setPage(page);
      }
    } else {
      setPage('main');
    }
  });

  return (
    <div
      ref={root}
      style={{
        width: '100vw',
        height: `100vh`,
        position: 'fixed',
        'overflow-y': 'auto',
      }}
    >
      <NavBar
        page={page()}
        onNavigate={(page) => {
          setPage(page);
        }}
      />
      <main class="app-main">{props.children}</main>

      <footer>
        <div class="footer-top">
          <div>
            <div class="footer-logo">PREMO ROBOTICS</div>
            <p class="footer-tagline">
              {t('footer.tagline1')}
              <br />
              {t('footer.tagline2')}
            </p>
          </div>
          <div>
            <div class="footer-heading">{t('footer.quickLinks')}</div>
            <ul class="footer-list">
              <li>
                <A href="/technology" onClick={() => setPage('technology')}>
                  {t('nav.technology')}
                </A>
              </li>
              <li>
                <A href="/product" onClick={() => setPage('product')}>
                  {t('nav.products')}
                </A>
              </li>
              <li>
                <A href="/aboutUs" onClick={() => setPage('aboutUs')}>
                  {t('nav.company')}
                </A>
              </li>
              <li>
                <A href="/contact" onClick={() => setPage('contact')}>
                  {t('nav.contact')}
                </A>
              </li>
            </ul>
          </div>
          <div>
            <div class="footer-heading">{t('footer.contact')}</div>
            <ul class="footer-list">
              <li>
                <a href="tel:031-8067-6652">031-8067-6652</a>
              </li>
              <li>
                <a href="mailto:premo@premorobo.com">premo@premorobo.com</a>
              </li>
              <li>{t('footer.address')}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-copy">
            {t('footer.copyright', {
              year: String(new Date().getFullYear()),
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
