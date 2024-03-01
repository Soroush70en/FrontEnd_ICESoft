import {Route, Routes} from 'react-router-dom';
import Users from '@/app/modules/users/pages';

const UserRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="" element={<Users/>}></Route>
      </Route>
    </Routes>
  );
};
export default UserRoutes;