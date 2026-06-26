import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import {
  page,
  setAnnouncement,
  setDataRoomContent,
  setPage,
} from "./GlobalState";
import { on, createEffect, onMount } from "solid-js";
import { fetchNotices } from "./Pages/hooks/useNotice";
import { Pages } from "./Pages/Pages";
import { fetchDataRoom } from "./Pages/hooks/useDataRoom";
import { RouteSectionProps } from "@solidjs/router";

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
      },
    ),
  );

  window.addEventListener("popstate", (event) => {
    if (event.state && event.state.page) {
      const page: Pages = event.state.page;
      if (page.length > 0) {
        setPage(page);
      }
    } else {
      setPage("main");
    }
  });

  return (
    <div
      ref={root}
      style={{
        width: "100vw",
        height: `100vh`,
        position: "fixed",
        "overflow-y": "auto",
      }}
    >
      <NavBar
        page={page()}
        onNavigate={(page) => {
          setPage(page);
        }}
      />
      <main>{props.children}</main>

      <footer>
        <div class="footer-logo">PREMO ROBOTICS</div>
        <div class="footer-copy">
          © 2025 주식회사 프리모 로보틱스. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
