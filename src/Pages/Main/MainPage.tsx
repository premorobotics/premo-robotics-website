import { MainVideo } from './MainVideo';
import { CompanyNews } from '../AboutUs/CompanyNews';
import ProductsPage from './products/ProductsPage';

export function MainPage() {
  return (
    <div>
      <MainVideo />
      <ProductsPage />
      <CompanyNews />
    </div>
  );
}

export default MainPage;
