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
import {ROlE} from '@/core/models';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import useTheme from '@mui/material/styles/useTheme';
import ListSubheader from '@mui/material/ListSubheader';
import Box from '@mui/material/Box';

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
        <List component="div">
          <SubMenuWrapper>
            <List component="div">
              {(user.roles[0].roleName !== ROlE.USER && user.roles[0].roleName !== ROlE.DEVICE_MANAGER) &&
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
              
              {(user.roles[0].roleName === ROlE.SUPER_ADMIN) &&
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
                  <ListSubheader disableSticky>
                    <Typography fontSize={'16px'} fontWeight={600}>محصولات</Typography>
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
                      <Box width={'100%'} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
                        اطلاعات پایه
                        <Box sx={{
                          display: 'flex',
                          alignItems: 'center',
                          transition: 'all .3s ease-in-out',
                          transform: isOpenList ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}>
                          <KeyboardArrowDownIcon/>
                        </Box>
                      </Box>
                    </Button>
                  </ListItem>
                  <List sx={{
                    '&.MuiList-root': {
                      padding: '0',
                      maxHeight: isOpenList ? '100px' : '0px',
                      overflow: 'hidden',
                      transition: 'all .3s ease-in-out'
                    }
                  }}>
                    <ListItem>
                      <Button
                        disableRipple
                        onClick={closeSidebar}
                        sx={{
                          position: 'relative',
                          marginLeft: '25px',
                          fontSize: '12px',
                          padding: '5px 25px',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: '50%',
                            left: '5px',
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: theme.colors.alpha.trueWhite[30]
                          }
                        }}
                      >
                        برند محصول
                      </Button>
                    </ListItem>
                    <ListItem>
                      <Button
                        disableRipple
                        onClick={closeSidebar}
                        sx={{
                          position: 'relative',
                          marginLeft: '25px',
                          fontSize: '12px',
                          padding: '5px 25px',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: '50%',
                            left: '5px',
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: theme.colors.alpha.trueWhite[30]
                          }
                        }}
                      >
                        نوع محصول
                      </Button>
                    </ListItem>
                  </List>
                  <ListItem>
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/products/type"
                      startIcon={<BrandingWatermarkIcon/>}
                    >
                      لیست محصولات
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
                      قیمت و تخفیف
                    </Button>
                  </ListItem>
                </SubMenuWrapper>
              </List>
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
