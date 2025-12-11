'use client';

import styled from 'styled-components';
import { Box, Typography, Container, Grid } from '@mui/material';

const StatsSection = styled(Box)`
  background-color: #f8f9fa;
  padding: 60px 0;
`;

const StatBox = styled(Box)`
  text-align: center;
  padding: 24px;
`;

const StatNumber = styled(Typography)`
  font-size: 48px;
  font-weight: 700;
  color: #1976d2;
  margin-bottom: 8px;
`;

const StatLabel = styled(Typography)`
  font-size: 16px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Stats = () => {
  const stats = [
    { number: '50,000', label: 'Attendees' },
    { number: '1,000', label: 'Exhibitors' },
    { number: '1,000', label: 'Speakers' },
    { number: '4', label: 'Industry areas' },
    { number: '150', label: 'Countries' },
  ];

  return (
    <StatsSection>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={index}>
              <StatBox>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatBox>
            </Grid>
          ))}
        </Grid>
      </Container>
    </StatsSection>
  );
};

export default Stats;

