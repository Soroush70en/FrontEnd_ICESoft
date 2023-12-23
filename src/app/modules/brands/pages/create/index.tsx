import Box from '@mui/material/Box';
// import {useMutation} from '@tanstack/react-query';
// import {apis} from '@/app/modules/brands/core/service';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import {FormControl} from '@mui/material';


const CreateBrand = () => {
  // ------------------------- variables --------------------------------
  // const {mutate: createBrand} = useMutation(apis.brands.createBrand);
  return (
    <Container maxWidth="lg">
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <Grid item xs={6}>
          <FormControl>
            <TextField
              variant="outlined"
              placeholder={'عنوان'}
              onChange={(e) => console.log(e.target)}
            />
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            variant="outlined"
            placeholder={'توضیحات'}
            multiline
            rows={5}
            onChange={(e) => console.log(e.target)}
          />
        </Grid>
      </Grid>
    </Container>
  )
}

export default CreateBrand