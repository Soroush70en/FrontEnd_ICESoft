import {Outlet} from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import {useContext} from 'react';
import {SnackbarOptionContext} from '@/core/context/Snackbar.tsx';


function App () {
  
  // ------------------------- variables --------------------------------
  const {snackbarOption, setSnackbarOption} = useContext(SnackbarOptionContext);
  
  // ------------------------- dom --------------------------------
  return (
    <Box>
      <Outlet/>
      <Snackbar open={snackbarOption.isShow} autoHideDuration={6000}
        onClose={() => setSnackbarOption({...snackbarOption, isShow: false})}
      >
        <Alert severity="success" sx={{width: '100%', position: 'relative', zIndex: 10}}>
          {snackbarOption.title}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
