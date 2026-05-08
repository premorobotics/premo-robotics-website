import { Hero } from "./Hero";
import { CoreTechnology } from "./CoreTechnology";
import { Solutions } from "../Solution/Solutions";
import { AboutUs } from "./AboutUs";
import { NoticeBoard } from "../NoticeBoard/NoticeBoard";
import { Contact } from "./Contact";
import { MainVideo } from "./MainVideo";
import { VideoGallary } from "../Solution/VideoGallary";
import { AboutPeople } from "./AboutPeople";
import Applications from "../Product/Applications";
import Products from "./Products";
import { CompanyNews } from "../AboutUs/CompanyNews";

export function MainPage() {
  return (
    <div>
      <MainVideo />
      <AboutUs />
      <Products />
      <CompanyNews />
    </div>
  );
}

export default MainPage;
