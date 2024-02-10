import {LogoSignWrapper, LogoWrapper} from '@/core/styled/logo.tsx';
// @ts-ignore
import LogoImage from '@/core/assets/images/logo.png';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';


const Logo = () => {
  
  return (
    <LogoWrapper to="/brands">
      <LogoSignWrapper>
        <Box width={'60px'}>
          <img src={LogoImage} width={'100%'} alt="logo"/>
        </Box>
        <Typography variant={'h3'} color={'#ccc'}>سایابرتر</Typography>
      </LogoSignWrapper>
    </LogoWrapper>
  );
};

export default Logo;
