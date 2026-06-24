import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import {
  page,
  setAnnouncement,
  setDataRoomContent,
  setPage,
} from "./GlobalState";
import { Match, on, Switch, createEffect, onMount } from "solid-js";
import MainPage from "./Pages/Main/MainPage";
import AboutUsPage from "./Pages/AboutUs/AboutUsPage";
import { CoreTechnologyPage } from "./Pages/Main/CoreTechnology/CoreTechnologySection";
import ContactPage from "./Pages/ContactPage";
import NoticeBoardPage from "./Pages/NoticeBoard/NoticeBoardPage";
import ProductPage from "./Pages/Product/ProductPage";
import TechnologyPage from "./Pages/Technology/TechnologyPage";
import { fetchNotices } from "./Pages/hooks/useNotice";
import DataRoomPage from "./Pages/DataRoom/DataRoomPage";
import { Pages } from "./Pages/Pages";
import { fetchDataRoom } from "./Pages/hooks/useDataRoom";

export function App() {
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
      <Switch>
        <Match when={page() === "main"}>
          <MainPage />
        </Match>
        <Match when={page() === "aboutUs"}>
          <AboutUsPage />
        </Match>
        <Match when={page() === "technology"}>
          <TechnologyPage />
        </Match>
        <Match when={page() === "contact"}>
          <ContactPage />
        </Match>
        <Match when={page() === "noticeBoard"}>
          <NoticeBoardPage />
        </Match>
        <Match when={page() === "product"}>
          <ProductPage />
        </Match>
        <Match when={page() === "dataRoom"}>
          <DataRoomPage />
        </Match>
      </Switch>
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
