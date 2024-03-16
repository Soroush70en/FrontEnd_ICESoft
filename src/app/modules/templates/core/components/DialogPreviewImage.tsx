import {Dispatch, FC, SetStateAction} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  image: string,
}
const DialogPreviewImage: FC<Props> = ({
  open, setOpenDialog, image
}) =>
{
  
  // ------------------------- dom --------------------------------
  return (
    <Dialog open={open} sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '500px'}}}
            maxWidth="md">
      <DialogTitle>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
          <Typography variant={'button'}>
            {`پیش نمایش عکس قالب`}
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <Box width={'100%'} borderRadius={'5px'} display={'flex'} alignItems={'center'}
             justifyContent={'center'} sx={{cursor: 'pointer'}}>
          <img width={'100%'} src={`data:image/png;base64,${image}`}
               alt={'template image'}/>
        </Box>
      </DialogContent>
      <DialogActions>
        <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
          <Button variant={'contained'} onClick={() => setOpenDialog(false)}>{'بستن'}</Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}

export default DialogPreviewImage;