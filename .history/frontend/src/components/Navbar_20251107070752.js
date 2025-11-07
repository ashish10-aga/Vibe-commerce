import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@material-ui/core';
import { Link } from 'react-router-dom';
import { ShoppingCart } from '@material-ui/icons';

const Navbar = () => {
  return (
    <AppBar position="static" style={{ marginBottom: '20px' }}>
      <Toolbar>
        <Typography variant="h6" style={{ flexGrow: 1 }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            Vibe Commerce
          </Link>
        </Typography>
        <Button 
          color="inherit" 
          component={Link} 
          to="/cart"
          startIcon={<ShoppingCart />}
        >
          Cart
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;