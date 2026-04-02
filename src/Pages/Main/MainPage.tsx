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
      <Solutions />
      <CoreTechnology />
      <Products />
      <Applications />
      <AboutUs />
      <NoticeBoard />
      <Contact />
    </div>
  );
}

export default MainPage;
