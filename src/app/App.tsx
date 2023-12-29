import {Outlet} from 'react-router-dom';
import Box from '@mui/material/Box';


function App () {
  
  // ------------------------- dom --------------------------------
  return (
    <Box>
      <Outlet/>
    </Box>
  );
}

export default App;
