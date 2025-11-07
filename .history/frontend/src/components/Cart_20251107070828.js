import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@material-ui/core';
import { fetchCart, removeFromCart, checkout } from '../api';

const Cart = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await fetchCart();
      setCart(response.data);
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      await removeFromCart(id);
      await loadCart();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleCheckout = async () => {
    try {
      const response = await checkout({
        ...formData,
        cartItems: cart.items
      });
      setReceipt(response.data);
      await loadCart(); // Refresh cart after checkout
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Checkout failed');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (receipt) {
    return (
      <Paper style={{ padding: 20 }}>
        <Typography variant="h5" gutterBottom>
          Order Confirmation
        </Typography>
        <Typography variant="body1">
          Order ID: {receipt.orderId}
        </Typography>
        <Typography variant="body1">
          Date: {new Date(receipt.timestamp).toLocaleString()}
        </Typography>
        <Typography variant="body1">
          Customer: {receipt.customer.name}
        </Typography>
        <Typography variant="body1">
          Email: {receipt.customer.email}
        </Typography>
        <Typography variant="h6" style={{ marginTop: 20 }}>
          Total: ${receipt.total.toFixed(2)}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setReceipt(null)}
          style={{ marginTop: 20 }}
        >
          Back to Shopping
        </Button>
      </Paper>
    );
  }

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>
      {cart.items.length === 0 ? (
        <Typography variant="body1">Your cart is empty</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell align="right">Price</TableCell>
                  <TableCell align="right">Quantity</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell align="right">${item.price.toFixed(2)}</TableCell>
                    <TableCell align="right">{item.quantity}</TableCell>
                    <TableCell align="right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell colSpan={3}>
                    <strong>Total</strong>
                  </TableCell>
                  <TableCell align="right" colSpan={2}>
                    <strong>${cart.total.toFixed(2)}</strong>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Button
            variant="contained"
            color="primary"
            style={{ marginTop: 20 }}
            onClick={() => setCheckoutOpen(true)}
          >
            Proceed to Checkout
          </Button>

          <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)}>
            <DialogTitle>Checkout</DialogTitle>
            <DialogContent>
              <TextField
                autoFocus
                margin="dense"
                name="name"
                label="Full Name"
                type="text"
                fullWidth
                value={formData.name}
                onChange={handleInputChange}
              />
              <TextField
                margin="dense"
                name="email"
                label="Email Address"
                type="email"
                fullWidth
                value={formData.email}
                onChange={handleInputChange}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setCheckoutOpen(false)} color="primary">
                Cancel
              </Button>
              <Button
                onClick={handleCheckout}
                color="primary"
                disabled={!formData.name || !formData.email}
              >
                Complete Order
              </Button>
            </DialogActions>
          </Dialog>
        </>
      )}
    </div>
  );
};

export default Cart;