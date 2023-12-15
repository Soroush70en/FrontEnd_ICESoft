import {Route, Routes} from 'react-router-dom'
import Login from "@/app/modules/auth/pages/login";

const AuthRoutes = () => {
    return (
        <Routes>
            <Route>
                <Route path='login' element={
                    <>
                        <Login/>
                    </>
                }>
                </Route>
            </Route>
        </Routes>
    )
}
export default AuthRoutes