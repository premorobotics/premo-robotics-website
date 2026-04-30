import { VideoGallary } from "../Solution/VideoGallary";
import { ProductCompetitor } from "./ProductCompetitor";
import { ProductExplanation } from "./ProductExplanation";
import { Products } from "./Products";
import { ProductTemplate } from "./ProductTemplate";

export function ProductPage() {
  return (
    <>
      <ProductExplanation />
      <ProductCompetitor />
      <Products />
      <ProductTemplate />
    </>
  );
}

export default ProductPage;
