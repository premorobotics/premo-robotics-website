import Products from "../Solution/Products";
import Specs from "../Solution/Specs";
import { VideoGallary } from "../Solution/VideoGallary";
import Applications from "./Applications";
import { ProductCompetitor } from "./ProductCompetitor";
import { ProductExplanation } from "./ProductExplanation";
import { ProductTemplate } from "./ProductTemplate";

export function ProductPage() {
  return (
    <>
      <Products />
      <Specs />
      <Applications />
      <VideoGallary />
    </>
  );
}

export default ProductPage;
