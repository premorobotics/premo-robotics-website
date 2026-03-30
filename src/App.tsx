import "./App.css";
import "@fontsource/pretendard";

import { NavBar } from "./Pages/NavBar";
import { RouteSectionProps } from "@solidjs/router";
import { useNavigate } from "@solidjs/router";

export function App(props: RouteSectionProps) {
  const navigate = useNavigate();
  navigate("/main", { replace: true });

  return (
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
  );
}

export default App;
