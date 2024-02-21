import {useRef, useState} from 'react';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Hidden from '@mui/material/Hidden';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import LockOpenTwoToneIcon from '@mui/icons-material/LockOpenTwoTone';
import {MenuUserBox, UserBoxDescription, UserBoxLabel, UserBoxText} from '@/core/styled/layout';
import {accessToken, IUser, userKey} from '@/core/context/UserContext.tsx';

const HeaderUserBox = () => {
  const user: IUser = JSON.parse(localStorage.getItem(userKey) ?? '')
  
  const ref = useRef<any>(null);
  const [isOpen, setOpen] = useState<boolean>(false);
  
  const handleOpen = (): void => {
    setOpen(true);
  };
  
  const logout = () => {
    localStorage.removeItem(userKey);
    localStorage.removeItem(accessToken)
    window.location.href = '/'
  }
  
  const handleClose = (): void => {
    setOpen(false);
  };
  
  return (
    <>
      <Box display={'flex'} alignItems={'center'} color="secondary" ref={ref} onClick={handleOpen}>
        <Avatar variant="rounded" alt={user.fullname} src={'static/images/avatars/1.jpg'}/>
        <Hidden mdDown>
          <UserBoxText>
            <UserBoxLabel variant="body1">{user.fullname}</UserBoxLabel>
            <UserBoxDescription variant="body2">
              {user.username}
            </UserBoxDescription>
          </UserBoxText>
        </Hidden>
        <Hidden smDown>
          <ExpandMoreTwoToneIcon sx={{ml: 1}}/>
        </Hidden>
      </Box>
      <Popover
        anchorEl={ref.current}
        onClose={handleClose}
        open={isOpen}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <MenuUserBox sx={{minWidth: 210}} display="flex">
          <Avatar variant="rounded" alt={user.fullname} src={'static/images/avatars/1.jpg'}/>
          <UserBoxText>
            <UserBoxLabel variant="body1">{user.fullname}</UserBoxLabel>
            <UserBoxDescription variant="body2">
              {user.username}
            </UserBoxDescription>
          </UserBoxText>
        </MenuUserBox>
        {/* <Divider sx={{mb: 0}}/>*/}
        {/* <List sx={{p: 1}} component="nav">*/}
        {/*  <ListItemButton to="/management/profile/details" component={NavLink}>*/}
        {/*    <AccountBoxTwoToneIcon fontSize="small"/>*/}
        {/*    <ListItemText primary="پروفایل من"/>*/}
        {/*  </ListItemButton>*/}
        {/*  <ListItemButton to="/dashboards/messenger" component={NavLink}>*/}
        {/*    <InboxTwoToneIcon fontSize="small"/>*/}
        {/*    <ListItemText primary="پیامرسان"/>*/}
        {/*  </ListItemButton>*/}
        {/*  < ListItemButton*/}
        {/*    to="/management/profile/settings"*/}
        {/*    component={NavLink}*/}
        {/*  >*/}
        {/*    <AccountTreeTwoToneIcon fontSize="small"/>*/}
        {/*    <ListItemText primary="تنظیمات"/>*/}
        {/*  </ ListItemButton>*/}
        {/* </List>*/}
        <Divider/>
        <Box sx={{m: 1}}>
          <Button color="primary" fullWidth onClick={logout}>
            <LockOpenTwoToneIcon sx={{mr: 1}}/>
            خروج
          </Button>
        </Box>
      </Popover>
    </>
  );
}

export default HeaderUserBox;
