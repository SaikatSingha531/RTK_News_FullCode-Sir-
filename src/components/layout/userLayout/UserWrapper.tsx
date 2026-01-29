import React from 'react';
import { Outlet, useLocation, Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, Container, Button } from '@mui/material';

const UserWrapper: React.FC = () => {
  const location = useLocation();
  const hideNavFooter = location.pathname === '/login' || location.pathname === '/register';

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      {!hideNavFooter && (
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              My App
            </Typography>
            <Button color="inherit" component={RouterLink} to="/">
              Home
            </Button>
            <Button color="inherit" component={RouterLink} to="/news">
              News
            </Button>
            <Button color="inherit" component={RouterLink} to="/about">
              About
            </Button>
            <Button color="inherit" component={RouterLink} to="/contact">
              Contact
            </Button>
          </Toolbar>
        </AppBar>
      )}

      <Container sx={{ flex: 1, mt: 2, mb: 2 }}>
        <Outlet />
      </Container>

      {!hideNavFooter && (
        <AppBar position="static" color="primary" sx={{ mt: 'auto' }}>
          <Toolbar>
            <Typography variant="body1" component="div" sx={{ flexGrow: 1, textAlign: 'center' }}>
              © 2026 My App. All rights reserved.
            </Typography>
          </Toolbar>
        </AppBar>
      )}
    </Box>
  );
};

export default UserWrapper;
