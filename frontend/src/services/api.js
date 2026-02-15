import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const getCsrfToken = () => {
  const match = document.cookie.match(/csrftoken=([^;]+)/);
  return match ? match[1] : '';
};

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (['post', 'put', 'patch', 'delete'].includes(config.method)) {
    config.headers['X-CSRFToken'] = getCsrfToken();
  }
  return config;
});

// Products
export const getProducts = (params) => api.get('/products/', { params });
export const getProduct = (slug) => api.get(`/products/${slug}/`);
export const getFeaturedProducts = () => api.get('/products/featured/');
export const getNewArrivals = () => api.get('/products/new_arrivals/');

// Categories
export const getCategories = () => api.get('/products/categories/');
export const getCategory = (slug) => api.get(`/products/categories/${slug}/`);

// Brands
export const getBrands = () => api.get('/products/brands/');
export const getBrand = (slug) => api.get(`/products/brands/${slug}/`);

// Reviews
export const getReviews = (productId) => api.get('/products/reviews/', { params: { product: productId } });
export const createReview = (data) => api.post('/products/reviews/', data);

// Auth
export const register = (data) => api.post('/users/register/', data);
export const login = (data) => api.post('/users/login/', data);
export const logout = () => api.post('/users/logout/');
export const getCurrentUser = () => api.get('/users/current/');

// Profile
export const updateProfile = (data) => api.patch('/users/profile/', data);

// Wishlist
export const getWishlist = () => api.get('/users/wishlist/');
export const toggleWishlist = (productId) => api.post('/users/wishlist/toggle/', { product_id: productId });

// Cart
export const getCart = () => api.get('/orders/cart/current/');
export const addToCart = (productId, quantity = 1) => api.post('/orders/cart/add_item/', { product_id: productId, quantity });
export const updateCartItem = (itemId, quantity) => api.post('/orders/cart/update_item/', { item_id: itemId, quantity });
export const removeFromCart = (itemId) => api.post('/orders/cart/remove_item/', { item_id: itemId });
export const clearCart = () => api.post('/orders/cart/clear/');

// Orders
export const getOrders = () => api.get('/orders/orders/');
export const getOrder = (id) => api.get(`/orders/orders/${id}/`);
export const createOrder = (data) => api.post('/orders/orders/', data);

export default api;
