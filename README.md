# ============================================
# JONES WORKWEAR - PPE WEBSITE
# Complete Full-Stack Website Solution
# ============================================

A professional, secure, and beautifully designed website for Jones WorkWear, a Personal Protective Equipment (PPE) supplier.

## 🚀 Features

### Frontend (React)
- **Modern Design**: Navy blue, black, and white color scheme
- **Responsive**: Works on all devices (mobile, tablet, desktop)
- **Dynamic Animations**: Smooth transitions, hover effects, floating orbs
- **Glassmorphism**: Modern glass-effect UI components
- **SEO Optimized**: Meta tags, structured data, semantic HTML
- **Contact Form**: Full validation, real-time feedback
- **Social Media Ready**: Facebook, Twitter, LinkedIn, Instagram links

### Backend (Node.js/Express)
- **Secure API**: Helmet, CORS, rate limiting, HPP protection
- **SQL Database**: SQLite with prepared statements (SQL injection proof)
- **Input Validation**: express-validator with comprehensive rules
- **XSS Protection**: Input sanitization middleware
- **Spam Detection**: IP and email-based rate limiting
- **Audit Logging**: Complete activity tracking
- **Health Monitoring**: API health check endpoints

## 📁 Project Structure

```
JonesWorkWear/
├── client/                     # React Frontend
│   ├── public/
│   │   ├── index.html          # Main HTML with SEO meta tags
│   │   ├── favicon.svg         # SVG favicon
│   │   └── styles/
│   │       └── main.css        # Complete CSS design system
│   ├── src/
│   │   └── App.jsx             # React components
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Node.js Backend
│   ├── server.js               # Main Express server
│   ├── package.json
│   ├── .env.example            # Environment template
│   ├── db/
│   │   └── init.js             # SQLite database setup
│   ├── routes/
│   │   ├── contact.js          # Contact form API
│   │   └── health.js           # Health check endpoints
│   └── middleware/
│       ├── logger.js           # Winston logging
│       ├── errorHandler.js     # Error handling
│       └── sanitize.js         # Input sanitization
│
└── docs/
    ├── SETUP.md                # Setup instructions
    ├── DEPLOYMENT.md           # Deployment guide
    └── CONFIGURATION.md        # Configuration guide
```

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone/Download the project**

2. **Setup Backend:**
```bash
cd server
cp .env.example .env
npm install
npm run init-db
npm start
```

3. **Setup Frontend:**
```bash
cd client
npm install
npm run dev
```

4. **Access the website:**
- Frontend: http://localhost:5173
- API: http://localhost:3001

## 🔧 Configuration Required

### Domain & Links (Update these files)

1. **`client/public/index.html`**:
   - Line 29: Update `<link rel="canonical" href="https://www.yourdomain.com">`
   - Lines 20-21: Update Open Graph URL
   - Lines 43-49: Update structured data (organization info)

2. **`client/src/App.jsx`**:
   - Line 10: Update `API_BASE_URL` for production
   - Contact section: Update phone, email, address
   - Social links: Update Facebook, Twitter, LinkedIn, Instagram URLs

3. **`server/.env`**:
   - `DOMAIN_URL`: Your production domain
   - `SMTP_*`: Email settings for notifications
   - `JWT_SECRET`: Generate a secure random string

### Social Media Integration

Update these placeholders in the code:
- Facebook: `https://www.facebook.com/jonesworkwear`
- Twitter: `https://www.twitter.com/jonesworkwear`
- LinkedIn: `https://www.linkedin.com/company/jonesworkwear`
- Instagram: `https://www.instagram.com/jonesworkwear`

### Google Business Profile

1. Create a Google Business Profile at: https://business.google.com
2. Add the profile link to the footer in `App.jsx`
3. Update the structured data in `index.html`

## 🔒 Security Features

### API Security
- **Helmet**: Sets secure HTTP headers
- **CORS**: Restricts cross-origin requests
- **Rate Limiting**: 100 requests/15min general, 5 contact submissions/hour
- **HPP**: HTTP Parameter Pollution prevention
- **Input Validation**: Comprehensive validation on all inputs
- **Input Sanitization**: XSS and injection protection

### Database Security
- **Prepared Statements**: All queries use parameterized statements
- **Input Constraints**: Database-level validation
- **Audit Logging**: All actions are logged
- **WAL Mode**: Better concurrency and crash recovery

### Contact Form Security
- Email submission rate limiting (3/hour)
- IP-based rate limiting (5/hour)
- Honeypot field support
- Input length limits
- Character validation

## 📱 SEO Checklist

- [x] Semantic HTML5 structure
- [x] Descriptive title tags
- [x] Meta descriptions
- [x] Open Graph tags (Facebook)
- [x] Twitter Card tags
- [x] Canonical URLs
- [x] Structured data (JSON-LD)
- [x] Mobile responsive
- [x] Fast loading (optimized CSS)
- [ ] SSL certificate (configure on server)
- [ ] robots.txt (add for production)
- [ ] sitemap.xml (generate for production)

## 🚀 Deployment

### Production Checklist

1. **Environment Variables:**
   - Set `NODE_ENV=production`
   - Configure real SMTP settings
   - Generate secure JWT_SECRET
   - Set correct `DOMAIN_URL`

2. **Build Frontend:**
```bash
cd client
npm run build
```

3. **Server Configuration:**
   - Use PM2 or similar process manager
   - Configure Nginx reverse proxy
   - Setup SSL certificate (Let's Encrypt)
   - Enable HTTP/2

4. **Database:**
   - Backup SQLite file regularly
   - Consider PostgreSQL for high traffic

### Example Nginx Config

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📞 Contact Information Placeholders

Update these in the code:
- Phone: `+1 (XXX) XXX-XXXX`
- Email: `contact@yourdomain.com`
- Address: `123 Industrial Park Drive, City, State ZIP`

## 📄 License

© 2024 Jones WorkWear. All rights reserved.

---

**Need help?** Contact your web developer or refer to the docs/ folder for detailed guides.
