import { VideonGallary } from "../Solution/VideoGallary";
import { ProductCompetitor } from "./ProductCompetitor";
import { ProductExplanation } from "./ProductExplanation";
import { Products } from "./Products";

export function ProductPage() {
  return (
    <>
      <ProductExplanation />
      <ProductCompetitor />
      <Products />
      <VideonGallary />
    </>
  );
}

export default ProductPage;
