import styled from '@mui/material/styles/styled';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import {Theme} from '@mui/material/styles/createTheme';


export const ListItemContainer = styled(Box)(({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
}));

export const ItemWithMenu = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isOpen'
})<{ isOpen?: boolean }>(({isOpen}) => ({
  display: 'flex',
  alignItems: 'center',
  transition: 'all .3s ease-in-out',
  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
}));

export const ListWithMenu = styled(List, {
  shouldForwardProp: (prop) => prop !== 'isOpen'
})<{ isOpen?: boolean }>(({isOpen}) => ({
  '&.MuiList-root': {
    padding: '0',
    maxHeight: isOpen ? '100px' : '0px',
    overflow: 'hidden',
    transition: 'all .3s ease-in-out'
  }
}));

export const styledMenu = ((theme: Theme) => {
  return {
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
  }
}
);
