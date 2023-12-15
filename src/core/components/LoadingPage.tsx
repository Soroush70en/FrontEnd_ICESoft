import { ThreeDots } from 'react-loader-spinner';
import Backdrop from '@mui/material/Backdrop';

const LoadingPages = () => {
  return (
    <Backdrop
      sx={{ background: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={true}
    >
      <ThreeDots
        height="80"
        width="80"
        radius="9"
        color="#5569ff"
        ariaLabel="three-dots-loading"
        wrapperStyle={{}}
        visible
      />
    </Backdrop>
  );
};

export default LoadingPages;
