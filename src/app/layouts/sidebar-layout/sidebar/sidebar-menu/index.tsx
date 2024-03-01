import {useContext} from 'react';

import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import {NavLink as RouterLink} from 'react-router-dom';
import {SidebarContext} from '@/core/context/SidebarContext';
import BusinessIcon from '@mui/icons-material/Business';
import StorefrontIcon from '@mui/icons-material/Storefront';
import {MenuWrapper, SubMenuWrapper} from '@/core/styled/sidebar.ts';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import {UserContext} from '@/core/context/UserContext.tsx';
import {ROlE} from '@/core/models';

const SidebarMenu = () => {
  const {closeSidebar} = useContext(SidebarContext);
  const {user} = useContext(UserContext);
  return (
    <>
      <MenuWrapper>
        <List component="div">
          <SubMenuWrapper>
            <List component="div">
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/users/"
                  startIcon={<BusinessIcon/>}
                >
                  کاربران
                </Button>
              </ListItem>
              {(user.roles[0].roleName === ROlE.SUPER_ADMIN) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/brands/"
                    startIcon={<BusinessIcon/>}
                  >
                    برندها
                  </Button>
                </ListItem>
              }
              {(user.roles[0].roleName === ROlE.SUPER_ADMIN || user.roles[0].roleName === ROlE.BRAND_MANAGER) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/brands/shops"
                    startIcon={<StorefrontIcon/>}
                  >
                    شعب
                  </Button>
                </ListItem>
              }
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/products/brand"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  برند محصول
                </Button>
              </ListItem>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/products/type"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  نوع محصول
                </Button>
              </ListItem>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/products/"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  محصولات
                </Button>
              </ListItem>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/aps/"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  نقاط دسترسی
                </Button>
              </ListItem>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/EPapers/"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  کاغذهای دیجیتال
                </Button>
              </ListItem>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/templates/"
                  startIcon={<BrandingWatermarkIcon/>}
                >
                  تمپلیت ها
                </Button>
              </ListItem>
            </List>
          </SubMenuWrapper>
        </List>
        {/* <List*/}
        {/*  component="div"*/}
        {/*  // subheader={*/}
        {/*  //   <ListSubheader component="div" disableSticky>*/}
        {/*  //     محصولات*/}
        {/*  //   </ListSubheader>*/}
        {/*  // }*/}
        {/* >*/}
        {/*  <SubMenuWrapper>*/}
        {/*    <List component="div"*/}
        {/*      subheader={*/}
        {/*        <ListSubheader component="div" disableSticky>*/}
        {/*              اطلاعات پایه*/}
        {/*        </ListSubheader>*/}
        {/*      }>*/}
        {/*      <ListItem>*/}
        {/*        <Button*/}
        {/*          disableRipple*/}
        {/*          component={RouterLink}*/}
        {/*          onClick={closeSidebar}*/}
        {/*          to="/products/brand"*/}
        {/*          startIcon={<BrandingWatermarkIcon/>}*/}
        {/*        >*/}
        {/*          برند محصول*/}
        {/*        </Button>*/}
        {/*      </ListItem>*/}
        {/*      <ListItem>*/}
        {/*        <Button*/}
        {/*          disableRipple*/}
        {/*          component={RouterLink}*/}
        {/*          onClick={closeSidebar}*/}
        {/*          to="/products/type"*/}
        {/*          startIcon={<BrandingWatermarkIcon/>}*/}
        {/*        >*/}
        {/*          نوع محصول*/}
        {/*        </Button>*/}
        {/*      </ListItem>*/}
        {/*    </List>*/}
        {/*    <List component="div"*/}
        {/*      subheader={*/}
        {/*        <ListSubheader component="div" disableSticky>*/}
        {/*              قیمت و تخفیف*/}
        {/*        </ListSubheader>*/}
        {/*      }>*/}
        {/*      <ListItem>*/}
        {/*        <Button*/}
        {/*          disableRipple*/}
        {/*          component={RouterLink}*/}
        {/*          onClick={closeSidebar}*/}
        {/*          to="/products/"*/}
        {/*          startIcon={<BrandingWatermarkIcon/>}*/}
        {/*        >*/}
        {/*          محصولات*/}
        {/*        </Button>*/}
        {/*      </ListItem>*/}
        {/*    </List>*/}
        {/*  </SubMenuWrapper>*/}
        {/* </List>*/}
      </MenuWrapper>
    </>
  );
};

export default SidebarMenu;
