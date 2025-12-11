'use client';

import styled from 'styled-components';
import { Box, Typography, Container, Grid } from '@mui/material';

const FooterSection = styled(Box)`
  background-color: #171717;
  color: #ffffff;
  padding: 60px 0 30px;
`;

const FooterTitle = styled(Typography)`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  text-transform: uppercase;
`;

const FooterLink = styled.a`
  color: #cccccc;
  text-decoration: none;
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  
  &:hover {
    color: #ffffff;
  }
`;

const Footer = () => {
  return (
    <FooterSection>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterTitle>Ways to register</FooterTitle>
            <FooterLink href="#">Register as a visitor</FooterLink>
            <FooterLink href="#">Submit your abstract</FooterLink>
            <FooterLink href="#">Book a stand</FooterLink>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterTitle>Find us</FooterTitle>
            <Typography variant="body2" sx={{ color: '#cccccc', marginBottom: 1 }}>
              14 September 2026 09:00 - 18:00
            </Typography>
            <Typography variant="body2" sx={{ color: '#cccccc', marginBottom: 1 }}>
              15 September 2026 09:00 - 19:00
            </Typography>
            <Typography variant="body2" sx={{ color: '#cccccc', marginBottom: 1 }}>
              16 September 2026 09:00 - 18:00
            </Typography>
            <Typography variant="body2" sx={{ color: '#cccccc', marginBottom: 2 }}>
              17 September 2026 09:00 - 14:00
            </Typography>
            <Typography variant="body2" sx={{ color: '#cccccc', fontWeight: 600 }}>
              BITEC - BANGKOK, THAILAND
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterTitle>Contact Us</FooterTitle>
            <FooterLink href="#">Email</FooterLink>
            <FooterLink href="#">Phone</FooterLink>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterTitle>Legal</FooterTitle>
            <FooterLink href="#">Cookies Preferences</FooterLink>
            <FooterLink href="#">Privacy</FooterLink>
            <FooterLink href="#">Website Terms</FooterLink>
          </Grid>
        </Grid>
        <Box sx={{ marginTop: 4, paddingTop: 4, borderTop: '1px solid #333', textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: '#999' }}>
            © 2026 Gastech. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </FooterSection>
  );
};

export default Footer;

