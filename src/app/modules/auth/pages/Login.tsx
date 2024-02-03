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
import React from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import {Visibility, VisibilityOff} from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import {InputLabel} from '@mui/material';

const Login = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  return (
    <MainContent>
      <Container maxWidth="sm">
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
                <InputLabel htmlFor="password">رمز عبور</InputLabel>
                <OutlinedInput
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff/> : <Visibility/>}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="رمز عبور"
                />
              </FormControl>
            </Box>
            {/* <Divider sx={{my: 4}}>OR</Divider>*/}
          </CardContent>
          <CardActions>
            <Box width={'100%'} display={'flex'} justifyContent={'flex-end'}>
              <Button>ورود</Button>
            </Box>
          </CardActions>
        </Card>
      </Container>
    </MainContent>
  );
};

export default Login;