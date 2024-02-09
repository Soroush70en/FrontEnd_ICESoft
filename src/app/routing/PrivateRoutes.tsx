import {FC, lazy, Suspense} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import {WithChildren} from '@/core/models';
import SidebarLayout from '@/app/layouts/sidebar-layout';
import LoadingPage from '@/core/components/LoadingPage.tsx';

const PrivateRoutes = () => {
  const BrandsRoutes = lazy(() => import('../modules/brands/BrandsRoutes.tsx'));
  const ProductRoutes = lazy(() => import('../modules/product/ProductRoutes.tsx'));
  const ApRoutes = lazy(() => import('../modules/access-points/ApRoutes.tsx'));
  const EPapersRoutes = lazy(() => import('../modules/e-papers/EPapersRoutes.tsx'));
  
  return (
    <Routes>
      <Route element={<SidebarLayout/>}>
        {/* Redirect to Dashboard after success chat/registartion */}
        {/* <Route path='auth/*' element={<Navigate to='/room' />} />*/}
        {/* Pages */}
        <Route path="brands/*" element={
          <SuspenseView>
            <BrandsRoutes/>
          </SuspenseView>
        }/>
        
        <Route path="products/*" element={
          <SuspenseView>
            <ProductRoutes/>
          </SuspenseView>
        }/>
        <Route path="aps/*" element={
          <SuspenseView>
            <ApRoutes/>
          </SuspenseView>
        }/>
        <Route path="EPapers/*" element={
          <SuspenseView>
            <EPapersRoutes/>
          </SuspenseView>
        }/>
        {/* <Route path='dashboard' element={<DashboardWrapper />} />*/}
        {/* Page Not Found */}
        <Route path="*" element={<Navigate to="/error/404"/>}/>
      </Route>
    </Routes>
  );
};


const SuspenseView: FC<WithChildren> = ({children}) => {
  return <Suspense fallback={<LoadingPage/>}>{children}</Suspense>;
};

export {PrivateRoutes};
