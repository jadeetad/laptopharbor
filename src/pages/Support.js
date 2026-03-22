import React, { useState } from 'react';
import '../styles/Support.css';

const FAQS = [
  { q:'How long does delivery take?', a:'Standard delivery takes 5–7 business days. Express delivery (2–3 days) is available at checkout for an additional fee.' },
  { q:'What is your return policy?', a:'We offer a 30-day hassle-free return policy. If you\'re not satisfied with your purchase, contact us and we\'ll arrange a free return pickup.' },
  { q:'Do all laptops come with a warranty?', a:'Yes — every laptop sold on LaptopHarbor comes with a minimum 2-year warranty. Some brands offer extended warranties which we also honor.' },
  { q:'Can I track my order?', a:'Yes. Once your order is shipped you\'ll receive a tracking number via email. You can also track your order from your Order History page.' },
  { q:'Do you offer price matching?', a:'Absolutely. If you find the same laptop at a lower price from an authorised retailer, contact us and we\'ll match it — no questions asked.' },
  { q:'How do I cancel or change an order?', a:'You can cancel or modify your order within 2 hours of placing it. After that, contact our support team and we\'ll do our best to help.' },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent] = useState(false);

  const handleForm = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <div className="sp-root">

      <nav className="navbar">
        <a href="/" className="nav-logo">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M4 30 C4 16 32 16 32 30" stroke="#0a0a0a" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
            <line x1="4" y1="30" x2="4" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="32" y1="30" x2="32" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
            <line x1="2" y1="34" x2="34" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
            <rect x="11" y="19" width="14" height="9" rx="1.5" fill="#0a0a0a"/>
            <rect x="12" y="20" width="12" height="7" rx="1" fill="#1a1aff"/>
            <rect x="8" y="28" width="20" height="2" rx="1" fill="#0a0a0a"/>
          </svg>
          <span className="logo-wordmark">LaptopHarbor</span>
        </a>
        <ul className="nav-center">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/deals">Deals</a></li>
          <li><a href="/support" style={{color:'var(--accent)'}}>Support</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></button>
          <a href="/" className="btn-signin">Sign In</a>
        </div>
      </nav>

      <div className="sp-body">

        {/* Header */}
        <div className="sp-header">
          <h1 className="sp-title">How can we help?</h1>
          <p className="sp-subtitle">Our team is available Monday–Friday, 9am–6pm. We usually respond within a few hours.</p>
        </div>

        {/* Quick contact cards */}
        <div className="sp-quick">
          {[
            { icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label:'Email us', value:'support@laptopharbor.com', note:'Response within 4 hours' },
            { icon:'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z', label:'Call us', value:'+234 800 HARBOR', note:'Mon–Fri, 9am–6pm' },
            { icon:'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z', label:'Live chat', value:'Chat with a specialist', note:'Available during business hours' },
          ].map(c => (
            <div key={c.label} className="sp-quick-card">
              <div className="sp-quick-icon"><svg viewBox="0 0 24 24"><path d={c.icon}/></svg></div>
              <div className="sp-quick-label">{c.label}</div>
              <div className="sp-quick-value">{c.value}</div>
              <div className="sp-quick-note">{c.note}</div>
            </div>
          ))}
        </div>

        <div className="sp-main">

          {/* CONTACT FORM */}
          <div className="sp-form-col">
            <div className="sp-section-title">Send us a message</div>
            {sent ? (
              <div className="sp-sent">
                <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <h3>Message sent!</h3>
                <p>We'll get back to you at {form.email} within a few hours.</p>
                <button onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form className="sp-form" onSubmit={handleSubmit}>
                <div className="sp-grid-2">
                  <div className="sp-field">
                    <label>Your name</label>
                    <input name="name" value={form.name} onChange={handleForm} placeholder="John Doe" required/>
                  </div>
                  <div className="sp-field">
                    <label>Email address</label>
                    <input name="email" type="email" value={form.email} onChange={handleForm} placeholder="you@example.com" required/>
                  </div>
                </div>
                <div className="sp-field">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleForm} required>
                    <option value="">Select a topic</option>
                    <option>Order & Delivery</option>
                    <option>Returns & Refunds</option>
                    <option>Product Question</option>
                    <option>Technical Support</option>
                    <option>Warranty Claim</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sp-field">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleForm} placeholder="Describe your issue or question in detail..." rows={5} required/>
                </div>
                <button type="submit" className="sp-submit">Send Message</button>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div className="sp-faq-col">
            <div className="sp-section-title">Frequently asked questions</div>
            <div className="sp-faqs">
              {FAQS.map((faq, i) => (
                <div key={i} className={`sp-faq ${openFaq === i ? 'sp-faq-open' : ''}`}>
                  <button className="sp-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                  {openFaq === i && <div className="sp-faq-a">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <footer className="lh-footer">
        <div>
          <div className="ft-logo">
            <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
              <path d="M4 30 C4 16 32 16 32 30" stroke="#0a0a0a" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
              <line x1="4" y1="30" x2="4" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
              <line x1="32" y1="30" x2="32" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
              <line x1="2" y1="34" x2="34" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/>
              <rect x="11" y="19" width="14" height="9" rx="1.5" fill="#0a0a0a"/>
              <rect x="12" y="20" width="12" height="7" rx="1" fill="#1a1aff"/>
              <rect x="8" y="28" width="20" height="2" rx="1" fill="#0a0a0a"/>
            </svg>
            LaptopHarbor
          </div>
          <div className="ft-tag">Your destination for premium laptops.</div>
        </div>
        <div><div className="ft-col-h">Shop</div><ul className="ft-links"><li><a href="/products">All Laptops</a></li><li><a href="/deals">Deals</a></li></ul></div>
        <div><div className="ft-col-h">Company</div><ul className="ft-links"><li><a href="#">About Us</a></li><li><a href="#">Blog</a></li></ul></div>
        <div><div className="ft-col-h">Support</div><ul className="ft-links"><li><a href="/support">Contact</a></li><li><a href="#">FAQ</a></li></ul></div>
        <div className="ft-bottom">
          <span className="ft-copy">© 2026 <span className="ft-accent">LaptopHarbor</span>. All rights reserved.</span>
          <span className="ft-copy">Built with precision.</span>
        </div>
      </footer>
    </div>
  );
}