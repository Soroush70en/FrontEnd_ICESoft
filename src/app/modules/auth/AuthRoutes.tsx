import {Route, Routes} from 'react-router-dom';
import Login from '@/app/modules/auth/pages/Login.tsx';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/error" element={<Login/>}></Route>
      </Route>
    </Routes>
  );
};

export default AuthRoutes;