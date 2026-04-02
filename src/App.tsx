import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import { RouteSectionProps } from "@solidjs/router";
import { useNavigate } from "@solidjs/router";
import { page, setPage } from "./GlobalState";
import { createEffect, on } from "solid-js";

export function App(props: RouteSectionProps) {
  let ref: HTMLDivElement | undefined;
  const navigate = useNavigate();
  navigate("/main", { replace: true });

  createEffect(
    on(
      () => page(),
      () => {
        navigate(`/${page()}`, { replace: true });
        if (ref !== undefined) {
          ref.scrollTo({ top: 0 });
        }
      },
    ),
  );

  return (
    <div
      ref={ref}
      style={{
        width: "100vw",
        height: `100vh`,
        position: "fixed",
        "overflow-y": "auto",
      }}
    >
      <NavBar page={page()} onNavigate={(page) => setPage(page)} />
      {props.children}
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
