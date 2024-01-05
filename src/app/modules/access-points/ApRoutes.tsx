import {Route, Routes} from 'react-router-dom';
import AccessPoints from '@/app/modules/access-points/pages';

const ApRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="" element={<AccessPoints/>}></Route>
      </Route>
    </Routes>
  );
};
export default ApRoutes;