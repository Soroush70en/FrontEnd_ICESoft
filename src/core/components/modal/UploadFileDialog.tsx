import {Dispatch, FC, SetStateAction, useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import InfoIcon from '@mui/icons-material/Info';
import Upload from '@/core/components/upload';
import Stack from '@mui/material/Stack';
import {colors, themeColors} from '@/core/theme/schemes/colors.ts';

type Props = {
  open: boolean,
  setOpenDialog: Dispatch<SetStateAction<boolean>>,
  setFile: Dispatch<SetStateAction<File | null>>,
  link: string,
  onChange: () => void,
}
const UploadFileDialog: FC<Props> = ({open, setOpenDialog, setFile, link, onChange}) => {
  // ------------------- methods --------------------
  const setFileData = (fileItem: File) => {
    setFile(fileItem)
  }
  const onSend = () => {
    onChange()
  }
  // ------------------------- useEffects --------------------------------
  useEffect(() => {
  }, []);
  
  // ------------------------- dom --------------------------------
  return (
    <>
      <Dialog
        sx={{'& .MuiDialog-paper': {width: '30%', minWidth: '400px'}}}
        maxWidth="md"
        onClose={() => setOpenDialog(false)}
        open={open}
      >
        <DialogTitle>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
            <Typography variant={'button'}>
              {'آپلود فایل اکسل'}
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Upload onChange={setFileData}/>
          <Box width={'100%'} borderRadius={'6px'} display={'flex'} alignItems={'center'} mt={1} p={1} gap={1}
            sx={{backgroundColor: colors.layout.sidebar.dividerBg}}>
            <Box>
              <InfoIcon/>
            </Box>
            <Stack>
              <Typography color={themeColors.black}>برای آپلود فایل اکسل ابتدا فایل نمونه را دانلود کنید</Typography>
              <a href={link} target={'_blank'} style={{color: colors.info.dark, cursor: 'pointer'}}>دانلود فایل
                نمونه</a>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions>
          <Box display={'flex'} alignItems={'center'} p={'8px 15px'} gap={'8px'}>
            <Button autoFocus color={'secondary'} onClick={() => setOpenDialog(false)}>
              انصراف
            </Button>
            <Button variant={'contained'} onClick={onSend}>{'تایید'}</Button>
          </Box>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UploadFileDialog;