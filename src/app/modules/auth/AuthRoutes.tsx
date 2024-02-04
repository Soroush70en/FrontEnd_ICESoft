import {Route, Routes} from 'react-router-dom';
import Login from '@/app/modules/auth/pages/Login.tsx';
import Register from '@/app/modules/auth/pages/Register.tsx';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
      </Route>
    </Routes>
  );
};

export default AuthRoutes;