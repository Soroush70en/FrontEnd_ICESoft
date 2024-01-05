import {FC, ReactNode} from 'react';
import Box from '@mui/material/Box';

type Props = {
  children?: ReactNode;
  dir?: string;
  index: number;
  value: number;
}

const ProductTab: FC<Props> = ({children, value, index, ...other}) => {
  
  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          {children}
        </Box>
      )}
    </Box>
  );
};

export default ProductTab;