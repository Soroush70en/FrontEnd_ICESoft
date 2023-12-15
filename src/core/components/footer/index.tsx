import {FooterContainer} from '@/core/styled';
import {Box, Container, Link, Typography, styled} from '@mui/material';

const FooterWrapper = styled(Container)(
  ({theme}) => `
        margin-top: ${theme.spacing(4)};
`
);

const Footer=()=> {
  return (
    <FooterWrapper>
      <FooterContainer>
        <Box>
          <Typography variant="subtitle1">
            &copy; 2022 - Tokyo Free Black React Typescript Admin Dashboard
          </Typography>
        </Box>
        <Typography
          sx={{
            pt: {xs: 2, md: 0}
          }}
          variant="subtitle1"
        >
          Crafted by{' '}
          <Link
            href="https://bloomui.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            BloomUI.com
          </Link>
        </Typography>
      </FooterContainer>
    </FooterWrapper>
  );
}

export default Footer;
