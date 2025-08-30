const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blogs');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Set MongoDB connection status
app.locals.mongoConnected = false;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-domain.vercel.app'] 
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'VibeHack Blog API is running',
    mongoConnected: app.locals.mongoConnected
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Connect to MongoDB
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('username:password')) {
      console.log('⚠️  MongoDB URI not configured. Please set up your MONGO_URI in server/.env');
      console.log('📝 For now, the server will start without database connection');
      console.log('🌐 Frontend will be available at: http://localhost:5173');
      console.log('🔧 Backend API will be available at: http://localhost:5000');
      console.log('');
      console.log('📋 To set up MongoDB:');
      console.log('   1. Go to https://www.mongodb.com/atlas');
      console.log('   2. Create a free account and cluster');
      console.log('   3. Get your connection string');
      console.log('   4. Update server/.env with your MONGO_URI');
      console.log('');
      
      // Start server without database for now
      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT} (without database)`);
        console.log(`📝 API Documentation: http://localhost:${PORT}/api/health`);
      });
      return;
    }
    
    await mongoose.connect(process.env.MONGO_URI);
    app.locals.mongoConnected = true;
    console.log('✅ Connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📝 API Documentation: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    console.log('💡 Please check your MONGO_URI in server/.env file');
    console.log('📝 Server will start with mock data for demonstration');
    
    // Start server without database for now
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} (with mock data)`);
      console.log(`📝 API Documentation: http://localhost:${PORT}/api/health`);
    });
  }
};

connectDB();

module.exports = app; 