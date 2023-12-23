import {useContext} from 'react';
// import Scrollbar from '@/src/components/Scrollbar';
import {SidebarContext} from '@/core/context/SidebarContext';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import {lighten, darken} from '@mui/system/colorManipulator';
import {alpha} from '@mui/system/colorManipulator';
import useTheme from '@mui/material/styles/useTheme';

import SidebarMenu from '@/app/layouts/sidebar-layout/sidebar/sidebar-menu';
import Logo from '@/core/components/logo_sign';
import {SidebarWrapper} from '@/core/styled/sidebar.ts';


const Sidebar = () => {
  const {sidebarToggle, toggleSidebar} = useContext(SidebarContext);
  const closeSidebar = () => toggleSidebar();
  const theme = useTheme();
  
  return (
    <>
      <SidebarWrapper
        sx={{
          display: {
            xs: 'none',
            lg: 'inline-block'
          },
          position: 'fixed',
          left: 0,
          top: 0,
          background:
            theme.palette.mode === 'dark'
              ? alpha(lighten(theme.header.background as string, 0.1), 0.5)
              : darken(theme.colors.alpha.black[100], 0.5),
          boxShadow:
            theme.palette.mode === 'dark' ? theme.sidebar.boxShadow : 'none'
        }}
      >
        {/* <Scrollbar>*/}
        <Box mt={3}>
          <Box
            mx={2}
            sx={{
              width: 52
            }}
          >
            <Logo/>
          </Box>
        </Box>
        <Divider
          sx={{
            mt: theme.spacing(3),
            mx: theme.spacing(2),
            background: theme.colors.alpha.trueWhite[10]
          }}
        />
        <SidebarMenu/>
        {/* </Scrollbar>*/}
        <Divider
          sx={{
            background: theme.colors.alpha.trueWhite[10]
          }}
        />
      </SidebarWrapper>
      <Drawer
        sx={{
          boxShadow: `${theme.sidebar.boxShadow}`
        }}
        anchor={theme.direction === 'rtl' ? 'right' : 'left'}
        open={sidebarToggle}
        onClose={closeSidebar}
        variant="temporary"
        elevation={9}
      >
        <SidebarWrapper
          sx={{
            background:
              theme.palette.mode === 'dark'
                ? theme.colors.alpha.white[100]
                : darken(theme.colors.alpha.black[100], 0.5)
          }}
        >
          {/* <Scrollbar>*/}
          <Box mt={3}>
            <Box
              mx={2}
              sx={{
                width: 52
              }}
            >
              <Logo/>
            </Box>
          </Box>
          <Divider
            sx={{
              mt: theme.spacing(3),
              mx: theme.spacing(2),
              background: theme.colors.alpha.trueWhite[10]
            }}
          />
          <SidebarMenu/>
          {/* </Scrollbar>*/}
        </SidebarWrapper>
      </Drawer>
    </>
  );
}

export default Sidebar;
