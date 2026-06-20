const express = require('express');
const config = require('./config/config');
const { connectDB } = require('./config/db');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Serve frontend files
app.use(express.static('public'));

// Basic health check route
app.get('/api', (req, res) => {
  res.status(200).json({ message: 'E-Commerce Management API is running' });
});

// User routes
const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

// Product routes
const productRoutes = require('./routes/productRoutes');
app.use('/products', productRoutes);

// Order routes
const orderRoutes = require('./routes/orderRoutes');
app.use('/orders', orderRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
