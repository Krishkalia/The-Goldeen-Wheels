const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Cloudinary config check
require('./config/cloudinary');

const app = express();

// Trust proxy for Render/Vercel
app.set('trust proxy', 1);

// Body parser
app.use(express.json());

// --- TARGETED PROTECTION ---
const rateLimit = require('express-rate-limit');

// Protect Login Route
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    error: 'Too many login attempts from this IP, please try again after 15 minutes'
  }
});

app.use('/api/auth/login', loginLimiter);

// Enable CORS with Production Fallback
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'https://the-goldeen-wheels.vercel.app',
  'https://the-goldeen-wheels-krishkalias-projects.vercel.app'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const isVercel = origin.endsWith('.vercel.app');
    const isCustomDomain = origin.includes('goldenwheelskmr.com');
    const isLocal = origin.includes('localhost');
    
    if (isVercel || isCustomDomain || isLocal || process.env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      console.error(`CORS REJECTED Origin: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Health check route for keep-awake (Must be after CORS)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Heartbeat active' });
});

// Set security headers
app.use(helmet());

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/inquiries', require('./routes/inquiries'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/events', require('./routes/events'));
app.use('/api/team', require('./routes/team'));

// Basic route
app.get('/', (req, res) => {
  res.send('Golden Wheels API is running...');
});

// --- KEEP AWAKE LOGIC (Render Free Tier) ---
const https = require('https');
const BACKEND_URL = process.env.BACKEND_URL;

if (BACKEND_URL) {
  setInterval(() => {
    https.get(`${BACKEND_URL}/api/health`, (res) => {
      console.log(`Self-ping successful: ${res.statusCode}`);
    }).on('error', (err) => {
      console.error(`Self-ping failed: ${err.message}`);
    });
  }, 14 * 60 * 1000); // Ping every 14 minutes
}

// Error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
});
