import Box from '@mui/material/Box';
import HeaderSearch from '@/app/layouts/sidebar-layout/header/buttons/search';
import HeaderNotifications from '@/app/layouts/sidebar-layout/header/buttons/notifications';

const HeaderButtons = () => {
  return (
    <Box sx={{mr: 1}}>
      <HeaderSearch/>
      <Box sx={{mx: 0.5}} component="span">
        <HeaderNotifications/>
      </Box>
    </Box>
  );
}

export default HeaderButtons;
