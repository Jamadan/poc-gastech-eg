'use client';

import styled from 'styled-components';
import Link from 'next/link';
import { Box, Container, Typography, Paper, Button } from '@mui/material';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Footer from './components/Footer';

const ContentSection = styled(Box)`
  padding: 80px 0;
  background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
`;

const SectionTitle = styled(Typography)`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #171717;
`;

const SectionSubtitle = styled(Typography)`
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
`;

const LinksGrid = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
`;

const LinkCard = styled(Paper)`
  padding: 32px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
`;

const CardTitle = styled(Typography)`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #171717;
`;

const CardDescription = styled(Typography)`
  font-size: 16px;
  color: #666;
  margin-bottom: 24px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;

const StyledButton = styled(Button)`
  background-color: #0070f3;
  color: #ffffff;
  text-transform: none;
  font-weight: 600;
  padding: 12px 24px;
  
  &:hover {
    background-color: #0051a8;
  }
`;

const HomePage = () => {
  return (
    <Box>
      <Header />
      <Hero />
      <Stats />
      <ContentSection>
        <Container maxWidth="lg">
          <SectionTitle variant="h1">Get Involved with Gastech 2026</SectionTitle>
          <SectionSubtitle>
            Join 50,000 international energy professionals at Gastech 2026 in Bangkok, 
            taking place 14-17 September.
          </SectionSubtitle>
          <LinksGrid>
            <LinkCard>
              <CardTitle variant="h2">Visitor Registration</CardTitle>
              <CardDescription>
                Register now to attend Gastech 2026 and experience the world&apos;s largest 
                gas, LNG, hydrogen and energy event.
              </CardDescription>
              <StyledLink href="/form-visitor-reg">
                <StyledButton variant="contained">Register as Visitor</StyledButton>
              </StyledLink>
            </LinkCard>
            
            <LinkCard>
              <CardTitle variant="h2">Exhibition & Sales</CardTitle>
              <CardDescription>
                Showcase your products and services to key decision makers from across 
                the global energy industry.
              </CardDescription>
              <StyledLink href="/form-sales-exb">
                <StyledButton variant="contained">Enquire About Exhibition</StyledButton>
              </StyledLink>
            </LinkCard>
            
            <LinkCard>
              <CardTitle variant="h2">Sponsorship</CardTitle>
              <CardDescription>
                Maximise your brand visibility and connect with industry leaders through 
                our range of sponsorship packages.
              </CardDescription>
              <StyledLink href="/form-sponsorship">
                <StyledButton variant="contained">Explore Sponsorship</StyledButton>
              </StyledLink>
            </LinkCard>
          </LinksGrid>
        </Container>
      </ContentSection>
      <Footer />
    </Box>
  );
};

export default HomePage;
