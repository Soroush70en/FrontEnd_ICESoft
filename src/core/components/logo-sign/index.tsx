import {LogoBadge, LogoSign, LogoSignInner, LogoSignWrapper, LogoWrapper, TooltipWrapper} from '@/core/styled/logo.tsx';


const Logo = () => {
  
  return (
    <TooltipWrapper
      title="saya bartar"
      arrow
    >
      <LogoWrapper to="/brands">
        <LogoBadge
          overlap="circular"
          color="success"
          badgeContent="2.0"
        >
          <LogoSignWrapper>
            <LogoSign>
              <LogoSignInner/>
            </LogoSign>
          </LogoSignWrapper>
        </LogoBadge>
      </LogoWrapper>
    </TooltipWrapper>
  );
};

export default Logo;
