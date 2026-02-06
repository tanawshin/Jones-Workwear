/**
 * ============================================
 * CONTACT ROUTES
 * Secure API endpoints for contact form
 * ============================================
 */

import express from 'express';
import { body, validationResult } from 'express-validator';
import { dbOperations } from '../db/init.js';
import { logger } from '../middleware/logger.js';
import { sanitizeInput } from '../middleware/sanitize.js';

const router = express.Router();

// ============================================
// VALIDATION RULES
// ============================================

const contactValidation = [
    body('firstName')
        .trim()
        .notEmpty().withMessage('First name is required')
        .isLength({ max: 50 }).withMessage('First name must be less than 50 characters')
        .matches(/^[a-zA-Z\s\-']+$/).withMessage('First name contains invalid characters'),

    body('lastName')
        .trim()
        .notEmpty().withMessage('Last name is required')
        .isLength({ max: 50 }).withMessage('Last name must be less than 50 characters')
        .matches(/^[a-zA-Z\s\-']+$/).withMessage('Last name contains invalid characters'),

    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email address')
        .normalizeEmail()
        .isLength({ max: 100 }).withMessage('Email must be less than 100 characters'),

    body('phone')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ max: 20 }).withMessage('Phone number must be less than 20 characters')
        .matches(/^[\d\s\+\-\(\)]+$/).withMessage('Phone number contains invalid characters'),

    body('company')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ max: 100 }).withMessage('Company name must be less than 100 characters'),

    body('inquiryType')
        .optional({ checkFalsy: true })
        .trim()
        .isIn(['', 'quote', 'product', 'bulk', 'custom', 'support', 'other'])
        .withMessage('Invalid inquiry type'),

    body('message')
        .trim()
        .notEmpty().withMessage('Message is required')
        .isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters')
];

// ============================================
// POST /api/contact - Submit contact form
// ============================================

router.post('/', sanitizeInput, contactValidation, async (req, res) => {
    try {
        // Check validation results
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            logger.warn('Contact form validation failed', {
                ip: req.ip,
                errors: errors.array()
            });
            return res.status(400).json({
                success: false,
                error: 'Validation failed',
                details: errors.array().map(err => ({
                    field: err.path,
                    message: err.msg
                }))
            });
        }

        const { firstName, lastName, email, phone, company, inquiryType, message } = req.body;
        const ipAddress = req.ip || req.connection.remoteAddress;
        const userAgent = req.get('User-Agent');

        // ============================================
        // SPAM DETECTION
        // ============================================

        // Check for too many submissions from same email
        const emailSubmissions = dbOperations.countRecentByEmail(email);
        if (emailSubmissions >= 3) {
            logger.warn('Spam detected: Too many submissions from email', {
                email,
                ip: ipAddress,
                count: emailSubmissions
            });
            return res.status(429).json({
                success: false,
                error: 'Too many submissions from this email address. Please try again later.'
            });
        }

        // Check for too many submissions from same IP
        const ipSubmissions = dbOperations.countRecentByIP(ipAddress);
        if (ipSubmissions >= 5) {
            logger.warn('Spam detected: Too many submissions from IP', {
                ip: ipAddress,
                count: ipSubmissions
            });
            return res.status(429).json({
                success: false,
                error: 'Too many submissions from your network. Please try again later.'
            });
        }

        // ============================================
        // HONEYPOT CHECK (if implemented on frontend)
        // ============================================

        if (req.body.website || req.body.honeypot) {
            logger.warn('Honeypot triggered', { ip: ipAddress });
            // Silently fail (don't let bots know they were caught)
            return res.status(200).json({
                success: true,
                message: 'Thank you for your message!'
            });
        }

        // ============================================
        // INSERT INTO DATABASE
        // ============================================

        const result = dbOperations.insertContact({
            firstName,
            lastName,
            email,
            phone,
            company,
            inquiryType,
            message,
            ipAddress,
            userAgent
        });

        // Log the submission
        logger.info('New contact form submission', {
            id: result.lastInsertRowid,
            email,
            inquiryType,
            ip: ipAddress
        });

        // Log audit
        dbOperations.logAudit({
            action: 'CREATE',
            tableName: 'contacts',
            recordId: result.lastInsertRowid,
            newValue: { firstName, lastName, email, inquiryType },
            performedBy: 'visitor',
            ipAddress
        });

        // Success response
        res.status(201).json({
            success: true,
            message: 'Thank you for contacting us! We will get back to you within 24 hours.',
            reference: `JW-${result.lastInsertRowid}`
        });

    } catch (error) {
        logger.error('Contact form submission error', {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });

        res.status(500).json({
            success: false,
            error: 'An error occurred while processing your request. Please try again later.'
        });
    }
});

// ============================================
// GET /api/contact/status/:reference
// Check submission status (optional feature)
// ============================================

router.get('/status/:reference', (req, res) => {
    try {
        const { reference } = req.params;

        // Extract ID from reference (e.g., "JW-123" -> 123)
        const match = reference.match(/^JW-(\d+)$/);
        if (!match) {
            return res.status(400).json({
                success: false,
                error: 'Invalid reference format'
            });
        }

        const id = parseInt(match[1], 10);
        const contact = dbOperations.getContactById(id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                error: 'Submission not found'
            });
        }

        // Return limited info for privacy
        res.json({
            success: true,
            status: contact.status,
            submittedAt: contact.created_at
        });

    } catch (error) {
        logger.error('Status check error', { error: error.message });
        res.status(500).json({
            success: false,
            error: 'An error occurred'
        });
    }
});

export default router;
