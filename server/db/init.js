/**
 * ============================================
 * DATABASE INITIALIZATION
 * SQL.js with Prepared Statements for Security
 * ============================================
 */

import initSqlJs from 'sql.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { config } from 'dotenv';

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, 'database.sqlite');

// Ensure db directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

let db = null;
let SQL = null;

// Initialize database
async function initializeDatabase() {
    console.log('🗄️  Initializing database...');

    // Initialize SQL.js
    SQL = await initSqlJs();

    // Try to load existing database
    try {
        if (fs.existsSync(dbPath)) {
            const buffer = fs.readFileSync(dbPath);
            db = new SQL.Database(buffer);
            console.log('📂 Loaded existing database');
        } else {
            db = new SQL.Database();
            console.log('📂 Created new database');
        }
    } catch (error) {
        console.log('📂 Creating fresh database');
        db = new SQL.Database();
    }

    // Create tables
    db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            company TEXT,
            inquiry_type TEXT,
            message TEXT NOT NULL,
            ip_address TEXT,
            user_agent TEXT,
            status TEXT DEFAULT 'new',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS audit_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            action TEXT NOT NULL,
            table_name TEXT NOT NULL,
            record_id INTEGER,
            old_value TEXT,
            new_value TEXT,
            performed_by TEXT,
            ip_address TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Save database
    saveDatabase();

    console.log('✅ Database initialized successfully!');
    console.log(`📍 Database location: ${dbPath}`);

    return db;
}

// Save database to file
function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(dbPath, buffer);
    }
}

// Database operations (SQL injection safe with parameterized queries)
const dbOperations = {
    /**
     * Insert a new contact submission
     */
    insertContact(contact) {
        const stmt = db.prepare(`
            INSERT INTO contacts (first_name, last_name, email, phone, company, inquiry_type, message, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        stmt.run([
            contact.firstName,
            contact.lastName,
            contact.email,
            contact.phone || null,
            contact.company || null,
            contact.inquiryType || '',
            contact.message,
            contact.ipAddress || null,
            contact.userAgent || null
        ]);
        stmt.free();

        // Get last insert ID
        const result = db.exec('SELECT last_insert_rowid() as id');
        const lastId = result[0]?.values[0]?.[0] || 0;

        saveDatabase();

        return { lastInsertRowid: lastId };
    },

    /**
     * Get contact by ID
     */
    getContactById(id) {
        const stmt = db.prepare('SELECT * FROM contacts WHERE id = ?');
        stmt.bind([id]);
        if (stmt.step()) {
            const row = stmt.getAsObject();
            stmt.free();
            return row;
        }
        stmt.free();
        return null;
    },

    /**
     * Get all contacts with pagination
     */
    getAllContacts(limit = 50, offset = 0) {
        const result = db.exec(`SELECT * FROM contacts ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`);
        return result[0]?.values || [];
    },

    /**
     * Count recent submissions by email (spam detection)
     */
    countRecentByEmail(email) {
        const stmt = db.prepare(`
            SELECT COUNT(*) as count FROM contacts 
            WHERE email = ? AND created_at > datetime('now', '-1 hour')
        `);
        stmt.bind([email]);
        if (stmt.step()) {
            const row = stmt.getAsObject();
            stmt.free();
            return row.count || 0;
        }
        stmt.free();
        return 0;
    },

    /**
     * Count recent submissions by IP (spam detection)
     */
    countRecentByIP(ip) {
        const stmt = db.prepare(`
            SELECT COUNT(*) as count FROM contacts 
            WHERE ip_address = ? AND created_at > datetime('now', '-1 hour')
        `);
        stmt.bind([ip]);
        if (stmt.step()) {
            const row = stmt.getAsObject();
            stmt.free();
            return row.count || 0;
        }
        stmt.free();
        return 0;
    },

    /**
     * Log an audit event
     */
    logAudit(audit) {
        const stmt = db.prepare(`
            INSERT INTO audit_log (action, table_name, record_id, old_value, new_value, performed_by, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        stmt.run([
            audit.action,
            audit.tableName,
            audit.recordId || null,
            audit.oldValue ? JSON.stringify(audit.oldValue) : null,
            audit.newValue ? JSON.stringify(audit.newValue) : null,
            audit.performedBy || 'system',
            audit.ipAddress || null
        ]);
        stmt.free();
        saveDatabase();
    }
};

// Initialize on import
await initializeDatabase();

export { db, dbOperations, saveDatabase };
export default db;
