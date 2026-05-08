import { AboutPeople } from "../Main/AboutPeople";
import { AboutUs } from "../Main/AboutUs";
import { CompanyHistory } from "./CompanyHistory";
import { CompanyNews } from "./CompanyNews";
import { Location } from "./Location";

export function AboutUsPage() {
  return (
    <>
      <AboutUs />
      <AboutPeople />
      <CompanyHistory />
      <CompanyNews />
      <Location />
    </>
  );
}

export default AboutUsPage;
