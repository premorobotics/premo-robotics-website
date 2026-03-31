import { VideoGallary } from "../Solution/VideoGallary";
import { ProductCompetitor } from "./ProductCompetitor";
import { ProductExplanation } from "./ProductExplanation";
import { Products } from "./Products";

export function ProductPage() {
  return (
    <>
      <ProductExplanation />
      <ProductCompetitor />
      <Products />
      <VideoGallary />
    </>
  );
}

export default ProductPage;
