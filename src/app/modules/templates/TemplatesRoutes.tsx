import {Route, Routes} from 'react-router-dom';
import Templates from '@/app/modules/templates/pages';

const TemplatesRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<Templates/>}></Route>
      </Route>
    </Routes>
  );
};
export default TemplatesRoutes;