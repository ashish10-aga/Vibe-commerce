import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge } from '@mui/material';
import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import VibeLogo from './VibeLogo';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartItemsCount } = useCart();
  return (
    <AppBar position="static" sx={{ marginBottom: '20px' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <VibeLogo sx={{ fontSize: 40, mr: 1, color: 'white' }} />
          <Typography variant="h6" component="div">
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              Vibe Commerce
            </Link>
          </Typography>
        </Box>
        <Button 
          color="inherit" 
          component={Link} 
          to="/cart"
          startIcon={
            <Badge badgeContent={cartItemsCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Cart
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;