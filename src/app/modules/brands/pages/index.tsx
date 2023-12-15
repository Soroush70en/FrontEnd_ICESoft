import {Container, Grid} from '@mui/material';
import Footer from '@/core/components/footer';

const Brands = () => {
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

export default Brands;
