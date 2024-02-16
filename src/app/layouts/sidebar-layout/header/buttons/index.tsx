import Box from '@mui/material/Box';
import HeaderNotifications from '@/app/layouts/sidebar-layout/header/buttons/notifications';

const HeaderButtons = () => {
  return (
    <Box sx={{mr: 1}}>
      <Box sx={{mx: 0.5}} component="span">
        <HeaderNotifications/>
      </Box>
    </Box>
  );
}

export default HeaderButtons;
