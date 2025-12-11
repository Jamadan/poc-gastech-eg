'use client';

import styled from 'styled-components';
import { Box, Container, Typography, Paper } from '@mui/material';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const FormSection = styled(Box)`
  padding: 80px 0;
  background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
`;

const FormTitle = styled(Typography)`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #171717;
`;

const FormSubtitle = styled(Typography)`
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
`;

const StyledPaper = styled(Paper)`
  padding: 48px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
`;

const Form2Page = () => {
  return (
    <Box>
      <Header />
      <Hero />
      <Stats />
      <FormSection>
        <Container maxWidth="md">
          <FormTitle variant="h1">Register for your visitor pass</FormTitle>
          <FormSubtitle>
            Register now to attend Gastech 2026 in Bangkok, taking place 14-17 September, 
            and join 50,000 international energy professionals.
          </FormSubtitle>
          <StyledPaper>
            <div className='gate-915a6832-1fd7-4c81-982c-2495cf97a032'></div>

            <script
              dangerouslySetInnerHTML={{
                __html: `
                  (function(g,a,t,e,d,c,o){
                  if (!g[d]) {g.GatedContentObject=d;
                  g[d]=g[d]||function(){(g[d].q=g[d].q||[]).push(arguments)};
                  c=a.createElement(t),o=a.getElementsByTagName(t)[0];
                  c.async=1;c.src=e;o.parentNode.insertBefore(c, o)}
                  })(window, document, 'script', 'https://app.gatedcontent.com/scripts/60007375/app.js', 'gcdc');
                  gcdc('loadGates');
                `
              }}
            />
          </StyledPaper>
        </Container>
      </FormSection>
      <Footer />
    </Box>
  );
};

export default Form2Page;

