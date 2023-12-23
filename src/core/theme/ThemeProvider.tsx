import React, {useState} from 'react';
import ThemeProvider from '@mui/material/styles/ThemeProvider';
import {themeCreator} from './base';
import {WithChildren} from '@/core/models';

const ThemeProviderWrapper: React.FC<WithChildren> = ({children}) => {
  const curThemeName = localStorage.getItem('appTheme') || 'NebulaFighterTheme';
  const [themeName] = useState(curThemeName);
  const theme = themeCreator(themeName);
  
  return (
    <ThemeProvider theme={theme}>{children}</ThemeProvider>
  );
};

export default ThemeProviderWrapper;
