'use client';

import styled from 'styled-components';
import { Box, Typography, Container } from '@mui/material';

const HeroSection = styled(Box)`
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
`;

const Title = styled(Typography)`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 16px;
  
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Subtitle = styled(Typography)`
  font-size: 24px;
  font-weight: 400;
  margin-bottom: 8px;
  opacity: 0.9;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Hero = () => {
  return (
    <HeroSection>
      <Container maxWidth="lg">
        <Title variant="h1">EXHIBITION & CONFERENCE</Title>
        <Subtitle variant="h2">14 - 17 SEPTEMBER</Subtitle>
        <Subtitle variant="h3">BANGKOK, THAILAND</Subtitle>
      </Container>
    </HeroSection>
  );
};

export default Hero;

