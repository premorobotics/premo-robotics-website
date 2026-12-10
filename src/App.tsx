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
              제어 프로그램 없이 누구나 즉시 사용하는
              <br />
              국내 최초 지능형 이송 로봇 시스템
            </p>
          </div>
          <div>
            <div class="footer-heading">바로가기</div>
            <ul class="footer-list">
              <li>
                <A href="/technology" onClick={() => setPage('technology')}>
                  핵심 기술
                </A>
              </li>
              <li>
                <A href="/product" onClick={() => setPage('product')}>
                  제품
                </A>
              </li>
              <li>
                <A href="/aboutUs" onClick={() => setPage('aboutUs')}>
                  회사 소개
                </A>
              </li>
              <li>
                <A href="/contact" onClick={() => setPage('contact')}>
                  문의하기
                </A>
              </li>
            </ul>
          </div>
          <div>
            <div class="footer-heading">연락처</div>
            <ul class="footer-list">
              <li>
                <a href="tel:031-8067-6652">031-8067-6652</a>
              </li>
              <li>
                <a href="mailto:premo@premorobo.com">premo@premorobo.com</a>
              </li>
              <li>경기도 의왕시 경수대로 257, 대영골든밸리 1006호</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-copy">
            © {new Date().getFullYear()} 주식회사 프리모 로보틱스. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
