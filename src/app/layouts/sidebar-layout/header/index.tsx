import {useContext} from 'react';
import useTheme from '@mui/material/styles/useTheme';
import {alpha, lighten} from '@mui/system/colorManipulator';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import MenuTwoToneIcon from '@mui/icons-material/MenuTwoTone';
import {SidebarContext} from '@/core/context/SidebarContext';
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';

// import HeaderButtons from '@/app/layouts/sidebar-layout/header/buttons';
import HeaderUserBox from '@/app/layouts/sidebar-layout/header/user-box';
// import HeaderMenu from '@/app/layouts/sidebar-layout/header/menu';
import {HeaderWrapper} from '@/core/styled/layout.ts';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import {SearchRounded} from '@mui/icons-material';


const Header = () => {
  const {sidebarToggle, toggleSidebar} = useContext(SidebarContext);
  const theme = useTheme();
  
  return (
    <HeaderWrapper
      display="flex"
      alignItems="center"
      sx={{
        boxShadow:
          theme.palette.mode === 'dark'
            ? `0 1px 0 ${alpha(
              lighten(theme.colors.primary.main, 0.7),
              0.15
            )}, 0px 2px 8px -3px rgba(0, 0, 0, 0.2), 0px 5px 22px -4px rgba(0, 0, 0, .1)`
            : `0px 2px 8px -3px ${alpha(
              theme.colors.alpha.black[100],
              0.2
            )}, 0px 5px 22px -4px ${alpha(
              theme.colors.alpha.black[100],
              0.1
            )}`
      }}
    >
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem/>}
        alignItems="center"
        spacing={2}
      >
        {/* <HeaderMenu/>*/}
        <Box>
          <FormControl variant="outlined" fullWidth>
            <TextField
              variant={'outlined'}
              disabled
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchRounded/>
                  </InputAdornment>
                )
              }
              }
              label="جستجو..."
            />
          </FormControl>
        </Box>
      </Stack>
      <Box display="flex" alignItems="center">
        {/* <HeaderButtons/>*/}
        <HeaderUserBox/>
        <Box
          component="span"
          sx={{
            ml: 2,
            display: {lg: 'none', xs: 'inline-block'}
          }}
        >
          <Tooltip arrow title="Toggle Menu">
            <IconButton color="primary" onClick={toggleSidebar}>
              {!sidebarToggle ? (
                <MenuTwoToneIcon fontSize="small"/>
              ) : (
                <CloseTwoToneIcon fontSize="small"/>
              )}
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </HeaderWrapper>
  );
};

export default Header;
