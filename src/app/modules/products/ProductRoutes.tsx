import {Route, Routes} from 'react-router-dom';
import ProductBrand from '@/app/modules/products/pages/ProductBrand.tsx';
import ProductType from '@/app/modules/products/pages/ProductType.tsx';
import Product from '@/app/modules/products/pages';

const ProductRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<Product/>}></Route>
        <Route path="/brand" element={<ProductBrand/>}></Route>
        <Route path="/type" element={<ProductType/>}></Route>
      </Route>
    </Routes>
  );
};
export default ProductRoutes;