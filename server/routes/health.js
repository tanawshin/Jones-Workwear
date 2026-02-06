/**
 * ============================================
 * HEALTH CHECK ROUTES
 * API health monitoring endpoints
 * ============================================
 */

import express from 'express';
import { db } from '../db/init.js';

const router = express.Router();

/**
 * GET /api/health
 * Basic health check
 */
router.get('/', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

/**
 * GET /api/health/detailed
 * Detailed health check (include DB status)
 */
router.get('/detailed', (req, res) => {
    let dbStatus = 'unknown';

    try {
        // Simple query to check DB connection
        const result = db.exec('SELECT 1 as test');
        dbStatus = result ? 'connected' : 'error';
    } catch (error) {
        dbStatus = 'error';
    }

    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        services: {
            database: dbStatus,
            server: 'running'
        },
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
        },
        environment: process.env.NODE_ENV || 'development'
    });
});

export default router;
