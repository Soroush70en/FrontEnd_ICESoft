import React, {useContext} from 'react';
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
import {useFormik} from 'formik';
import {validationSchemaLogin} from '@/app/modules/auth/core/content';
import {ILogin} from '@/app/modules/auth/core/model';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/auth/core/service';
import {UserContext} from '@/core/context/UserContext.tsx';
import {useNavigate} from 'react-router-dom';


const Login = () => {
  // ------------------- variables --------------------
  const [showPassword, setShowPassword] = React.useState(false);
  const {setUser} = useContext(UserContext);
  const navigate = useNavigate();
  // ------------------- mutation --------------------
  const {mutate: loginApi} = useMutation(apis.auth.login);
  
  // ------------------------- method --------------------------------
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  
  
  const formik = useFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: validationSchemaLogin,
    onSubmit: (values: ILogin) => {
      loginApi({...values} as ILogin, {
        onSuccess: ({data}) => {
          if (data) {
            setUser(data.data);
            navigate('/');
          }
        }
      });
    }
  });
  return (
    <MainContent>
      <Container maxWidth="sm">
        <LogoContainer>
          <img src={Logo} width={'100%'} alt="logo"/>
          <Typography variant={'h3'}>سایا گروه</Typography>
        </LogoContainer>
        <form onSubmit={formik.handleSubmit}>
          <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
            <Box mb={'1rem'}>
              <Typography textAlign={'left'} gutterBottom variant={'h4'}>
                ورود به پنل کاربری
              </Typography>
            </Box>
            <CardContent>
              <Box mb={3}>
                <FormControl variant="outlined" fullWidth>
                  <TextField
                    id={'username'}
                    variant={'outlined'}
                    label={'نام کاربری'}
                    name="username"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.username && Boolean(formik.errors.username)}
                    helperText={formik.touched.username && formik.errors.username}/>
                </FormControl>
              </Box>
              <Box>
                <FormControl variant="outlined" fullWidth>
                  <TextField
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    variant={'outlined'}
                    name="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.password && Boolean(formik.errors.password)}
                    helperText={formik.touched.password && formik.errors.password}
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
                <Button type={'submit'} variant={'contained'} size={'large'} fullWidth>ورود</Button>
              </Box>
            </CardActions>
          </Card>
        </form>
      </Container>
    </MainContent>
  )
  ;
};

export default Login;