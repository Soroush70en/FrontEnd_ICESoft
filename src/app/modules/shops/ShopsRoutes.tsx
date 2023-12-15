import {Route, Routes} from 'react-router-dom'
import Shops from "@/app/modules/shops/pages";

const ShopsRoutes = () => {
    return (
        <Routes>
            <Route>

                <Route path='' element={
                    <>
                        <Shops/>
                    </>
                }>
                </Route>
            </Route>
        </Routes>
    )
}
export default ShopsRoutes