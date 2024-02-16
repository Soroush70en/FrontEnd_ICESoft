import {styled} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';


export const FooterContainer = styled(Box)(({theme}) => ({
  paddingBottom: 4,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    display: 'block',
    textAlign: 'left'
  }
}));

export const LabelWrapper = styled(Typography)(({theme}) => `
      background-color: ${theme.colors.alpha.black[5]};
      padding: ${theme.spacing(0.5, 1)};
      font-size: ${theme.typography.pxToRem(13)};
      border-radius: ${theme.general.borderRadius};
      display: inline-flex;
      align-items: center;
      justify-content: center;
      max-height: ${theme.spacing(3)};
      
      &.MuiLabel {
        &-primary {
          background-color: ${theme.colors.primary.lighter};
          color: ${theme.palette.primary.main}
        }

        &-black {
          background-color: ${theme.colors.alpha.black[100]};
          color: ${theme.colors.alpha.white[100]};
        }
        
        &-secondary {
          background-color: ${theme.colors.secondary.lighter};
          color: ${theme.palette.secondary.main}
        }
        
        &-success {
          background-color: ${theme.colors.success.lighter};
          color: ${theme.palette.success.main}
        }
        
        &-warning {
          background-color: ${theme.colors.warning.lighter};
          color: ${theme.palette.warning.main}
        }
        
        &-error {
          background-color: ${theme.colors.error.lighter};
          color: ${theme.palette.error.main}
        }
        
        &-info {
          background-color: ${theme.colors.info.lighter};
          color: ${theme.palette.info.main}
        }
      }
`
);

export const PageTitle = styled(Box)(
  ({theme}) => `
        padding: ${theme.spacing(4)};
`
);

export const ScrollbarContainer = styled(Box)(({theme}) => ({
  width: 5,
  background: `${theme.colors.alpha.black[10]}`,
  borderRadius: `${theme.general.borderRadiusLg}`,
  transition: `${theme.transitions.create(['background'])}`,
  
  '&:hover': {
    background: `${theme.colors.alpha.black[30]}`
  }
}));

export const ButtonError = styled(Button)(
  ({theme}) => `
     background: ${theme.colors.error.main};
     color: ${theme.palette.error.contrastText};

     &:hover {
        background: ${theme.colors.error.dark};
     }
    `
);

export const TotalPaginationStyled = styled(Pagination)({
  // direction: 'rtl',
  marginTop: '1rem',
  '& ul': {
    justifyContent: 'flex-start'
  }
  // '& .MuiTablePagination-selectLabel': {
  //   order: 1
  // },
  // '& .MuiTablePagination-select': {
  //   order: 0
  // },
  // '& .MuiTablePagination-displayedRows': {
  //   order: 2,
  //   marginRight: 20
  // },
  // '& .MuiTablePagination-actions': {
  //   order: 3
  // }
}
);

export const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1
});

export const MainContent = styled(Stack)({
  height: '100vh',
  flex: 1,
  overflow: 'auto',
  alignItems: 'center',
  justifyContent: 'center'
});

export const HeaderPage = styled(Box)({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '1.5rem'
});

