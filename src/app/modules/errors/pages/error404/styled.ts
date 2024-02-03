import styled from '@mui/material/styles/styled';
import OutlinedInput from '@mui/material/OutlinedInput';
import Button from '@mui/material/Button';


export const OutlinedInputWrapper = styled(OutlinedInput)(({theme}) => ({
  backgroundColor: `${theme.colors.alpha.white[100]}`
})
);

export const ButtonSearch = styled(Button)(({theme}) => ({
  marginRight: -`${theme.spacing(1)}`
})
);