import styled from '@mui/material/styles/styled';
import Tabs from '@mui/material/Tabs';
import {themeColors} from '@/core/theme/schemes/colors.ts';

export const TabList = styled(Tabs)({
  '&.MuiTabs-root': {
    '& .MuiTab-root': {
      backgroundColor: 'transparent',
      color: themeColors.black,
      '&.Mui-selected': {
        color: themeColors.white
      }
    }
  }
});