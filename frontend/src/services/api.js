import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Add auth token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Movies
export const getMovies = (params) => API.get('/movies', { params });
export const getMovieById = (id) => API.get(`/movies/${id}`);
export const getMovieShows = (movieId, params) => API.get(`/movies/${movieId}/shows`, { params });
export const getShowById = (showId) => API.get(`/shows/${showId}`);

// Bookings
export const createBooking = (data) => API.post('/bookings', data);
export const confirmBooking = (bookingId) => API.post(`/bookings/${bookingId}/confirm`);
export const getUserBookings = () => API.get('/bookings');
export const cancelBooking = (id) => API.delete(`/bookings/${id}`);

// Payments
export const createPaymentIntent = (data) => API.post('/payments/create-intent', data);
export const confirmPayment = (data) => API.post('/payments/confirm', data);
export const simulatePayment = (data) => API.post('/payments/simulate', data);

// Admin
export const getAdminMovies = () => API.get('/admin/movies');
export const createMovie = (data) => API.post('/admin/movies', data);
export const updateMovie = (id, data) => API.put(`/admin/movies/${id}`, data);
export const deleteMovie = (id) => API.delete(`/admin/movies/${id}`);

export const createTheatre = (data) => API.post('/admin/theatres', data);
export const updateTheatre = (id, data) => API.put(`/admin/theatres/${id}`, data);
export const deleteTheatre = (id) => API.delete(`/admin/theatres/${id}`);
export const getAllTheatres = () => API.get('/admin/theatres');

export const createScreen = (data) => API.post('/admin/screens', data);
export const getAllScreens = () => API.get('/admin/screens');
export const updateScreen = (id, data) => API.put(`/admin/screens/${id}`, data);
export const deleteScreen = (id) => API.delete(`/admin/screens/${id}`);

export const createShow = (data) => API.post('/admin/shows', data);
export const getAllShows = () => API.get('/admin/shows');
export const updateShow = (id, data) => API.put(`/admin/shows/${id}`, data);
export const deleteShow = (id) => API.delete(`/admin/shows/${id}`);

export const getAnalytics = () => API.get('/admin/analytics');
export const getAllBookings = () => API.get('/admin/bookings');
export const getAllUsers = () => API.get('/admin/users');

export default API;
