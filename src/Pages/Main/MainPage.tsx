import { Hero } from "./Hero";
import { CoreTechnology } from "./CoreTechnology";
import { Solutions } from "../Solution/Solutions";
import { Products } from "../Product/Products";
import { Applications } from "./Applications";
import { AboutUs } from "./AboutUs";
import { NoticeBoard } from "../NoticeBoard/NoticeBoard";
import { Contact } from "./Contact";
import { MainVideo } from "./MainVideo";

export function MainPage() {
  return (
    <div>
      <MainVideo />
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

export default MainPage;
