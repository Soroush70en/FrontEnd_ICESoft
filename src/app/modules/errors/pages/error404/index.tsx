import Typography from '@mui/material/Typography';

function Error404 () {
  return (
    <>
      <img alt="404" height={180} src="/status/404.svg"/>
      <Typography variant="h2" sx={{my: 2}}>
        صفحه ای که دنبال آن هستید وجود ندارد
      </Typography>
    </>
  );
}

export default Error404;
