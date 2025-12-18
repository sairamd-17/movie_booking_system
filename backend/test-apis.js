require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db-connect/mongo');
const { errorHandler } = require('./middleware/error.middleware');
const createDefaultAdmin = require('./utils/createAdmin');

const basicRoutes = require('./routes/basic-routes');
const adminRoutes = require('./routes/admin-routes');

const app = express();

// Connect to MongoDB and create default admin
connectDB().then(() => {
  createDefaultAdmin();
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', basicRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
  console.log(`✅ API Base URL: http://localhost:${PORT}/api`);
  console.log(`✅ Admin API: http://localhost:${PORT}/api/admin`);
  console.log('\n🎬 ADMIN SYSTEM - READY');
  console.log('\n📋 Available APIs:');
  console.log('Auth: POST /api/auth/signup, POST /api/auth/login, GET /api/auth/me');
  console.log('Movies: GET /api/movies, GET /api/movies/:id, GET /api/movies/:movieId/shows');
  console.log('Bookings: POST /api/bookings, GET /api/bookings, DELETE /api/bookings/:id');
  console.log('Payments: POST /api/payments/create-intent, POST /api/payments/confirm');
  console.log('Admin: All CRUD operations for movies, theatres, screens, shows');
  console.log('\n🔐 Login Credentials:');
  console.log('👑 Admin: admin@moviebook.com / admin123');
  console.log('👤 User: john@example.com / user123');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received');
  server.close(() => {
    console.log('Process terminated');
  });
});