/**
 * ============================================
 * INPUT SANITIZATION MIDDLEWARE
 * XSS and injection protection
 * ============================================
 */

/**
 * Sanitize string input
 * Removes potentially dangerous characters
 * @param {string} input - Input string to sanitize
 * @returns {string} - Sanitized string
 */
function sanitizeString(input) {
    if (typeof input !== 'string') return input;

    return input
        // Remove null bytes
        .replace(/\0/g, '')
        // Encode HTML entities to prevent XSS
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        // Remove potential SQL injection patterns
        .replace(/--/g, '')
        .replace(/;/g, '&#59;')
        // Trim whitespace
        .trim();
}

/**
 * Recursively sanitize object values
 * @param {Object} obj - Object to sanitize
 * @returns {Object} - Sanitized object
 */
function sanitizeObject(obj) {
    if (obj === null || obj === undefined) return obj;

    if (Array.isArray(obj)) {
        return obj.map(item => sanitizeObject(item));
    }

    if (typeof obj === 'object') {
        const sanitized = {};
        for (const [key, value] of Object.entries(obj)) {
            // Skip prototype properties
            if (!obj.hasOwnProperty(key)) continue;

            // Sanitize key names too
            const sanitizedKey = sanitizeString(key);
            sanitized[sanitizedKey] = sanitizeObject(value);
        }
        return sanitized;
    }

    if (typeof obj === 'string') {
        return sanitizeString(obj);
    }

    return obj;
}

/**
 * Sanitization middleware
 * Applied to all incoming requests
 */
const sanitizeInput = (req, res, next) => {
    // Sanitize body
    if (req.body) {
        req.body = sanitizeObject(req.body);
    }

    // Sanitize query parameters
    if (req.query) {
        req.query = sanitizeObject(req.query);
    }

    // Sanitize URL parameters
    if (req.params) {
        req.params = sanitizeObject(req.params);
    }

    next();
};

/**
 * Additional email-specific sanitization
 * @param {string} email - Email to sanitize
 * @returns {string} - Sanitized email
 */
function sanitizeEmail(email) {
    if (typeof email !== 'string') return '';

    return email
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9@._+-]/g, '');
}

/**
 * Sanitize phone number
 * @param {string} phone - Phone to sanitize
 * @returns {string} - Sanitized phone
 */
function sanitizePhone(phone) {
    if (typeof phone !== 'string') return '';

    return phone
        .replace(/[^0-9+\-\s()]/g, '')
        .trim();
}

export { sanitizeInput, sanitizeString, sanitizeObject, sanitizeEmail, sanitizePhone };
