import Container from '@mui/material/Container';
// import Typography from '@mui/material/Typography';
import {MainContent} from '@/core/styled';
// @ts-ignore
import Logo from '@/core/assets/images/SayaLogo.svg';
import {LogoContainer} from '@/app/modules/auth/core/styled';
import useLoginApiHook from '@/app/modules/auth/core/hook/useLoginApiHook.tsx';


const Login = () => {
  const {
    step,
    loginForm,
    selectRole
  } = useLoginApiHook();
  return (
    <MainContent>
      <Container maxWidth="sm">
        <LogoContainer>
          <img src={Logo} width={'100%'} alt="logo"/>
          {/* <Typography variant={'h3'}>سایا گروه</Typography>*/}
        </LogoContainer>
        {step === 1 ?
          loginForm()
          :
          selectRole()
        }
      </Container>
    </MainContent>
  );
  
};

export default Login;