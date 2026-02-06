import { useState, useEffect } from 'react';

// ============================================
// API & AD CONFIGURATION
// ============================================
const API_BASE_URL = '/api';
const AD_LINK = 'https://lakelandpost.co.uk/';

// ============================================
// AD BANNER COMPONENT
// ============================================
function AdBanner({ position = 'horizontal' }) {
    return (
        <a href={AD_LINK} target="_blank" rel="noopener noreferrer" className={`ad-banner ad-banner-${position}`}>
            <div className="ad-content">
                <span className="ad-label">SPONSORED</span>
                <div className="ad-text">
                    <strong>Lakeland Post</strong>
                    <span>Your Local News Source</span>
                </div>
                <span className="ad-cta">Visit Now →</span>
            </div>
        </a>
    );
}

// ============================================
// ICONS COMPONENT
// ============================================
const Icons = {
    Shield: () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>),
    Phone: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>),
    Mail: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>),
    MapPin: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>),
    Clock: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>),
    Check: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>),
    Star: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>),
    Truck: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>),
    Award: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>),
    Facebook: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>),
    Twitter: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>),
    LinkedIn: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>),
    Instagram: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /></svg>),
    ArrowRight: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>),
    X: () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>),
};

// ============================================
// PRODUCTS DATA
// ============================================
const PRODUCTS = [
    { id: 1, name: 'Industrial Safety Helmet', category: 'Head Protection', price: 45.99, rating: 4.8, image: '🪖', description: 'Impact-resistant ABS shell with adjustable suspension' },
    { id: 2, name: 'Cut-Resistant Gloves', category: 'Hand Protection', price: 28.99, rating: 4.7, image: '🧤', description: 'Level 5 cut protection with nitrile coating' },
    { id: 3, name: 'Safety Goggles Pro', category: 'Eye Protection', price: 34.99, rating: 4.9, image: '🥽', description: 'Anti-fog, UV-protected wraparound design' },
    { id: 4, name: 'Hi-Vis Safety Vest', category: 'Visibility', price: 22.99, rating: 4.6, image: '🦺', description: 'Class 3 reflective vest with zipper closure' },
    { id: 5, name: 'Noise-Canceling Earmuffs', category: 'Hearing Protection', price: 52.99, rating: 4.8, image: '🎧', description: 'NRR 25dB with padded headband' },
    { id: 6, name: 'N95 Respirator Pack', category: 'Respiratory', price: 39.99, rating: 4.7, image: '😷', description: '10-pack NIOSH approved respirators' },
    { id: 7, name: 'Steel Toe Work Boots', category: 'Footwear', price: 89.99, rating: 4.9, image: '👢', description: 'Waterproof, slip-resistant with composite toe' },
    { id: 8, name: 'Full Body Harness', category: 'Fall Protection', price: 124.99, rating: 4.8, image: '🧗', description: '5-point harness with quick-connect buckles' },
    { id: 9, name: 'Welding Helmet Auto-Dark', category: 'Welding', price: 156.99, rating: 4.9, image: '⚡', description: 'Auto-darkening with solar powered cells' },
    { id: 10, name: 'Chemical Splash Goggles', category: 'Eye Protection', price: 29.99, rating: 4.5, image: '🔬', description: 'Indirect vented for chemical protection' },
    { id: 11, name: 'Insulated Work Jacket', category: 'Clothing', price: 78.99, rating: 4.7, image: '🧥', description: 'Waterproof insulated with hi-vis strips' },
    { id: 12, name: 'Knee Pad Pro Set', category: 'Body Protection', price: 34.99, rating: 4.6, image: '🦵', description: 'Gel cushion with adjustable straps' },
];

// ============================================
// NAVBAR
// ============================================
function Navbar({ currentPage, setCurrentPage }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-content">
                    <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>
                        <div className="logo-icon"><Icons.Shield /></div>
                        <span>Jones Workwear</span>
                    </a>
                    <div className="nav-links">
                        <a href="#" className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a>
                        <a href="#" className={`nav-link ${currentPage === 'products' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('products'); }}>Products</a>
                        <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>Get Quote</button>
                    </div>
                    <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}><span></span><span></span><span></span></button>
                </div>
            </nav>
            {mobileMenuOpen && (
                <div className="mobile-nav active">
                    <button className="mobile-nav-close" onClick={() => setMobileMenuOpen(false)}><Icons.X /></button>
                    <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); setMobileMenuOpen(false); }}>Home</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('products'); setMobileMenuOpen(false); }}>Products</a>
                    <button className="btn btn-primary" onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }}>Get Quote</button>
                </div>
            )}
        </>
    );
}

// ============================================
// HERO SECTION
// ============================================
function Hero({ setCurrentPage }) {
    return (
        <section className="hero">
            <div className="hero-bg"><div className="hero-orb hero-orb-1"></div><div className="hero-orb hero-orb-2"></div></div>
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge"><span className="hero-badge-dot"></span>Trusted by 500+ Companies</div>
                    <h1 className="text-gradient">Premium Protection for Your Workforce</h1>
                    <p className="hero-description">Industry-leading personal protective equipment that combines cutting-edge safety technology with unmatched comfort.</p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary btn-lg" onClick={() => setCurrentPage('products')}>Shop Products <Icons.ArrowRight /></button>
                        <button className="btn btn-secondary btn-lg" onClick={() => setCurrentPage('contact')}>Get Quote</button>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-item"><div className="stat-number">15+</div><div className="stat-label">Years Experience</div></div>
                        <div className="stat-item"><div className="stat-number">500+</div><div className="stat-label">Happy Clients</div></div>
                        <div className="stat-item"><div className="stat-number">50K+</div><div className="stat-label">Products Delivered</div></div>
                        <div className="stat-item"><div className="stat-number">99%</div><div className="stat-label">Satisfaction</div></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ============================================
// PRODUCTS PAGE
// ============================================
function ProductsPage() {
    const [filter, setFilter] = useState('All');
    const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
    const filtered = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

    return (
        <section className="products-page section">
            <div className="container">
                <AdBanner position="horizontal" />
                <div className="section-header">
                    <span className="section-label">Our Products</span>
                    <h2 className="text-gradient">Complete PPE Range</h2>
                </div>
                <div className="filter-bar">
                    {categories.map(cat => (
                        <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>{cat}</button>
                    ))}
                </div>
                <div className="products-grid-large">
                    {filtered.map(product => (
                        <div key={product.id} className="product-card-large">
                            <div className="product-image-large"><span>{product.image}</span></div>
                            <div className="product-content-large">
                                <span className="product-category">{product.category}</span>
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                                <div className="product-rating">{'★'.repeat(Math.floor(product.rating))} <span>{product.rating}</span></div>
                                <div className="product-footer">
                                    <span className="product-price">${product.price.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <AdBanner position="horizontal" />
            </div>
        </section>
    );
}

// ============================================
// SERVICES SECTION
// ============================================
function Services() {
    const services = [
        { icon: <Icons.Shield />, title: 'Safety Consulting', description: 'Expert advice on workplace safety regulations.' },
        { icon: <Icons.Truck />, title: 'Bulk Supply', description: 'Large-scale PPE orders with competitive pricing.' },
        { icon: <Icons.Award />, title: 'Custom Branding', description: 'Add your company logo to safety gear.' },
        { icon: <Icons.Star />, title: 'Quality Assurance', description: 'All products meet international standards.' },
        { icon: <Icons.Check />, title: 'Training Programs', description: 'Comprehensive PPE usage training.' },
        { icon: <Icons.Clock />, title: '24/7 Support', description: 'Round-the-clock customer service.' }
    ];
    return (
        <section id="services" className="services section">
            <div className="container">
                <div className="section-header"><span className="section-label">What We Offer</span><h2 className="text-gradient">Comprehensive Safety Solutions</h2></div>
                <div className="services-grid">
                    {services.map((s, i) => (<div key={i} className="service-card"><div className="service-icon">{s.icon}</div><h3>{s.title}</h3><p>{s.description}</p></div>))}
                </div>
            </div>
        </section>
    );
}

// ============================================
// WHY CHOOSE US
// ============================================
function WhyUs() {
    const reasons = [
        { icon: <Icons.Award />, title: 'Certified Quality', description: 'ISO, ANSI, EN standards' },
        { icon: <Icons.Truck />, title: 'Fast Delivery', description: 'Express shipping available' },
        { icon: <Icons.Star />, title: 'Best Prices', description: 'Competitive bulk pricing' },
        { icon: <Icons.Check />, title: 'Expert Support', description: '15+ years experience' }
    ];
    return (
        <section id="why-us" className="why-us section">
            <div className="container">
                <div className="section-header"><span className="section-label">Why Choose Us</span><h2 className="text-gradient">The Jones Workwear Difference</h2></div>
                <div className="why-us-grid">
                    {reasons.map((r, i) => (<div key={i} className="why-card"><div className="why-icon">{r.icon}</div><h4>{r.title}</h4><p>{r.description}</p></div>))}
                </div>
            </div>
        </section>
    );
}

// ============================================
// CONTACT FORM
// ============================================
function ContactForm() {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', company: '', inquiryType: '', message: '' });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => { setFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
            setErrors({ submit: 'Please fill all required fields' }); return;
        }
        setIsSubmitting(true);
        try {
            const res = await fetch(`${API_BASE_URL}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
            if (res.ok) { setSubmitSuccess(true); setFormData({ firstName: '', lastName: '', email: '', phone: '', company: '', inquiryType: '', message: '' }); }
            else { setErrors({ submit: 'Something went wrong.' }); }
        } catch { setErrors({ submit: 'Unable to connect.' }); }
        setIsSubmitting(false);
    };

    if (submitSuccess) return (<div className="form-success"><Icons.Check /><h3>Thank You!</h3><p>We'll get back to you within 24 hours.</p><button className="btn btn-secondary" onClick={() => setSubmitSuccess(false)}>Send Another</button></div>);

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <div className="form-group"><label>First Name *</label><input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" /></div>
                <div className="form-group"><label>Last Name *</label><input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" /></div>
            </div>
            <div className="form-row">
                <div className="form-group"><label>Email *</label><input name="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" /></div>
                <div className="form-group"><label>Phone</label><input name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 555 123-4567" /></div>
            </div>
            <div className="form-group"><label>Message *</label><textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your needs..." /></div>
            {errors.submit && <div className="form-error">{errors.submit}</div>}
            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Message'}</button>
        </form>
    );
}

// ============================================
// CONTACT SECTION
// ============================================
function Contact() {
    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <span className="section-label">Get In Touch</span>
                        <h2 className="text-gradient">Let's Talk Safety</h2>
                        <div className="contact-details">
                            <div className="contact-item"><div className="contact-item-icon"><Icons.Phone /></div><div><h5>Phone</h5><p>+1 (XXX) XXX-XXXX</p></div></div>
                            <div className="contact-item"><div className="contact-item-icon"><Icons.Mail /></div><div><h5>Email</h5><p>contact@yourdomain.com</p></div></div>
                            <div className="contact-item"><div className="contact-item-icon"><Icons.MapPin /></div><div><h5>Address</h5><p>123 Industrial Park Drive</p></div></div>
                        </div>
                        <div className="social-links">
                            <a href="https://facebook.com/jonesWorkwear" className="social-link"><Icons.Facebook /></a>
                            <a href="https://twitter.com/jonesWorkwear" className="social-link"><Icons.Twitter /></a>
                            <a href="https://linkedin.com/company/jonesWorkwear" className="social-link"><Icons.LinkedIn /></a>
                            <a href="https://instagram.com/jonesWorkwear" className="social-link"><Icons.Instagram /></a>
                        </div>
                        <AdBanner position="vertical" />
                    </div>
                    <div className="contact-form-wrapper"><ContactForm /></div>
                </div>
            </div>
        </section>
    );
}

// ============================================
// FOOTER
// ============================================
function Footer({ setCurrentPage }) {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#" className="logo"><div className="logo-icon"><Icons.Shield /></div><span>Jones Workwear</span></a>
                        <p>Premium PPE for industries that demand the best.</p>
                    </div>
                    <div className="footer-column"><h5>Products</h5><div className="footer-links"><a href="#" onClick={() => setCurrentPage('products')}>All Products</a><a href="#">Safety Helmets</a><a href="#">Gloves</a></div></div>
                    <div className="footer-column"><h5>Company</h5><div className="footer-links"><a href="#">About</a><a href="#" onClick={() => setCurrentPage('contact')}>Contact</a></div></div>
                </div>
                <div className="footer-bottom"><p>© 2024 Jones Workwear. All rights reserved.</p></div>
            </div>
        </footer>
    );
}

// ============================================
// HOME PAGE
// ============================================
function HomePage({ setCurrentPage }) {
    return (
        <>
            <Hero setCurrentPage={setCurrentPage} />
            <Services />
            <WhyUs />
            <Contact />
        </>
    );
}

// ============================================
// MAIN APP
// ============================================
function App() {
    const [currentPage, setCurrentPage] = useState('home');

    useEffect(() => { window.scrollTo(0, 0); }, [currentPage]);

    return (
        <>
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <main>
                {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
                {currentPage === 'products' && <ProductsPage />}
                {currentPage === 'contact' && <Contact />}
            </main>
            <Footer setCurrentPage={setCurrentPage} />
        </>
    );
}

export default App;
