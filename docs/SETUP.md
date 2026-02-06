# Setup Instructions

Complete guide to setting up the Jones WorkWear website for development and production.

## Prerequisites

- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher (comes with Node.js)
- **Git**: For version control (optional)

## Development Setup

### Step 1: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Step 2: Configure Environment

1. Copy the example environment file:
```bash
cd server
cp .env.example .env
```

2. Edit `.env` with your settings (for development, defaults work fine)

### Step 3: Initialize Database

```bash
cd server
npm run init-db
```

This creates the SQLite database with all tables.

### Step 4: Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Step 5: Access the Website

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## Testing the Contact Form

1. Fill out the form on the website
2. Check the backend console for submission logs
3. Verify in database:
```bash
sqlite3 server/db/database.sqlite "SELECT * FROM contacts;"
```

## Common Development Issues

### Port Already in Use

```bash
# Find process using port 3001
lsof -i :3001
# Kill process
kill -9 <PID>
```

### Database Errors

```bash
# Reset database
rm server/db/database.sqlite
npm run init-db
```

### CORS Errors

Make sure the frontend is running on http://localhost:5173 (configured in CORS whitelist)

## Folder Permissions

Ensure the server can write to:
- `server/db/` (database)
- `server/logs/` (log files in production)

```bash
chmod 755 server/db
chmod 755 server/logs
```

---

## Production Setup

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment instructions.
