import { render } from "solid-js/web";
import "solid-devtools";
import "./index.css";
import App from "./App";
import { lazy } from "solid-js";
import { HashRouter, Route } from "@solidjs/router";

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
const ProductPage = lazy(() => import("./Pages/Product/ProductPage"));
const ApplicationPage = lazy(
  () => import("./Pages/Application/ApplicationPage"),
);
const AboutUsPage = lazy(() => import("./Pages/AboutUs/AboutUsPage"));
const ContactPage = lazy(() => import("./Pages/ContactPage"));
const SolutionPage = lazy(() => import("./Pages/Solution/SolutionPage"));

render(
  () => (
    <HashRouter root={App}>
      <Route path="/" component={MainPage} />
      <Route path="/main" component={MainPage} />
      <Route path="/technology" component={TechnologyPage} />
      <Route path="/solution" component={SolutionPage} />
      <Route path="/product" component={ProductPage} />
      <Route path="/applications" component={ApplicationPage} />
      <Route path="/aboutUs" component={AboutUsPage} />
      <Route path="/noticeBoard" component={NoticeBoardPage} />
      <Route path="/contact" component={ContactPage} />
    </HashRouter>
  ),
  document.getElementById("root") as HTMLElement,
);
