import {LogoBadge, LogoSign, LogoSignInner, LogoSignWrapper, LogoWrapper, TooltipWrapper} from "@/core/styled/logo.tsx";


const Logo = () => {
  
  return (
    <TooltipWrapper
      title="Tokyo Free Black React Typescript Admin Dashboard"
      arrow
    >
      <LogoWrapper to="/overview">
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
}

export default Logo;
