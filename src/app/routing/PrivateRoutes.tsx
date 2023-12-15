import {FC, lazy, Suspense} from 'react'
import {Navigate, Route, Routes} from 'react-router-dom'
import {WithChildren} from "@/core/models";
import SidebarLayout from "@/app/layouts/SidebarLayout";
import LoadingPage from "@/core/components/LoadingPage.tsx";

const PrivateRoutes = () => {
    const BrandsRoutes = lazy(() => import("../modules/brands/BrandsRoutes.tsx"))
    const ShopsRoutes = lazy(() => import("../modules/shops/ShopsRoutes.tsx"))

    return (
        <Routes>
            <Route element={<SidebarLayout/>}>
                {/* Redirect to Dashboard after success chat/registartion */}
                {/*<Route path='auth/*' element={<Navigate to='/room' />} />*/}
                {/* Pages */}
                <Route path='brands/*' element={
                    <SuspenseView>
                        <BrandsRoutes/>
                    </SuspenseView>
                }/>
                <Route path='brands/*' element={
                    <SuspenseView>
                        <ShopsRoutes/>
                    </SuspenseView>
                }/>
                {/*<Route path='dashboard' element={<DashboardWrapper />} />*/}
                {/* Page Not Found */}
                <Route path='*' element={<Navigate to='/error/404'/>}/>
            </Route>
        </Routes>
    )
}


const SuspenseView: FC<WithChildren> = ({children}) => {
    return <Suspense fallback={<LoadingPage/>}>{children}</Suspense>
}

export {PrivateRoutes}
