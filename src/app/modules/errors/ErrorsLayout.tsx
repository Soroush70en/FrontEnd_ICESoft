import {MainContent} from '@/app/modules/errors/pages/error404/styled.ts';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import {Outlet} from 'react-router-dom';

const ErrorsLayout = () => {
  
  return (
    <MainContent>
      <Container maxWidth="md">
        <Stack textAlign="center" gap={5}>
          <Outlet/>
          <Box>
            <Button href="/" variant="outlined">
              بازگشت به صفحه اصلی
            </Button>
          </Box>
        </Stack>
      </Container>
    </MainContent>
  );
};

export {ErrorsLayout};
