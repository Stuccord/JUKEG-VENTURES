import { useState, useEffect, useRef } from 'react';
import './index.css';

// --- Inline SVG Icons (no dependency) ---
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.34h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16a2.18 2.18 0 0 1 .19.92Z"></path></svg>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const ArrowRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const TruckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"></path><rect width="7" height="7" x="14" y="12" rx="1"></rect><path d="M10 17H7"></path><circle cx="4.5" cy="17.5" r="2.5"></circle><circle cx="17.5" cy="19.5" r="2.5"></circle></svg>;
const LeafIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>;
const ZapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>;
const AwardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const WhatsappIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>;

// --- Intersection Observer Hook for scroll animations ---
function useVisible(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// --- Products Data ---
const products = [
  {
    img: '/images/product_oil.jpg',
    name: 'Cold-Pressed Virgin Coconut Oil',
    desc: 'Pure, unrefined oil extracted from fresh coconut kernels without high heat or chemicals. Retains all natural nutrients and aroma.',
    features: ['Culinary & Food Processing', 'Cosmetics & Pharmaceuticals', 'Rich in Lauric Acid (MCTs)'],
    icon: '🫙',
  },
  {
    img: '/images/product_feed.jpg',
    name: 'Coconut Meal Feed',
    desc: 'High-protein livestock feed derived from our cold-press extraction process. Ideal for sustainable, nutrition-dense agricultural operations.',
    features: ['Poultry & Livestock', 'Aquaculture Nutrition', 'High Protein & Fibre'],
    icon: '🌾',
  },
  {
    img: '/images/product_charcoal.jpg',
    name: 'Coconut Shell Charcoal',
    desc: 'Eco-friendly, clean-burning charcoal produced from coconut shells. High caloric value with minimal smoke and ash residue.',
    features: ['Cooking & BBQ Grade', 'Industrial Filtration', 'Carbon-Neutral Production'],
    icon: '⚫',
  },
];

// --- Why Choose Us Data ---
const whyUs = [
  { icon: <GlobeIcon />, title: 'Export Ready', desc: 'Meeting international quality and compliance standards for seamless global shipping.' },
  { icon: <ShieldIcon />, title: 'Quality Control', desc: 'Strict monitoring from the farm gate all the way to the final packaged product.' },
  { icon: <UsersIcon />, title: 'Farmer-Centric', desc: 'Direct partnerships with over 50 rural farmers in Gomoa Fetteh ensuring fair trade.' },
  { icon: <TruckIcon />, title: 'Reliable Supply Chain', desc: 'Consistent production cycles and on-time delivery for bulk international orders.' },
  { icon: <LeafIcon />, title: 'Sustainable Sourcing', desc: 'Every coconut part is utilized—zero waste, zero compromise on the environment.' },
  { icon: <AwardIcon />, title: 'Competitive Pricing', desc: 'Wholesale pricing structures designed to fit the needs of global importers and distributors.' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutRef, aboutVisible] = useVisible();
  const [productsRef, productsVisible] = useVisible();
  const [whyRef, whyVisible] = useVisible();
  const [impactRef, impactVisible] = useVisible();
  const [contactRef, contactVisible] = useVisible();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('✅ Thank you! Jukeg Ventures will contact you shortly.');
    e.target.reset();
  };

  return (
    <>
      {/* WhatsApp Float */}
      <a
        href="https://wa.me/233245989932"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <WhatsappIcon />
      </a>

      {/* ── NAVIGATION ── */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-content">
          <a href="#home" className="logo brand-font">
            JUKEG <span>VENTURES</span>
          </a>

          <ul className="nav-links">
            {['Home', 'About', 'Products', 'Why Us', 'Sustainability', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase().replace(' ', '-')}`}>{item}</a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="#contact" className="btn btn-primary nav-cta">Get a Quote</a>
            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {['Home', 'About', 'Products', 'Why Us', 'Sustainability', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <img
          src="/images/hero.jpg"
          alt="Coconut plantation Ghana"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-body">
          <span className="badge badge-hero">🇬🇭 Ghana's Finest Export Quality</span>
          <h1>Premium Coconut Products<br />from Ghana to the World</h1>
          <p>
            Jukeg Ventures LTD delivers export-grade virgin coconut oil, high-protein meal feed,
            and eco-friendly charcoal — rooted in community, driven by quality.
          </p>
          <div className="hero-btns">
            <a href="#products" className="btn btn-gold">
              Explore Products <span style={{ marginLeft: 6 }}><ArrowRightIcon /></span>
            </a>
            <a href="#contact" className="btn btn-hero-outline">Partner With Us</a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section-padding" ref={aboutRef}>
        <div className={`container fade-up ${aboutVisible ? 'visible' : ''}`}>
          <div className="split-grid">
            <div>
              <span className="badge">Our Story</span>
              <h2 className="section-title">Pioneering Sustainable Agro-Processing in Ghana</h2>
              <p className="body-text" style={{ marginBottom: '1.2rem' }}>
                Founded in <strong>2023</strong> by <strong>Eric Kwaku Kegya</strong>, Jukeg Ventures LTD has grown
                from a small local operation into a reputable player in Ghana's coconut processing industry.
              </p>
              <p className="body-text" style={{ marginBottom: '2rem' }}>
                Headquartered in <strong>Gomoa Fetteh, Central Region</strong>, we are strategically positioned at
                the heart of Ghana's agricultural heartland — transforming rural coconuts into world-class commodities
                for global buyers, cosmetic brands, distributors, and NGOs.
              </p>
              <div className="about-values">
                {[
                  ['🎯', 'Mission', 'To lead the coconut industry while driving economic growth and sustainability in rural communities.'],
                  ['🌍', 'Vision', 'Empowering Ghanaian farmers while setting international standards for quality and impact.'],
                ].map(([icon, title, desc]) => (
                  <div className="value-card" key={title}>
                    <span className="value-icon">{icon}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-img-wrap">
              <img
                src="/images/about.jpg"
                alt="Farmers in Ghana"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-section">
        <div className="container stats-grid">
          {[
            ['100%', 'Natural & Pure Products'],
            ['50+', 'Local Farmers Supported'],
            ['3', 'Product Categories'],
            ['2023', 'Founded in Ghana'],
          ].map(([num, label]) => (
            <div className="stat-item" key={label}>
              <h3>{num}</h3>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" className="section-padding bg-off-white" ref={productsRef}>
        <div className="container">
          <div className="text-center">
            <span className="badge">Our Catalog</span>
            <h2 className="section-title">Premium Product Line</h2>
            <p className="section-sub">
              Export-ready coconut products processed to international standards — tailored for bulk buyers, distributors, and industry partners.
            </p>
          </div>
          <div className={`products-grid fade-up ${productsVisible ? 'visible' : ''}`}>
            {products.map((p) => (
              <div className="product-card" key={p.name}>
                <div className="product-img-wrap">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <span className="product-icon">{p.icon}</span>
                </div>
                <div className="product-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <ul className="feature-list">
                    {p.features.map((f) => (
                      <li key={f}>
                        <span className="check-icon"><CheckIcon /></span> {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="btn btn-outline product-cta">Request Quote</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="why-us" className="section-padding" ref={whyRef}>
        <div className="container">
          <div className="text-center">
            <span className="badge">The Jukeg Advantage</span>
            <h2 className="section-title">Why Global Partners Choose Us</h2>
          </div>
          <div className={`why-grid fade-up ${whyVisible ? 'visible' : ''}`}>
            {whyUs.map((item) => (
              <div className="why-card" key={item.title}>
                <div className="why-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY ── */}
      <section id="sustainability" className="section-padding bg-off-white" ref={impactRef}>
        <div className={`container fade-up ${impactVisible ? 'visible' : ''}`}>
          <div className="split-grid reverse">
            <div className="about-img-wrap">
              <img
                src="/images/eco.jpg"
                alt="Eco-friendly production"
              />
            </div>
            <div>
              <span className="badge">Sustainability &amp; Impact</span>
              <h2 className="section-title">Rooted in a Circular Economy</h2>
              <p className="body-text" style={{ marginBottom: '2rem' }}>
                At Jukeg Ventures, we believe in a zero-waste philosophy. Every part of the coconut —
                its kernel, shell, and husk — is processed into a valuable product, eliminating waste
                and reducing our carbon footprint.
              </p>
              <div className="impact-items">
                <div className="impact-item">
                  <span className="impact-ico"><ZapIcon /></span>
                  <div>
                    <h5>Eco-Friendly Energy</h5>
                    <p>Producing charcoal from shells reduces deforestation and landfill waste.</p>
                  </div>
                </div>
                <div className="impact-item">
                  <span className="impact-ico"><AwardIcon /></span>
                  <div>
                    <h5>Job Creation</h5>
                    <p>Providing sustainable livelihoods for rural youth and women in Gomoa Fetteh.</p>
                  </div>
                </div>
                <div className="impact-item">
                  <span className="impact-ico"><LeafIcon /></span>
                  <div>
                    <h5>Farmer Empowerment</h5>
                    <p>Fair-trade partnerships with over 50 smallholder coconut farmers.</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn btn-primary" style={{ marginTop: '2.5rem' }}>Partner for Impact</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section-padding" ref={contactRef}>
        <div className="container">
          <div className="text-center">
            <span className="badge">Get In Touch</span>
            <h2 className="section-title">Start a Global Partnership</h2>
            <p className="section-sub">
              Whether you're a bulk buyer, importer, or development partner — our team is ready within 24 hours.
            </p>
          </div>
          <div className={`contact-grid fade-up ${contactVisible ? 'visible' : ''}`}>
            <div className="contact-info">
              <h3>Contact Information</h3>
              <div className="info-row"><span className="info-ico"><PhoneIcon /></span><div><small>Phone</small><strong>+233 24 598 9932</strong></div></div>
              <div className="info-row"><span className="info-ico"><MailIcon /></span><div><small>Email</small><strong>jukegventures@gmail.com</strong></div></div>
              <div className="info-row"><span className="info-ico"><MapPinIcon /></span><div><small>Operations</small><strong>Gomoa Fetteh, Central Region, Ghana</strong></div></div>
              <div className="info-row"><span className="info-ico"><MapPinIcon /></span><div><small>Postal Address</small><strong>P.O. Box AN 5813, Accra North, Ghana</strong></div></div>
              <div className="social-row">
                <p>Follow Our Journey</p>
                <div className="socials">
                  <a href="https://www.linkedin.com/in/jukegventures/" target="_blank" rel="noopener noreferrer" className="social-ico" aria-label="LinkedIn"><LinkedinIcon /></a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" type="text" placeholder="John Smith" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" type="email" placeholder="john@yourcompany.com" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="company">Company / Organisation</label>
                <input id="company" type="text" placeholder="Global Imports Ltd." />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Inquiry Type</label>
                <select id="subject">
                  <option>Export Inquiry — Coconut Oil</option>
                  <option>Export Inquiry — Coconut Meal Feed</option>
                  <option>Export Inquiry — Coconut Charcoal</option>
                  <option>Bulk / Wholesale Partnership</option>
                  <option>Investment / NGO Partnership</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell us about your volume requirements, expected delivery region, and any specific standards..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.1rem', justifyContent: 'center' }}>
                Send Inquiry &nbsp;<ArrowRightIcon />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="container footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo brand-font" style={{ color: '#fff', marginBottom: '1rem' }}>
                JUKEG <span style={{ color: 'var(--accent)' }}>VENTURES</span>
              </div>
              <p>Premium coconut agro-processing from Ghana to the world. Rooted in quality, community, and sustainability since 2023.</p>
              <div className="socials" style={{ marginTop: '1.5rem' }}>
                <a href="https://www.linkedin.com/in/jukegventures/" target="_blank" rel="noopener noreferrer" className="social-ico" aria-label="LinkedIn"><LinkedinIcon /></a>
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {['Home', 'About', 'Products', 'Sustainability', 'Contact'].map(l => <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>)}
              </ul>
            </div>
            <div>
              <h4>Products</h4>
              <ul className="footer-links">
                <li><a href="#products">Virgin Coconut Oil</a></li>
                <li><a href="#products">Coconut Meal Feed</a></li>
                <li><a href="#products">Coconut Charcoal</a></li>
                <li><a href="#contact">Export Info</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul className="footer-links">
                <li>+233 24 598 9932</li>
                <li>jukegventures@gmail.com</li>
                <li>Gomoa Fetteh, Ghana</li>
                <li>P.O. Box AN 5813, Accra</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Jukeg Ventures LTD. All rights reserved. Designed for Global Excellence.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
