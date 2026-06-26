import { render } from "solid-js/web";
import { Route, HashRouter } from "@solidjs/router";
import "solid-devtools";
import "./index.css";
import App from "./App";
import MainPage from "./Pages/Main/MainPage";
import AboutUsPage from "./Pages/AboutUs/AboutUsPage";
import TechnologyPage from "./Pages/Technology/TechnologyPage";
import ContactPage from "./Pages/ContactPage";
import NoticeBoardPage from "./Pages/NoticeBoard/NoticeBoardPage";
import ProductPage from "./Pages/Product/ProductPage";
import DataRoomPage from "./Pages/DataRoom/DataRoomPage";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?",
  );
}

render(
  () => (
    <HashRouter root={App}>
      <Route path="/" component={MainPage} />
      <Route path="/aboutUs" component={AboutUsPage} />
      <Route path="/technology" component={TechnologyPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/noticeBoard" component={NoticeBoardPage} />
      <Route path="/product" component={ProductPage} />
      <Route path="/dataRoom" component={DataRoomPage} />
    </HashRouter>
  ),
  root!,
);
