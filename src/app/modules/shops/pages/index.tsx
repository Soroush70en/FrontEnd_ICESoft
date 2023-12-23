import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Footer from '@/core/components/footer';

const Shops = () => {
  return (
    <>
      
      <Container maxWidth="lg">
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={3}
        >
          <Grid item xs={12}>
          </Grid>
        </Grid>
      </Container>
      <Footer/>
    </>
  );
}

export default Shops;
