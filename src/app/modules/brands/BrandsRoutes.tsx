import {Route, Routes} from 'react-router-dom'
import Brands from '@/app/modules/brands/pages';
import CreateBrand from '@/app/modules/brands/pages/create';

const BrandsRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path='' element={<Brands/>}></Route>
        <Route path='/create' element={<CreateBrand/>}></Route>
      </Route>
    </Routes>
  )
}
export default BrandsRoutes