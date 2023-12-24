import {useRef, useState} from 'react';

import {NavLink} from 'react-router-dom';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Hidden from '@mui/material/Hidden';

import InboxTwoToneIcon from '@mui/icons-material/InboxTwoTone';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import AccountBoxTwoToneIcon from '@mui/icons-material/AccountBoxTwoTone';
import LockOpenTwoToneIcon from '@mui/icons-material/LockOpenTwoTone';
import AccountTreeTwoToneIcon from '@mui/icons-material/AccountTreeTwoTone';
import {MenuUserBox, UserBoxDescription, UserBoxLabel, UserBoxText} from '@/core/styled/layout';

const HeaderUserBox = () => {
  const user = {
    name: 'کاترین پیک',
    avatar: '/static/images/avatars/1.jpg',
    jobtitle: 'مدیر محصول'
  };
  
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
      <Box display={'flex'} alignItems={'center'} color="secondary" ref={ref} onClick={handleOpen}>
        <Avatar variant="rounded" alt={user.name} src={user.avatar}/>
        <Hidden mdDown>
          <UserBoxText>
            <UserBoxLabel variant="body1">{user.name}</UserBoxLabel>
            <UserBoxDescription variant="body2">
              {user.jobtitle}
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
          <Avatar variant="rounded" alt={user.name} src={user.avatar}/>
          <UserBoxText>
            <UserBoxLabel variant="body1">{user.name}</UserBoxLabel>
            <UserBoxDescription variant="body2">
              {user.jobtitle}
            </UserBoxDescription>
          </UserBoxText>
        </MenuUserBox>
        <Divider sx={{mb: 0}}/>
        <List sx={{p: 1}} component="nav">
          <ListItemButton to="/management/profile/details" component={NavLink}>
            <AccountBoxTwoToneIcon fontSize="small"/>
            <ListItemText primary="پروفایل من"/>
          </ListItemButton>
          <ListItemButton to="/dashboards/messenger" component={NavLink}>
            <InboxTwoToneIcon fontSize="small"/>
            <ListItemText primary="پیامرسان"/>
          </ListItemButton>
          < ListItemButton
            to="/management/profile/settings"
            component={NavLink}
          >
            <AccountTreeTwoToneIcon fontSize="small"/>
            <ListItemText primary="تنظیمات"/>
          </ ListItemButton>
        </List>
        <Divider/>
        <Box sx={{m: 1}}>
          <Button color="primary" fullWidth>
            <LockOpenTwoToneIcon sx={{mr: 1}}/>
            خروج
          </Button>
        </Box>
      </Popover>
    </>
  );
}

export default HeaderUserBox;
