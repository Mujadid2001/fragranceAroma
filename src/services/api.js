import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'http://localhost:5500';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user && user !== "undefined" && user !== "null") {
    try {
      const userData = JSON.parse(user);
      if (userData && userData.userId) {
        config.headers.Authorization = `Bearer ${userData.userId}`;
      }
    } catch (error) {
      console.error('Error parsing user data in API interceptor:', error);
      localStorage.removeItem('user'); // Remove invalid data
    }
  }
  return config;
});

// Product API calls
export const productAPI = {
  // Get all products
  getAllProducts: () => api.get('/products'),
  
  // Get single product by ID
  getProduct: (id) => api.get(`/product/${id}`),
  
  // Get products by category
  getProductsByCategory: (category) => api.get(`/products/${category}`),
};

// Authentication API calls
export const authAPI = {
  // Register new user
  register: (userData) => api.post('/register', userData),
  
  // Login user
  login: (credentials) => api.post('/login', credentials),
  
  // Verify email
  verifyEmail: (token) => api.get(`/verify-email?token=${token}`),
  
  // Resend verification email
  resendVerification: (email) => api.post('/resend-verification', { email }),
};

// Cart API calls
export const cartAPI = {
  // Add item to cart
  addToCart: (cartItem) => api.post('/cart', cartItem),
  
  // Get user cart
  getCart: (userId) => api.get(`/cart/${userId}`),
  
  // Update cart item quantity
  updateCartItem: (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }),
  
  // Delete cart item
  deleteCartItem: (id) => api.delete(`/cart/${id}`),
};

// Order API calls
export const orderAPI = {
  // Create new order
  createOrder: (orderData) => api.post('/order', orderData),
  
  // Get user orders
  getUserOrders: (userId) => api.get(`/orders/${userId}`),
};

export default api;
