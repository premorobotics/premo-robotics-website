import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import { page, setPage } from "./GlobalState";
import { Match, Switch } from "solid-js";
import MainPage from "./Pages/Main/MainPage";
import AboutUsPage from "./Pages/AboutUs/AboutUsPage";
import { CoreTechnologyPage } from "./Pages/Main/CoreTechnology/CoreTechnologySection";
import ContactPage from "./Pages/ContactPage";
import NoticeBoardPage from "./Pages/NoticeBoard/NoticeBoardPage";
import ProductPage from "./Pages/Product/ProductPage";

export function App() {
  return (
    <div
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
          console.log(page);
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
          <CoreTechnologyPage />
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
