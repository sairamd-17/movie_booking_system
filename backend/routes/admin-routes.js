const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { adminOnly } = require('../middleware/admin.middleware');

const adminController = require('../api-function/admin.controller');

// All routes require authentication and admin role
router.use(protect);
router.use(adminOnly);

// Movie Management
router.get('/movies', adminController.getAllMovies);
router.post('/movies', adminController.createMovie);
router.put('/movies/:id', adminController.updateMovie);
router.delete('/movies/:id', adminController.deleteMovie);

// Theatre Management
router.post('/theatres', adminController.createTheatre);
router.put('/theatres/:id', adminController.updateTheatre);
router.delete('/theatres/:id', adminController.deleteTheatre);
router.get('/theatres', adminController.getAllTheatres);

// Screen Management
router.post('/screens', adminController.createScreen);
router.put('/screens/:id', adminController.updateScreen);
router.delete('/screens/:id', adminController.deleteScreen);

// Show Management
router.post('/shows', adminController.createShow);
router.put('/shows/:id', adminController.updateShow);
router.delete('/shows/:id', adminController.deleteShow);
router.get('/shows', adminController.getAllShows);

// Screen Management (additional)
router.get('/screens', adminController.getAllScreens);

// Analytics & Reports
router.get('/analytics', adminController.getAnalytics);
router.get('/bookings', adminController.getAllBookings);
router.get('/users', adminController.getAllUsers);

module.exports = router;
