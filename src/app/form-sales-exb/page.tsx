'use client';

import styled from 'styled-components';
import { Box, Container, Typography, Paper } from '@mui/material';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const FormSection = styled(Box)`
  padding: 80px 0;
  background-color: #f5f7fa;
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
  padding: 56px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  border-radius: 12px;
  background: linear-gradient(to bottom, #ffffff 0%, #fafafa 100%);
`;

const Form3Page = () => {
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
          <div className='gate-e541560f-3e6f-4464-b470-acbf033d8621'></div>
          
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

export default Form3Page;

