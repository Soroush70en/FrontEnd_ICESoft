import {FC} from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

type Props = {
  title: string
}
const FormTitle: FC<Props> = ({title}) => {
  return (
    <Box mb={'1rem'}>
      <Typography textAlign={'left'} gutterBottom variant={'h4'}>
        {title}
      </Typography>
    </Box>
  );
};

export default FormTitle;