'use client';

import styled from 'styled-components';
import { AppBar, Toolbar, Button, Box } from '@mui/material';

const StyledAppBar = styled(AppBar)`
  background-color: #ffffff;
  color: #171717;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #171717;
  margin-right: 40px;
`;

const NavButton = styled(Button)`
  color: #171717;
  text-transform: none;
  font-weight: 500;
  margin: 0 8px;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
  }
`;

const Header = () => {
  return (
    <StyledAppBar position="static">
      <Toolbar>
        <Logo>Gastech</Logo>
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          <NavButton>Exhibition</NavButton>
          <NavButton>Conferences</NavButton>
          <NavButton>Call for Papers</NavButton>
          <NavButton>Gastech Energy Club</NavButton>
          <NavButton>Content & Media Hub</NavButton>
        </Box>
        <Box>
          <NavButton variant="outlined" sx={{ marginRight: 1 }}>
            Book A Stand
          </NavButton>
          <NavButton variant="contained" sx={{ backgroundColor: '#1976d2' }}>
            Register as a visitor
          </NavButton>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Header;

