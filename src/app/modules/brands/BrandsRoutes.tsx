import {Route, Routes} from 'react-router-dom';
import Brands from '@/app/modules/brands/pages';
import Shops from '@/app/modules/brands/pages/Shops.tsx';

const BrandsRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="" element={<Brands/>}></Route>
        <Route path="/shops" element={<Shops/>}></Route>
      </Route>
    </Routes>
  );
};
export default BrandsRoutes;