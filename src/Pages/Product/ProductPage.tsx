import { VideoGallary } from '../Solution/VideoGallary';
import Applications from './Applications';
import ProductsPage from './ProductSection/ProductsPage';

export function ProductPage() {
  return (
    <>
      <Applications />
      <ProductsPage />

      <VideoGallary />
    </>
  );
}

export default ProductPage;
