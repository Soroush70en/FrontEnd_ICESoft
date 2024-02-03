import {Route, Routes} from 'react-router-dom';
import {ErrorsLayout} from './ErrorsLayout';
import Error404 from './pages/error404';

const ErrorsRoutes = () => (
  <Routes>
    <Route element={<ErrorsLayout/>}>
      <Route path="404" element={<Error404/>}/>
      {/* <Route path="500" element={<Error500/>}/>*/}
      <Route index element={<Error404/>}/>
    </Route>
  </Routes>
);

export default ErrorsRoutes;
