import React from 'react';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress/CircularProgress';
import {colors} from '@/core/theme/schemes/colors.ts';

interface LoadingProps {
  open: boolean;
}

const LoadingProcess: React.FC<LoadingProps> = ({open}) => {
  return (
    <Backdrop
      sx={{color: colors.primary.dark, zIndex: (theme) => theme.zIndex.drawer + 1}}
      open={open}
    >
      <CircularProgress color="inherit"/>
    </Backdrop>
  );
};

export default LoadingProcess;
