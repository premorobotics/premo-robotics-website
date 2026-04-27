import { AboutPeople } from "../Main/AboutPeople";
import { AboutUs } from "../Main/AboutUs";
import { CompanyHistory } from "./CompanyHistory";
import { CompanyNews } from "./CompanyNews";

export function AboutUsPage() {
  return (
    <>
      <AboutUs />
      <AboutPeople />
      <CompanyHistory />
      <CompanyNews />
    </>
  );
}

export default AboutUsPage;
