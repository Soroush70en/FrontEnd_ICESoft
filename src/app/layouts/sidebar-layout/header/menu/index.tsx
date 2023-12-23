import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {useRef, useState} from 'react';
import {NavLink} from 'react-router-dom';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import {ListWrapper} from '@/core/styled/layout.ts';


const HeaderMenu = () => {
  const ref = useRef<any>(null);
  const [isOpen, setOpen] = useState<boolean>(false);
  
  const handleOpen = (): void => {
    setOpen(true);
  };
  
  const handleClose = (): void => {
    setOpen(false);
  };
  
  return (
    <>
      <ListWrapper
        sx={{
          display: {
            xs: 'none',
            md: 'block'
          }
        }}
      >
        <List disablePadding component={Box} display="flex">
          <ListItemButton
            classes={{root: 'MuiListItem-indicators'}}
            component={NavLink}
            to="/components/buttons"
          >
            <ListItemText
              primaryTypographyProps={{noWrap: true}}
              primary="Buttons"
            />
          </ListItemButton>
          <ListItemButton
            classes={{root: 'MuiListItem-indicators'}}
            component={NavLink}
            to="/components/forms"
          >
            <ListItemText
              primaryTypographyProps={{noWrap: true}}
              primary="Forms"
            />
          </ListItemButton>
          <ListItemButton
            classes={{root: 'MuiListItem-indicators'}}
            ref={ref}
            onClick={handleOpen}
          >
            <ListItemText
              primaryTypographyProps={{noWrap: true}}
              primary={
                <Box display="flex" alignItems="center">
                  Others
                  <Box display="flex" alignItems="center" pl={0.3}>
                    <ExpandMoreTwoToneIcon fontSize="small"/>
                  </Box>
                </Box>
              }
            />
          </ListItemButton>
        </List>
      </ListWrapper>
      <Menu anchorEl={ref.current} onClose={handleClose} open={isOpen}>
        <MenuItem sx={{px: 3}} component={NavLink} to="/overview">
          Overview
        </MenuItem>
        <MenuItem sx={{px: 3}} component={NavLink} to="/components/tabs">
          Tabs
        </MenuItem>
        <MenuItem sx={{px: 3}} component={NavLink} to="/components/cards">
          Cards
        </MenuItem>
        <MenuItem sx={{px: 3}} component={NavLink} to="/components/modals">
          Modals
        </MenuItem>
      </Menu>
    </>
  );
}

export default HeaderMenu;
