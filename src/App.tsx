import "./App.css";
import "@fontsource/pretendard";
import { AboutUs } from "./Pages/Main/AboutUs";
import { Applications } from "./Pages/Main/Applications";
import { CoreTechnology } from "./Pages/Main/CoreTechnology";
import { Hero } from "./Pages/Main/Hero";
import { NavBar } from "./Pages/NavBar";
import { Products } from "./Pages/Product/Products";
import { Solutions } from "./Pages/Solution/Solutions";
import { NoticeBoard } from "./Pages/NoticeBoard/NoticeBoard";
import { Contact } from "./Pages/Main/Contact";

export function App() {
  return (
    <div>
      <NavBar />
      <Hero />
      <CoreTechnology />
      <Solutions />
      <Products />
      <Applications />
      <AboutUs />
      <NoticeBoard />
      <Contact />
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
