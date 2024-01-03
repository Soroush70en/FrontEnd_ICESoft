import {Route, Routes} from 'react-router-dom';
import ProductBrand from '@/app/modules/product/pages/product-brand';
import ProductType from '@/app/modules/product/pages/product-type';

const ProductRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/brand" element={<ProductBrand/>}></Route>
        <Route path="/type" element={<ProductType/>}></Route>
      </Route>
    </Routes>
  );
};
export default ProductRoutes;