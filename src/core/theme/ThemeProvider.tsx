import React from 'react';
import ThemeProvider from '@mui/material/styles/ThemeProvider';
import {ThemeCreator} from './base';
import {WithChildren} from '@/core/models';

const ThemeProviderWrapper: React.FC<WithChildren> = ({children}) => {
  const theme = ThemeCreator('NebulaFighterTheme');
  
  return (
    <ThemeProvider theme={theme}>{children}</ThemeProvider>
  );
};

export default ThemeProviderWrapper;
