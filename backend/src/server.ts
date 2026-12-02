import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import { config } from './config/index.js';
import { connectDB } from './config/database.js';
import routes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Trust reverse proxy (Render)
app.set('trust proxy', 1);

// Server port
const PORT = Number(process.env.PORT || config.port || 5000);

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: 'cross-origin',
    },
  })
);

// Allowed frontend origins
const allowedOrigins = [
  config.clientUrl,
  process.env.CLIENT_URL,
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://resume-builder-lake-theta.vercel.app',
]
  .filter(Boolean)
  .map(origin => origin!.replace(/\/+$/, ''));

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        process.env.NODE_ENV !== 'production'
      ) {
        callback(null, true);
      } else {
        console.error(`Blocked CORS origin: ${origin}`);
        callback(new Error('Blocked by CORS policy'));
      }
    },

    credentials: true,

    methods: [
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'OPTIONS',
      'PATCH',
    ],

    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'x-razorpay-signature',
    ],

    optionsSuccessStatus: 204,
  })
);

// Request logging
app.use(
  morgan(
    config.nodeEnv === 'production'
      ? 'combined'
      : 'dev'
  )
);

// Body parsers
app.use(express.json({ limit: '15mb' }));

app.use(
  express.urlencoded({
    extended: true,
    limit: '15mb',
  })
);

app.use(cookieParser());

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CraftCV API is running successfully',
    service: 'CraftCV SaaS API',
    version: '1.0.0',
    health: '/api/health',
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'CraftCV SaaS API',
    version: '1.0.0',
    environment: config.nodeEnv,
    pricing: '₹9 per resume download',
  });
});

// API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,

  message: {
    success: false,
    message:
      'Too many requests from this IP address. Please try again later.',
  },

  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiter
app.use('/api', apiLimiter);

// Mount API routes
app.use('/api', routes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// Centralized error handler
app.use(errorHandler);

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, '0.0.0.0', () => {
      console.log('========================================');
      console.log('CraftCV API Server Started Successfully');
      console.log(`Port: ${PORT}`);
      console.log(`Environment: ${config.nodeEnv}`);
      console.log(`Health Check: /api/health`);
      console.log(`Frontend: ${config.clientUrl}`);
      console.log(
        `Pricing: ₹${config.resumeDownloadPriceINR} (INR)`
      );
      console.log('========================================');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start application
startServer();

export default app;