import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import { RouteSectionProps } from "@solidjs/router";
import { useNavigate } from "@solidjs/router";
import { page, setPage } from "./GlobalState";
import { createEffect, on } from "solid-js";

export function App(props: RouteSectionProps) {
  const navigate = useNavigate();
  navigate("/main", { replace: true });

  createEffect(
    on(
      () => page(),
      () => {
        navigate(`/${page()}`, { replace: true });
      },
    ),
  );

  return (
    <div
      style={{
        width: "100vw",
        height: `100vh`,
        position: "fixed",
        "overflow-y": "auto",
      }}
    >
      <NavBar page={page()} onNavigate={(page) => setPage(page)} />
      {props.children}
    </div>
  );
}

export default App;
