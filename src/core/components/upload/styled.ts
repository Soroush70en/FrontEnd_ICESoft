import Box from '@mui/material/Box';
import styled from '@mui/material/styles/styled';
import Stack from '@mui/material/Stack';

export const ContainerSimpleUpload = styled(Box)(({theme}) => ({
  display: 'flex',
  height: '45px',
  border: `1px solid ${theme.palette.secondary}`,
  borderRadius: '6px',
  alignItems: 'center',
  justifyContent: 'space-between'
}));
export const UploadBox = styled(Stack, {
  shouldForwardProp: (prop) => prop !== 'pointer'
})<{ pointer?: boolean }>(({pointer}) => ({
  height: '96%',
  gap: '30px',
  cursor: pointer ? 'pointer' : 'default',
  alignItems: 'center',
  backgroundColor: '#fff',
  borderRadius: '0.5rem',
  padding: '2rem',
  border: '5px dashed #cdcdcd'
}));
