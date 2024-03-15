import React, {useContext} from 'react';
import {IRole, UserContext} from '@/core/context/UserContext.tsx';
import {useNavigate} from 'react-router-dom';
import {useMutation} from '@tanstack/react-query';
import {apis} from '@/app/modules/auth/core/service';
import {useFormik} from 'formik';
import {validationSchemaLogin} from '@/app/modules/auth/core/content';
import {ILogin} from '@/app/modules/auth/core/model';
import Card from '@mui/material/Card';
import FormTitle from '@/app/modules/auth/core/components/FormTitle.tsx';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import {Visibility, VisibilityOff} from '@mui/icons-material';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import {LoadingContext} from '@/core/context/Loading.tsx';

const UseLoginApiHook = () => {
  // ------------------- variables --------------------
  const [showPassword, setShowPassword] = React.useState<boolean>(false);
  const [step, setStep] = React.useState<number>(1);
  const [role, setRole] = React.useState<string>('');
  const {user, setUser} = useContext(UserContext);
  const {setLoading} = useContext(LoadingContext);
  const navigate = useNavigate();
  // ------------------- mutation --------------------
  const {mutate: loginApi} = useMutation(apis.auth.login);
  const {mutate: selectRoleApi} = useMutation(apis.auth.getDataRole);
  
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
      setLoading(true);
      loginApi({...values} as ILogin, {
        onSuccess: ({data}) => {
          if (data) {
            setUser(data.data);
            if (data.data.token) {
              navigate('/');
            } else if (data.data.loginId) {
              setStep(2);
            }
          }
          setLoading(false)
        }
      });
    }
  });
  
  const selectRoleUser = () => {
    const payload = {
      loginId: user.loginId,
      roleId: role
    };
    setLoading(true);
    selectRoleApi({...payload}, {
      onSuccess: ({data}) => {
        let person = {...user, role: user.roles ? user.roles[0] : user.role};
        const otherData = data?.data;
        console.log(person, 'person')
        if (!!person.roles) {
          person.role = person.roles.find((item) => item.roleId === role) ?? user.role;
        }
        person = {...person, ...otherData};
        setUser({...person});
        setLoading(false);
        navigate('/');
      }
    });
  };
  
  const loginForm = () => {
    return (
      <form onSubmit={formik.handleSubmit}>
        <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
          <FormTitle title={'ورود به پنل کاربری'}/>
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
    )
  }
  
  const selectRole = () => {
    return (
      <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
        <FormTitle title={' انتخاب نقش'}/>
        <Stack>
          <CardContent>
            <Box mb={3}>
              <FormControl fullWidth>
                <InputLabel>انتخاب نقش </InputLabel>
                <Select
                  label={'انتخاب نقش'}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                
                >
                  {user.roles?.map((item: IRole, index: number) => (
                    <MenuItem
                      value={item.roleId}
                      key={index}>{item.roleName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </CardContent>
          <CardActions>
            <Box width={'98%'} display={'flex'} justifyContent={'flex-end'}>
              <Button variant={'contained'} size={'large'} fullWidth onClick={selectRoleUser}>تایید</Button>
            </Box>
          </CardActions>
        </Stack>
      </Card>
    )
  }
  return {
    step,
    loginForm,
    selectRole
  };
};

export default UseLoginApiHook;