import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import { RouteSectionProps } from "@solidjs/router";
import { useNavigate } from "@solidjs/router";
import { onMount } from "solid-js";
import { setPage } from "./GlobalState";

export enum Pages {
  Main = "main",
  Technology = "Technology",
  Solution = "solution",
  Product = "product",
  Applications = "applications",
  AboutUs = "aboutUs",
  NoticeBoard = "noticeBoard",
  Contact = "Contact",
}

export function App(props: RouteSectionProps) {
  const navigate = useNavigate();
  onMount(() => {
    setPage(Pages.Main);
    navigate("/main", { replace: true });
  });

  return (
    <div>
      <div
        style={{
          width: "100vw",
          height: `100vh`,
          position: "fixed",
          "overflow-y": "auto",
        }}
      >
        <NavBar />
        {props.children}
      </div>
    </div>
  );
}

export default App;
