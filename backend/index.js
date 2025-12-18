require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db-connect/mongo');
const { errorHandler } = require('./middleware/error.middleware');

const basicRoutes = require('./routes/basic-routes');
const adminRoutes = require('./routes/admin-routes');

const app = express();

// Connect to MongoDB
connectDB();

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
