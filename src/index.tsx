import { render } from "solid-js/web";
import "solid-devtools";
import "./index.css";
import App from "./App";
import { lazy } from "solid-js";
import { Route, Router } from "@solidjs/router";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?",
  );
}

const MainPage = lazy(() => import("./Pages/Main/MainPage"));
const TechnologyPage = lazy(() => import("./Pages/Technology/TechnologyPage"));
const NoticeBoardPage = lazy(
  () => import("./Pages/NoticeBoard/NoticeBoardPage"),
);

render(
  () => (
    <Router root={App}>
      <Route path="/" component={MainPage} />
      <Route path="/main" component={MainPage} />
      <Route path="/technology" component={TechnologyPage} />
      <Route path="/noticeBoard" component={NoticeBoardPage} />
    </Router>
  ),
  document.getElementById("root") as HTMLElement,
);
