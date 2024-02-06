/**
 * High level router.
 *
 * Note: It's recommended to compose related routes in internal router
 * components (e.g: `src/app/modules/Auth/pages/AuthPage`, `src/app/BasePage`).
 */

import {FC, useContext} from 'react';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {PrivateRoutes} from './PrivateRoutes';
import ErrorsRoutes from '../modules/errors/ErrorsRoutes.tsx';
// import {Logout, AuthPage, useAuth} from '../modules/auth'
import App from '../App.tsx';
import AuthRoutes from '@/app/modules/auth/AuthRoutes.tsx';
import {getToken, UserContext} from '@/core/context/UserContext.tsx';
// import AuthRoutes from "@/app/modules/auth/AuthRoutes.tsx";

/**
 * Base URL of the website.
 *
 * @see https://facebook.github.io/create-react-app/docs/using-the-public-folder
 */

const AppRoutes: FC = () => {
  const {user} = useContext(UserContext);
  const token = user?.token || getToken();
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<App/>}>
          {token ?
            <>
              <Route path="error/*" element={<ErrorsRoutes/>}/>
              <Route path="/*" element={<PrivateRoutes/>}/>
              <Route index element={<Navigate to="/brands"/>}/>
            </>
            :
            <>
              <Route path="auth/*" element={<AuthRoutes/>}/>
              <Route path="/*" element={<Navigate to="/auth/login"/>}/>
              <Route index element={<Navigate to="/auth/login"/>}/>
            </>
          }
        
        
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export {AppRoutes};
