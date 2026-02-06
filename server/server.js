/**
 * ============================================
 * JONES WORKWEAR - MAIN SERVER
 * Secure Express.js Backend
 * ============================================
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import hpp from 'hpp';
import { config } from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger, requestLogger } from './middleware/logger.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import contactRoutes from './routes/contact.js';
import healthRoutes from './routes/health.js';

// Load environment variables
config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const isProduction = process.env.NODE_ENV === 'production';

// ============================================
// SECURITY MIDDLEWARE
// ============================================

// Set security HTTP headers
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:", "https:"],
            scriptSrc: ["'self'"],
            connectSrc: ["'self'", process.env.CLIENT_URL || "http://localhost:5173", "https://cssentialserver.com"],
        },
    },
    crossOriginEmbedderPolicy: false,
}));

// Enable CORS with specific origin
const corsOptions = {
    origin: isProduction
        ? [process.env.DOMAIN_URL, 'https://cssentialserver.com']
        : ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting to prevent brute force attacks
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: 'Too many requests, please try again later.',
        retryAfter: 15
    },
    handler: (req, res, next, options) => {
        logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
        res.status(options.statusCode).json(options.message);
    }
});
app.use('/api/', limiter);

// Stricter rate limit for contact form submissions
const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 submissions per hour per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: 'Too many contact submissions. Please try again in an hour.',
        retryAfter: 60
    }
});
app.use('/api/contact', contactLimiter);

// Prevent HTTP Parameter Pollution attacks
app.use(hpp());

// Parse JSON bodies with size limit
app.use(express.json({ limit: '10kb' }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Request logging
app.use(requestLogger);

// Trust proxy (if behind nginx/load balancer)
if (isProduction) {
    app.set('trust proxy', 1);
}

// ============================================
// API ROUTES
// ============================================

app.use('/api/health', healthRoutes);
app.use('/api/contact', contactRoutes);

// ============================================
// STATIC FILES (for production)
// ============================================

if (isProduction) {
    // Serve static files from React build
    app.use(express.static(path.join(__dirname, '../client/dist')));

    // Handle React routing, return all requests to React app
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
    });
}

// ============================================
// ERROR HANDLING
// ============================================

// Handle 404
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================

const server = app.listen(PORT, () => {
    logger.info(`🚀 Jones WorkWear Server running on port ${PORT}`);
    logger.info(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info(`🔒 Security features: Helmet, CORS, Rate Limiting, HPP enabled`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        logger.info('Server closed.');
        process.exit(0);
    });
});

process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Rejection:', err);
    server.close(() => {
        process.exit(1);
    });
});

export default app;
