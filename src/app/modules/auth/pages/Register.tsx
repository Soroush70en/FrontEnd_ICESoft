import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import {MainContent} from '@/core/styled';
import CardActions from '@mui/material/CardActions';
// @ts-ignore
import Logo from '@/core/assets/images/SayaLogo.svg';
import {LogoContainer} from '@/app/modules/auth/core/styled';

const Register = () => {
  return (
    <MainContent>
      <Container maxWidth="sm">
        <LogoContainer>
          <img src={Logo} width={'100%'} alt="logo"/>
          {/* <Typography variant={'h3'}>سایا گروه</Typography>*/}
        </LogoContainer>
        <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
          <Box mb={'1rem'}>
            <Typography textAlign={'left'} gutterBottom variant={'h4'}>
              ثبت نام
            </Typography>
          </Box>
          <CardContent>
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} mb={3}>
              <Box width={'48%'}>
                <FormControl variant="outlined" fullWidth>
                  <TextField variant={'outlined'} label={'نام'}/>
                </FormControl>
              </Box>
              <Box width={'48%'}>
                <FormControl variant="outlined" fullWidth>
                  <TextField variant={'outlined'} label={'نام خانوادگی'}/>
                </FormControl>
              </Box>
            </Box>
            <Box width={'100%'} mb={3}>
              <FormControl variant="outlined" fullWidth>
                <TextField variant={'outlined'} label={'نام کاربری'}/>
              </FormControl>
            </Box>
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} mb={3}>
              <Box width={'48%'}>
                <FormControl variant="outlined" fullWidth>
                  <TextField variant={'outlined'} label={'شماره همراه'}/>
                </FormControl>
              </Box>
              <Box width={'48%'}>
                <FormControl variant="outlined" fullWidth>
                  <TextField variant={'outlined'} label={'کد ملی'}/>
                </FormControl>
              </Box>
            </Box>
            <Box width={'100%'} mb={3}>
              <FormControl variant="outlined" fullWidth>
                <TextField variant={'outlined'} label={'نقش کاربری'}/>
              </FormControl>
            </Box>
            <Box width={'100%'} mb={3}>
              <FormControl variant="outlined" fullWidth>
                <TextField
                  id="password"
                  type={'password'}
                  variant={'outlined'}
                  label="رمز عبور"
                />
              </FormControl>
            </Box>
            <Box>
              <FormControl variant="outlined" fullWidth>
                <TextField
                  id="password"
                  type={'password'}
                  variant={'outlined'}
                  label="تکرار رمز عبور"
                />
              </FormControl>
            </Box>
          </CardContent>
          <CardActions>
            <Box width={'98%'} display={'flex'} justifyContent={'flex-end'}>
              <Button variant={'contained'} size={'large'} fullWidth>ثبت نام</Button>
            </Box>
          </CardActions>
        </Card>
      </Container>
    </MainContent>
  );
  
};

export default Register;