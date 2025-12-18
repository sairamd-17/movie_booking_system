const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');

const authController = require('../api-function/auth.controller');
const movieController = require('../api-function/movie.controller');
const bookingController = require('../api-function/booking.controller');
const paymentController = require('../api-function/payment.controller');

// Auth Routes
router.post('/auth/signup', authController.signup);
router.post('/auth/login', authController.login);
router.get('/auth/me', protect, authController.getMe);

// Movie Routes
router.get('/movies', movieController.getAllMovies);
router.get('/movies/:id', movieController.getMovieById);
router.get('/movies/:movieId/shows', movieController.getMovieShows);
router.get('/shows/:showId', movieController.getShowById);

// Payment Routes
router.post('/payment/create-order', protect, paymentController.createOrder);
router.post('/payment/verify', protect, paymentController.verifyPayment);

// Booking Routes
router.post('/bookings', protect, bookingController.createBooking);
router.post('/bookings/:bookingId/confirm', protect, bookingController.confirmBooking);
router.get('/bookings', protect, bookingController.getUserBookings);
router.delete('/bookings/:id', protect, bookingController.cancelBooking);
router.post('/booking/verify-qr', bookingController.verifyQR);

module.exports = router;
