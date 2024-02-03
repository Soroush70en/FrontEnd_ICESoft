import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import FormControl from '@mui/material/FormControl';
import {ButtonSearch, OutlinedInputWrapper} from '@/app/modules/errors/pages/error404/styled.ts';
import InputAdornment from '@mui/material/InputAdornment';
import SearchTwoToneIcon from '@mui/icons-material/SearchTwoTone';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';

const Login = () => {
  return (
    <Container maxWidth="sm">
      <Card sx={{textAlign: 'center', mt: 3, p: 4}}>
        <FormControl variant="outlined" fullWidth>
          <OutlinedInputWrapper
            type="text"
            placeholder="Search terms here..."
            endAdornment={
              <InputAdornment position="end">
                <ButtonSearch variant="contained" size="small">
                  Search
                </ButtonSearch>
              </InputAdornment>
            }
            startAdornment={
              <InputAdornment position="start">
                <SearchTwoToneIcon/>
              </InputAdornment>
            }
          />
        </FormControl>
        <Divider sx={{my: 4}}>OR</Divider>
        <Button href="/overview" variant="outlined">
          Go to homepage
        </Button>
      </Card>
    </Container>
  );
};

export default Login;