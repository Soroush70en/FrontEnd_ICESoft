import {Route, Routes} from 'react-router-dom';
import EPapers from '@/app/modules/e-papers/pages';

const EPapersRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<EPapers/>}></Route>
      </Route>
    </Routes>
  );
};
export default EPapersRoutes;