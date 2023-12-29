import {Outlet} from 'react-router-dom';
import Box from '@mui/material/Box';
import LoadingProcess from '@/core/components/LodingProccess.tsx';
import {useContext} from 'react';
import {LoadingContext} from '@/core/context/Loading.tsx';


function App () {
  
  // ------------------------- dom --------------------------------
  const {loading} = useContext(LoadingContext);
  return (
    <Box>
      <Outlet/>
      <LoadingProcess open={loading}/>
    </Box>
  );
}

export default App;
