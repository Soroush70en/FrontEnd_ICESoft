import {Route, Routes} from 'react-router-dom'
import Brands from "@/app/modules/brands/pages";

const BrandsRoutes = () => {
    return (
        <Routes>
            <Route>

                <Route path='' element={
                    <>
                        <Brands/>
                    </>
                }>
                </Route>
            </Route>
        </Routes>
    )
}
export default BrandsRoutes