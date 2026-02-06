# Deployment Guide

Complete guide for deploying Jones WorkWear to production.

## Pre-Deployment Checklist

- [ ] Domain purchased and DNS configured
- [ ] SSL certificate ready (or use Let's Encrypt)
- [ ] VPS or hosting server provisioned
- [ ] All placeholder values updated (see CONFIGURATION.md)
- [ ] Strong JWT_SECRET generated

## Build for Production

### 1. Build Frontend

```bash
cd client
npm run build
```

This creates `client/dist/` with optimized static files.

### 2. Configure Backend for Production

Edit `server/.env`:
```env
NODE_ENV=production
PORT=3001
DOMAIN_URL=https://www.yourdomain.com
CLIENT_URL=https://www.yourdomain.com
JWT_SECRET=your-generated-64-char-secret
```

Generate JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Deployment Options

### Option 1: VPS (DigitalOcean, Linode, AWS EC2)

#### Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
```

#### Deploy Application

```bash
# Clone/upload project to /var/www/jonesworkwear
cd /var/www/jonesworkwear

# Install dependencies
cd server && npm install --production
cd ../client && npm install && npm run build

# Start with PM2
cd ../server
pm2 start server.js --name "jonesworkwear-api"
pm2 save
pm2 startup
```

#### Nginx Configuration

Create `/etc/nginx/sites-available/jonesworkwear`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:50m;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_prefer_server_ciphers off;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    # Static files (React build)
    location / {
        root /var/www/jonesworkwear/client/dist;
        try_files $uri $uri/ /index.html;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # API proxy
    location /api {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 60s;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/jonesworkwear /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Option 2: Platform as a Service (Railway, Render, Fly.io)

#### Railway

1. Connect GitHub repository
2. Add environment variables in dashboard
3. Deploy automatically on push

#### Render

1. Create Web Service for backend
2. Create Static Site for frontend
3. Configure environment variables
4. Enable auto-deploy

### Option 3: Docker (Advanced)

Create `Dockerfile` in project root:

```dockerfile
FROM node:20-alpine

WORKDIR /app

# Build frontend
COPY client/package*.json ./client/
RUN cd client && npm install
COPY client/ ./client/
RUN cd client && npm run build

# Setup backend
COPY server/package*.json ./server/
RUN cd server && npm install --production
COPY server/ ./server/

# Move frontend build to server
RUN mv client/dist server/public

WORKDIR /app/server
EXPOSE 3001

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t jonesworkwear .
docker run -d -p 3001:3001 --env-file .env jonesworkwear
```

## Post-Deployment

### 1. Verify Everything Works

- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Contact form submits
- [ ] SSL certificate is valid
- [ ] Mobile responsive

### 2. Setup Monitoring

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs jonesworkwear-api

# Monitor resources
pm2 monit
```

### 3. Setup Backups

Database backup script:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
cp /var/www/jonesworkwear/server/db/database.sqlite /backup/database_$DATE.sqlite
```

Add to crontab:
```bash
0 2 * * * /path/to/backup.sh
```

### 4. Setup robots.txt

Create `client/dist/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

### 5. Generate Sitemap

Create `client/dist/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## Troubleshooting

### 502 Bad Gateway
- Check if Node.js server is running: `pm2 status`
- Check logs: `pm2 logs`
- Restart: `pm2 restart jonesworkwear-api`

### SSL Certificate Issues
- Renew certificate: `sudo certbot renew`
- Check certificate: `sudo certbot certificates`

### Database Issues
- Check file permissions: `ls -la server/db/`
- Check disk space: `df -h`

### Memory Issues
- Check memory: `free -m`
- Restart PM2: `pm2 restart all`

---

For detailed configuration, see [CONFIGURATION.md](./CONFIGURATION.md).
