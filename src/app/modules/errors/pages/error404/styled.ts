import styled from '@mui/material/styles/styled';
import Box from '@mui/material/Box';
import OutlinedInput from '@mui/material/OutlinedInput';
import Button from '@mui/material/Button';

export const MainContent = styled(Box)({
  height: '100vh',
  display: 'flex',
  flex: 1,
  overflow: 'auto',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center'
});

export const OutlinedInputWrapper = styled(OutlinedInput)(({theme}) => ({
  backgroundColor: `${theme.colors.alpha.white[100]}`
})
);

export const ButtonSearch = styled(Button)(({theme}) => ({
  marginRight: -`${theme.spacing(1)}`
})
);