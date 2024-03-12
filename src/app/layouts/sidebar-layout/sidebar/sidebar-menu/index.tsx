import {useContext, useState} from 'react';

import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import {NavLink as RouterLink} from 'react-router-dom';
import {SidebarContext} from '@/core/context/SidebarContext';
import BusinessIcon from '@mui/icons-material/Business';
import StorefrontIcon from '@mui/icons-material/Storefront';
import {MenuWrapper, SubMenuWrapper} from '@/core/styled/sidebar.ts';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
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
            <List component="div"
              subheader={
                <ListSubheader disableSticky sx={{'&.MuiListSubheader-root': {marginBottom: '1rem'}}}>
                  <Typography fontSize={'16px'} fontWeight={600}>تنظیمات</Typography>
                </ListSubheader>
              }
              sx={{'& .MuiListItem-root .MuiButton-root': {paddingRight: '5px!important'}}}>
              {(user.roles[0].roleName !== ROLE.USER && user.roles[0].roleName !== ROLE.DEVICE_MANAGER) &&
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
              }
              
              {(user.roles[0].roleName === ROLE.SUPER_ADMIN) &&
                <ListItem>
                  <Button
                    disableRipple
                    component={RouterLink}
                    onClick={closeSidebar}
                    to="/brands/"
                    startIcon={<BusinessIcon/>}
                  >
                    مشتریان
                  </Button>
                </ListItem>
              }
              {(user.roles[0].roleName === ROLE.SUPER_ADMIN || user.roles[0].roleName === ROLE.BRAND_MANAGER) &&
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
              <Divider
                sx={{
                  mt: theme.spacing(2),
                  mb: theme.spacing(2),
                  background: theme.colors.alpha.trueWhite[10]
                }}
              />
              <List
                component="div"
                subheader={
                  <ListSubheader disableSticky
                    sx={{
                      '&.MuiListSubheader-root': {
                        paddingRight: '3px',
                        marginBottom: '1rem',
                        cursor: 'pointer'
                      }
                    }}>
                    {/* <Box width={'100%'} display={'flex'} alignItems={'center'} justifyContent={'space-between'}*/}
                    {/*  mb={'1rem'} onClick={() => setOpenList(!isOpenList)}>*/}
                    <Typography fontSize={'16px'} fontWeight={600}>محصولات</Typography>
                    {/* <ItemWithMenu isOpen={isOpenList}>*/}
                    {/*  <KeyboardArrowDownIcon/>*/}
                    {/* </ItemWithMenu>*/}
                    {/* </Box>*/}
                  </ListSubheader>
                }
                sx={{'& .MuiListItem-root .MuiButton-root': {paddingRight: '5px!important'}}}
              >
                <SubMenuWrapper>
                  <ListItem>
                    <Button
                      disableRipple
                      onClick={closeListSidebar}
                      startIcon={<BrandingWatermarkIcon/>}
                    >
                      <ListItemContainer>
                        اطلاعات پایه
                        <ItemWithMenu isOpen={isOpenList}>
                          <KeyboardArrowDownIcon/>
                        </ItemWithMenu>
                      </ListItemContainer>
                    </Button>
                  </ListItem>
                  <ListWithMenu isOpen={isOpenList}>
                    <ListItem>
                      <Button
                        disableRipple
                        component={RouterLink}
                        onClick={closeSidebar}
                        to="/products/brand"
                        sx={styledMenu(theme)}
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
                      to="/products"
                      startIcon={<BrandingWatermarkIcon/>}
                    >
                      لیست محصولات
                    </Button>
                  </ListItem>
                  {/* <ListItem>*/}
                  {/*  <Button*/}
                  {/*    disableRipple*/}
                  {/*    component={RouterLink}*/}
                  {/*    onClick={closeSidebar}*/}
                  {/*    to="/products"*/}
                  {/*    startIcon={<BrandingWatermarkIcon/>}*/}
                  {/*  >*/}
                  {/*    قیمت و تخفیف*/}
                  {/*  </Button>*/}
                  {/* </ListItem>*/}
                </SubMenuWrapper>
              </List>
            </List>
          </SubMenuWrapper>
        </List>
      </MenuWrapper>
    </>
  );
};

export default SidebarMenu;
