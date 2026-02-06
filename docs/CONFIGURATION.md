# Configuration Guide

This document explains all configurable options in the Jones WorkWear website.

## 🌐 Domain Configuration

### Files to Update

Once you have purchased your domain, update these files:

### 1. Frontend HTML (`client/public/index.html`)

```html
<!-- Line 29: Canonical URL -->
<link rel="canonical" href="https://www.your-actual-domain.com">

<!-- Lines 20-21: Open Graph -->
<meta property="og:url" content="https://www.your-actual-domain.com">

<!-- Line 44: Structured Data URL -->
"url": "https://www.your-actual-domain.com",
"logo": "https://www.your-actual-domain.com/images/logo.png",

<!-- Lines 48-49: Contact info in structured data -->
"telephone": "+1-YOUR-PHONE-NUMBER",
"email": "contact@your-actual-domain.com"
```

### 2. Frontend React (`client/src/App.jsx`)

```javascript
// Line 10: API URL (for production)
const API_BASE_URL = 'https://www.your-actual-domain.com/api';
```

### 3. Backend Environment (`server/.env`)

```env
DOMAIN_URL=https://www.your-actual-domain.com
CLIENT_URL=https://www.your-actual-domain.com
```

---

## 📱 Social Media Links

Update social media URLs in `client/src/App.jsx`:

```javascript
// In the Contact component (around line 450)
const socialLinks = {
    facebook: 'https://www.facebook.com/your-page',
    twitter: 'https://www.twitter.com/your-handle',
    linkedin: 'https://www.linkedin.com/company/your-company',
    instagram: 'https://www.instagram.com/your-handle'
};
```

Also update in `client/public/index.html` (structured data):
```javascript
"sameAs": [
    "https://www.facebook.com/your-page",
    "https://www.twitter.com/your-handle",
    "https://www.linkedin.com/company/your-company",
    "https://www.instagram.com/your-handle"
]
```

---

## 📍 Contact Information

### In React App (`client/src/App.jsx`)

Find the Contact component and update:

```javascript
// Phone Number (around line 470)
<p>+1 (555) 123-4567</p>

// Email (around line 480)
<p>contact@your-domain.com</p>

// Address (around line 490)
<p>123 Your Street Address<br />City, State ZIP</p>

// Business Hours (around line 500)
<p>Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 2:00 PM</p>
```

---

## 🏢 Google Business Profile

1. **Create Profile**: Go to https://business.google.com
2. **Add to Website**: Update the footer link in `App.jsx`:

```javascript
// In Footer component
<a href="https://g.co/kgs/your-profile-id" target="_blank">
    Find Us on Google
</a>
```

3. **Structured Data**: Already configured in `index.html`

---

## 🔐 Server Configuration

### Environment Variables (`.env`)

Copy `.env.example` to `.env` and configure:

```env
# Server
NODE_ENV=production           # or 'development'
PORT=3001                     # API server port

# Domain
DOMAIN_URL=https://www.your-domain.com
CLIENT_URL=https://www.your-domain.com

# Database
DATABASE_PATH=./db/database.sqlite

# Security - GENERATE A NEW SECRET!
# Run: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your-64-character-random-hex-string

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000   # 15 minutes in ms
RATE_LIMIT_MAX_REQUESTS=100   # requests per window

# Email (for contact notifications - optional)
SMTP_HOST=smtp.your-email-provider.com
SMTP_PORT=587
SMTP_USER=contact@your-domain.com
SMTP_PASSWORD=your-email-password
ADMIN_EMAIL=admin@your-domain.com

# reCAPTCHA (optional)
RECAPTCHA_SITE_KEY=your-site-key
RECAPTCHA_SECRET_KEY=your-secret-key
```

---

## 🎨 Styling Customization

### Color Palette (`client/public/styles/main.css`)

The navy blue palette is defined in CSS custom properties:

```css
:root {
    /* Primary Navy Colors - Customize here */
    --navy-900: #0a1628;  /* Darkest */
    --navy-800: #0f2240;
    --navy-700: #142d52;
    --navy-600: #1a3a68;
    --navy-500: #1e4d8c;  /* Primary */
    --navy-400: #2563a8;
    --navy-300: #3b82c4;
    --navy-200: #60a5e8;
    --navy-100: #93c5fd;
    --navy-50: #dbeafe;   /* Lightest */
}
```

### Fonts

Currently using Google Fonts:
- **Display**: Outfit (headings)
- **Body**: Inter (text)

To change fonts, update in:
1. `client/public/index.html` - Google Fonts link
2. `client/public/styles/main.css` - font-family variables

---

## 📊 SEO Configuration

### Meta Tags (`client/public/index.html`)

```html
<title>Your Company | Main Keyword | Secondary Keyword</title>
<meta name="description" content="Your 150-160 character description...">
<meta name="keywords" content="keyword1, keyword2, keyword3">
```

### Open Graph (Social Sharing)

```html
<meta property="og:title" content="Your Share Title">
<meta property="og:description" content="Your share description">
<meta property="og:image" content="https://your-domain.com/images/og-image.jpg">
```

### Twitter Card

```html
<meta name="twitter:title" content="Your Twitter Title">
<meta name="twitter:description" content="Your twitter description">
<meta name="twitter:image" content="https://your-domain.com/images/twitter-card.jpg">
```

---

## 📧 Email Notifications (Future Feature)

To enable email notifications when someone submits the contact form:

1. Configure SMTP in `.env`
2. Install nodemailer: `npm install nodemailer`
3. Add email sending to `server/routes/contact.js`

Basic template:
```javascript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

// After successful form submission:
await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.ADMIN_EMAIL,
    subject: `New Contact: ${inquiryType}`,
    text: `New message from ${firstName} ${lastName}...`
});
```

---

## 🔄 Rate Limiting

Adjust in `server/server.js`:

```javascript
// General API rate limit
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 100                    // requests per window
});

// Contact form rate limit (stricter)
const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,  // 1 hour
    max: 5                      // submissions per hour
});
```

---

Need more help? Check the main README.md or contact your developer.
