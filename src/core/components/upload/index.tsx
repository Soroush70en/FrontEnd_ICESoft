import {FC, useCallback, useState} from 'react';
import {UploadBox} from '@/core/components/upload/styled.ts';
import Typography from '@mui/material/Typography';
import BackupIcon from '@mui/icons-material/Backup';
import {useDropzone} from 'react-dropzone';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

type Props = {
  onChange: (item: File) => void;
};

const Upload: FC<Props> = ({onChange}) => {
  const [fileUpload, setFileUpload] = useState<File | null>(null);
  const onDrop = useCallback((acceptedFiles: any) => {
    acceptedFiles.forEach((file: any) => {
      const reader = new FileReader();
      // reader.onabort = () => Snackbar.error('خطا در خواندن فایل');
      
      reader.onload = () => {
        setFileUpload(file)
        onChange(file);
      };
      reader.readAsArrayBuffer(file);
    });
  }, []);
  const {getRootProps, getInputProps} =
    useDropzone({
      onDrop,
      maxFiles: 1,
      accept: {
        'text/plain': ['.xlsx', '.xls', '.csv'],
        'application/vnd.ms-excel': ['.xlsx', '.xls', '.csv']
      }
    });
  
  return (
    <Stack gap={2}>
      <UploadBox pointer {...getRootProps()}>
        <input {...getInputProps()} />
        <Stack gap={'20px'}>
          <Box display={'flex'} justifyContent={'center'}>
            <BackupIcon fontSize={'large'} color={'secondary'}/>
          </Box>
          <Typography
            variant={'button'}
            fontWeight={600}
            color={'secondary'}
          >
            فایل را اینجا رها کنید یا
          </Typography>
        </Stack>
        <Button component="label" variant="contained" color={'secondary'}>
          انتخاب
        </Button>
      </UploadBox>
      {fileUpload && <Typography
        variant={'button'}
        fontWeight={600}
        color={'secondary'}
      >
        {`فایل ${fileUpload?.name} اضافه شد `}
      </Typography>}
    </Stack>
  );
};

export default Upload;
