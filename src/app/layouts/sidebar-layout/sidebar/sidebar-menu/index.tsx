/// <reference types="vite-plugin-svgr/client" />
import {useContext, useState} from 'react';

import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import {NavLink as RouterLink} from 'react-router-dom';
import {SidebarContext} from '@/core/context/SidebarContext';
// import BusinessIcon from '@mui/icons-material/Business';
// import StorefrontIcon from '@mui/icons-material/Storefront';
import {MenuWrapper, SubMenuWrapper} from '@/core/styled/sidebar.ts';
// import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import {UserContext} from '@/core/context/UserContext.tsx';
import {ROLE} from '@/core/models';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import useTheme from '@mui/material/styles/useTheme';
import ListSubheader from '@mui/material/ListSubheader';
import {
  ItemWithMenu,
  ListItemContainer,
  ListWithMenu,
  styledMenu
} from '@/app/layouts/sidebar-layout/sidebar/sidebar-menu/styled.ts';
import UsersIcon from '@/core/assets/images/icon/Users.svg?react'
import BasicInformationIcon from '@/core/assets/images/icon/BasicInformation.svg?react'
import AccessPointsIcon from '@/core/assets/images/icon/AccessPoints.svg?react'
import BranchesIcon from '@/core/assets/images/icon/Branchs.svg?react'
import EPapersIcon from '@/core/assets/images/icon/ePapers.svg?react'
import CustomersIcon from '@/core/assets/images/icon/Customers.svg?react'
// import LogoIcon from '@/core/assets/images/icon/logo.svg?react'
import PriceIcon from '@/core/assets/images/icon/Price.svg?react'
import ProductsIcon from '@/core/assets/images/icon/Products.svg?react'
import TemplatesIcon from '@/core/assets/images/icon/Templates.svg?react'

const SidebarMenu = () => {
  const {closeSidebar} = useContext(SidebarContext);
  const {user} = useContext(UserContext);
  const theme = useTheme();
  const [isOpenList, setOpenList] = useState<boolean>(false)
  
  const closeListSidebar = () => {
    setOpenList(!isOpenList);
    closeSidebar()
  }
  return (
    <>
      <MenuWrapper>
        <List
          component="div"
        >
          <SubMenuWrapper>
            <List component="div" className={'sidebarListMenu'}
                  subheader={
                    <ListSubheader disableSticky sx={{'&.MuiListSubheader-root': {marginBottom: '1rem'}}}>
                      <Typography fontSize={'16px'} fontWeight={600}>تنظیمات عمومی</Typography>
                    </ListSubheader>
                  }
                  sx={{'& .MuiListItem-root .MuiButton-root': {paddingRight: '5px!important'}}}>
              {(user.role.roleName !== ROLE.USER && user.role.roleName !== ROLE.DEVICE_MANAGER) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/users/"
                    startIcon={<UsersIcon/>}
                  >
                    کاربران
                  </Button>
                </ListItem>
              }
              {(user.role.roleName === ROLE.SUPER_ADMIN) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/brands/"
                    startIcon={<CustomersIcon/>}
                  >
                    مشتریان
                  </Button>
                </ListItem>
              }
              {(user.role.roleName === ROLE.SUPER_ADMIN || user.role.roleName === ROLE.BRAND_MANAGER) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/brands/shops"
                    startIcon={<BranchesIcon/>}
                  >
                    شعب
                  </Button>
                </ListItem>
              }
            </List>
            <Divider
              sx={{
                mt: theme.spacing(2),
                mb: theme.spacing(2),
                background: theme.colors.alpha.trueWhite[10]
              }}
            />
            <List
              component="div"
              className={'sidebarListMenu'}
              subheader={
                <ListSubheader disableSticky
                               sx={{
                                 '&.MuiListSubheader-root': {
                                   paddingRight: '3px',
                                   marginBottom: '1rem',
                                   cursor: 'pointer'
                                 }
                               }}>
                  <Typography fontSize={'16px'} fontWeight={600}>محصولات/خدمات</Typography>
                </ListSubheader>
              }
              sx={{'& .MuiListItem-root .MuiButton-root': {paddingRight: '5px!important'}}}
            >
              <SubMenuWrapper>
                {(user.role.roleName !== ROLE.SHOP_MANAGER) &&
                  <ListItem>
                    <Button
                      disableRipple
                      onClick={closeListSidebar}
                      startIcon={<BasicInformationIcon/>}
                    >
                      <ListItemContainer>
                        اطلاعات پایه
                        <ItemWithMenu isOpen={isOpenList}>
                          <KeyboardArrowDownIcon/>
                        </ItemWithMenu>
                      </ListItemContainer>
                    </Button>
                  </ListItem>
                }
                <ListWithMenu isOpen={isOpenList}>
                  <ListItem>
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/products/brand"
                      sx={styledMenu(theme)}
                    >
                      سازمان/فروشگاه محصول
                    </Button>
                  </ListItem>
                  <ListItem>
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/products/type"
                      sx={styledMenu(theme)}>
                      نوع محصول
                    </Button>
                  </ListItem>
                </ListWithMenu>
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/products/list"
                    startIcon={<ProductsIcon/>}
                  >
                    لیست محصولات/خدمات
                  </Button>
                </ListItem>
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/products/update"
                    startIcon={<PriceIcon/>}
                  >
                    قیمت و تخفیف
                  </Button>
                </ListItem>
              </SubMenuWrapper>
            </List>
            
            <Divider
              sx={{
                mt: theme.spacing(2),
                mb: theme.spacing(2),
                background: theme.colors.alpha.trueWhite[10]
              }}
            />
            <List component="div" className={'sidebarListMenu'}
                  subheader={
                    <ListSubheader disableSticky sx={{'&.MuiListSubheader-root': {marginBottom: '1rem'}}}>
                      <Typography fontSize={'16px'} fontWeight={600}>تنظیمات دستگاه</Typography>
                    </ListSubheader>
                  }
                  sx={{'& .MuiListItem-root .MuiButton-root': {paddingRight: '5px!important'}}}>
              <ListItem>
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/aps/"
                  startIcon={<AccessPointsIcon/>}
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
                  startIcon={<EPapersIcon/>}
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
                  startIcon={<TemplatesIcon/>}
                >
                  قالب ها
                </Button>
              </ListItem>
            </List>
          </SubMenuWrapper>
        </List>
      </MenuWrapper>
    </>
  );
};

export default SidebarMenu;
