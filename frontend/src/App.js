import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Cart from './components/Cart';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <CartProvider>
          <div className="App">
            <Navbar />
            <Container>
              <Routes>
                <Route exact path="/" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </Container>
          </div>
        </CartProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
