import { Hero } from "./Hero";
import { CoreTechnology } from "./CoreTechnology";
import { Solutions } from "../Solution/Solutions";
import { Products } from "../Product/Products";
import { Applications } from "./Applications";
import { AboutUs } from "./AboutUs";
import { NoticeBoard } from "../NoticeBoard/NoticeBoard";
import { Contact } from "./Contact";
import { MainVideo } from "./MainVideo";
import { VideoGallary } from "../Solution/VideoGallary";
import { AboutPeople } from "./AboutPeople";

export function MainPage() {
  return (
    <div>
      <MainVideo />
      <VideoGallary />
      <Products />
      <Applications />
      <AboutUs />
      <AboutPeople />
      <NoticeBoard />
      <Contact />
    </div>
  );
}

export default MainPage;
