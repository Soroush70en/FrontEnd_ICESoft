import {Route, Routes} from 'react-router-dom';
import ProductBrand from '@/app/modules/product/pages/product-brand';
import ProductType from '@/app/modules/product/pages/product-type';
import Product from '@/app/modules/product/pages';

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