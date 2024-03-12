import {Navigate, Route, Routes} from 'react-router-dom';
import Brands from '@/app/modules/brands/pages';
import Shops from '@/app/modules/brands/pages/Shops.tsx';
import {ROLE} from '@/core/models';
import {useContext} from 'react';
import {UserContext} from '@/core/context/UserContext.tsx';

const BrandsRoutes = () => {
  const {user} = useContext(UserContext);
  return (
    <Routes>
      <Route>
        {(user.roles[0].roleName === ROLE.SUPER_ADMIN) &&
          <Route path="" element={<Brands/>}></Route>
        }
        {(user.roles[0].roleName === ROLE.SUPER_ADMIN || user.roles[0].roleName === ROLE.BRAND_MANAGER) &&
          <Route path="/shops" element={<Shops/>}></Route>
        }
        <Route path="*" element={<Navigate to="/error/404"/>}/>
      </Route>
    </Routes>
  );
};
export default BrandsRoutes;