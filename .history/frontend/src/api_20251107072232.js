import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const fetchProducts = () => axios.get(`${API_URL}/products`);
export const fetchCart = () => axios.get(`${API_URL}/cart`);
export const addToCart = (productId, qty) => axios.post(`${API_URL}/cart`, { productId, qty });
export const removeFromCart = (id) => axios.delete(`${API_URL}/cart/${id}`);
export const checkout = (data) => axios.post(`${API_URL}/checkout`, data);