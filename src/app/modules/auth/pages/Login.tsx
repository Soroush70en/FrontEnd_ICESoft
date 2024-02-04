import React from 'react';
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
import InputAdornment from '@mui/material/InputAdornment';
import {Visibility, VisibilityOff} from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
// @ts-ignore
import Logo from '@/core/assets/images/logo.png';
import {LogoContainer} from '@/app/modules/auth/core/styled';

const Login = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  return (
    <MainContent>
      <Container maxWidth="sm">
        <LogoContainer>
          <img src={Logo} width={'100%'} alt="logo"/>
          <Typography variant={'h3'}>سایا گروه</Typography>
        </LogoContainer>
        <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
          <Box mb={'1rem'}>
            <Typography textAlign={'left'} gutterBottom variant={'h4'}>
              ورود به پنل کاربری
            </Typography>
          </Box>
          <CardContent>
            <Box mb={3}>
              <FormControl variant="outlined" fullWidth>
                <TextField variant={'outlined'} label={'نام کاربری'}/>
              </FormControl>
            </Box>
            <Box>
              <FormControl variant="outlined" fullWidth>
                <TextField
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  variant={'outlined'}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                        >
                          {showPassword ? <VisibilityOff fontSize={'small'}/> : <Visibility fontSize={'small'}/>}
                        </IconButton>
                      </InputAdornment>
                    )
                  }
                  }
                  label="رمز عبور"
                />
              </FormControl>
            </Box>
          </CardContent>
          <CardActions>
            <Box width={'98%'} display={'flex'} justifyContent={'flex-end'}>
              <Button variant={'contained'} size={'large'} fullWidth>ورود</Button>
            </Box>
          </CardActions>
        </Card>
      </Container>
    </MainContent>
  )
  ;
};

export default Login;