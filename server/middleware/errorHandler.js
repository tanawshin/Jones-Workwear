/**
 * ============================================
 * ERROR HANDLING MIDDLEWARE
 * Centralized error handling for security
 * ============================================
 */

import { logger } from './logger.js';

/**
 * 404 Not Found Handler
 */
const notFoundHandler = (req, res, next) => {
    logger.warn('404 Not Found', {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip
    });

    res.status(404).json({
        success: false,
        error: 'Resource not found'
    });
};

/**
 * Global Error Handler
 * Catches all unhandled errors and returns safe responses
 */
const errorHandler = (err, req, res, next) => {
    // Log the full error for debugging
    logger.error('Unhandled error', {
        error: err.message,
        stack: err.stack,
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
        body: process.env.NODE_ENV === 'development' ? req.body : '[hidden]'
    });

    // Determine response status
    let statusCode = err.statusCode || err.status || 500;

    // Handle specific error types
    if (err.name === 'ValidationError') {
        statusCode = 400;
    } else if (err.name === 'UnauthorizedError') {
        statusCode = 401;
    } else if (err.code === 'SQLITE_CONSTRAINT') {
        statusCode = 400;
    }

    // Response object
    const response = {
        success: false,
        error: statusCode === 500
            ? 'An internal server error occurred'
            : err.message
    };

    // Add stack trace in development only
    if (process.env.NODE_ENV === 'development') {
        response.stack = err.stack;
        response.details = err.details;
    }

    res.status(statusCode).json(response);
};

/**
 * Async error wrapper
 * Catches errors in async route handlers
 */
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export { notFoundHandler, errorHandler, asyncHandler };
