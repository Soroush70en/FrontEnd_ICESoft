import {useContext} from 'react';

import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import {NavLink as RouterLink} from 'react-router-dom';
import {SidebarContext} from '@/core/context/SidebarContext';
import BusinessIcon from '@mui/icons-material/Business';
import StorefrontIcon from '@mui/icons-material/Storefront';
import {MenuWrapper, SubMenuWrapper} from '@/core/styled/sidebar.ts';


const SidebarMenu = () => {
  const {closeSidebar} = useContext(SidebarContext);
  
  return (
    <>
      <MenuWrapper>
        <List component="div">
          <SubMenuWrapper>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/overview"
                  startIcon={<BusinessIcon/>}
                >
                  برندها
                </Button>
              </ListItem>
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/overview"
                  startIcon={<StorefrontIcon/>}
                >
                  فروشگاه ها
                </Button>
              </ListItem>
            </List>
          </SubMenuWrapper>
        </List>
        {/* <List*/}
        {/*  component="div"*/}
        {/*  subheader={*/}
        {/*    <ListSubheader component="div" disableSticky>*/}
        {/*      Dashboards*/}
        {/*    </ListSubheader>*/}
        {/*  }*/}
        {/* >*/}
        {/*  <SubMenuWrapper>*/}
        {/*    <List component="div">*/}
        {/*      <ListItem component="div">*/}
        {/*        <Button*/}
        {/*          disableRipple*/}
        {/*          component={RouterLink}*/}
        {/*          onClick={closeSidebar}*/}
        {/*          to="/dashboards/tasks"*/}
        {/*          startIcon={<BrightnessLowTwoToneIcon/>}*/}
        {/*        >*/}
        {/*          Manage Tasks*/}
        {/*        </Button>*/}
        {/*      </ListItem>*/}
        {/*      <ListItem component="div">*/}
        {/*        <Button*/}
        {/*          disableRipple*/}
        {/*          component={RouterLink}*/}
        {/*          onClick={closeSidebar}*/}
        {/*          to="/dashboards/messenger"*/}
        {/*          startIcon={<MmsTwoToneIcon/>}*/}
        {/*        >*/}
        {/*          Messenger*/}
        {/*        </Button>*/}
        {/*      </ListItem>*/}
        {/*    </List>*/}
        {/*  </SubMenuWrapper>*/}
        {/* </List>*/}
      </MenuWrapper>
    </>
  );
}

export default SidebarMenu;
