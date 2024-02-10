import Box from '@mui/material/Box';
import Tooltip, {TooltipProps} from '@mui/material/Tooltip';
import tooltipClasses from '@mui/material/Tooltip/tooltipClasses';
import styled from '@mui/material/styles/styled';
import Badge from '@mui/material/Badge';
import {Link} from 'react-router-dom';

export const TooltipWrapper = styled(({className, ...props}: TooltipProps) => (
  <Tooltip {...props} classes={{popper: className}} children={props.children}/>
))(({theme}) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.colors.alpha.trueWhite[100],
    color: theme.palette.getContrastText(theme.colors.alpha.trueWhite[100]),
    fontSize: theme.typography.pxToRem(12),
    fontWeight: 'bold',
    borderRadius: theme.general.borderRadiusSm,
    boxShadow:
      '0 .2rem .8rem rgba(7,9,25,.18), 0 .08rem .15rem rgba(7,9,25,.15)'
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.colors.alpha.trueWhite[100]
  }
}));
export const LogoWrapper = styled(Link)(
  ({theme}) => ({
    display: 'block',
    width: '100%',
    color: theme.palette.text.primary,
    textDecoration: 'none',
    fontWeight: theme.typography.fontWeightBold
  })
);

export const LogoSignWrapper = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  gap: '30px',
  margin: '0 20px'
}
);

export const LogoSign = styled(Box)(
  ({theme}) => `
        background: ${theme.general.reactFrameworkColor};
        width: 18px;
        height: 18px;
        border-radius: ${theme.general.borderRadiusSm};
        position: relative;
        transform: rotate(45deg);
        top: 3px;
        left: 17px;

        &:after,
        &:before {
            content: "";
            display: block;
            width: 18px;
            height: 18px;
            position: absolute;
            top: -1px;
            right: -20px;
            transform: rotate(0deg);
            border-radius: ${theme.general.borderRadiusSm};
        }

        &:before {
            background: ${theme.palette.primary.main};
            right: auto;
            left: 0;
            top: 20px;
        }

        &:after {
            background: ${theme.palette.secondary.main};
        }
`
);

export const LogoSignInner = styled(Box)(
  ({theme}) => `
        width: 16px;
        height: 16px;
        position: absolute;
        top: 12px;
        left: 12px;
        z-index: 5;
        border-radius: ${theme.general.borderRadiusSm};
        background: ${theme.header.background};
`
);

export const LogoBadge = styled(Badge)(({theme}) => ({
  '.MuiBadge-badge': {
    fontSize: theme.typography.pxToRem(11),
    right: -2,
    top: 8
  }
}));