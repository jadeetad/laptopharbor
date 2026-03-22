import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Deals.css';

const DEALS = [
  { id:3,  brand:'DELL',    name:'XPS 15 9530 OLED',          category:'Creator',   price:1449, oldPrice:1799, rating:4, reviews:398,  specs:['i7-13700H','RTX 4060','16GB','OLED'],    bg:'#f0f0ed', sc:'#334155', desc:'Stunning 3.5K OLED display meets discrete graphics.' },
  { id:7,  brand:'HP',      name:'EliteBook 840 G11',          category:'Business',  price:1599, oldPrice:1799, rating:4, reviews:289,  specs:['Intel U5','16GB','512GB SSD','14"'],      bg:'#f0f8f4', sc:'#1e4d3a', desc:'Enterprise-grade security at a reduced price.' },
  { id:13, brand:'HP',      name:'Pavilion 15 Laptop',         category:'Student',   price:699,  oldPrice:849,  rating:4, reviews:876,  specs:['Ryzen 5','16GB','512GB SSD','15"'],       bg:'#fff0f8', sc:'#cc2266', desc:'The perfect student companion at a great value.' },
  { id:15, brand:'ACER',    name:'Aspire 5 A515',              category:'Student',   price:599,  oldPrice:699,  rating:3, reviews:1024, specs:['Ryzen 5','8GB','256GB SSD','15"'],        bg:'#fff5f0', sc:'#cc5500', desc:'Reliable daily driver for budget-conscious students.' },
  { id:17, brand:'DELL',    name:'XPS 13 9340 Plus',           category:'Ultrabook', price:1299, oldPrice:1499, rating:5, reviews:287,  specs:['Intel U7','16GB','512GB SSD','13"'],      bg:'#f8f8f8', sc:'#444444', desc:'Futuristic design, ultra-portable powerhouse.' },
  { id:11, brand:'ASUS',    name:'ZenBook 14 OLED',            category:'Ultrabook', price:1099, oldPrice:1299, rating:4, reviews:356,  specs:['Ryzen 7','16GB','1TB SSD','14" OLED'],    bg:'#f0f8ff', sc:'#2266cc', desc:'Stunning OLED in a slim ultrabook package.' },
  { id:3,  brand:'RAZER',   name:'Blade 16 2026',              category:'Gaming',    price:2599, oldPrice:2999, rating:5, reviews:312,  specs:['i9-14900HX','RTX 4080','32GB','16"'],     bg:'#0a0d0a', sc:'#00cc44', desc:'The pinnacle of gaming laptop design.' },
  { id:22, brand:'LENOVO',  name:'IdeaPad 1 15AMN7',           category:'Budget',    price:399,  oldPrice:499,  rating:3, reviews:789,  specs:['Ryzen 5','8GB','256GB SSD','15"'],        bg:'#f0f8ff', sc:'#004499', desc:'All the basics covered at the lowest price.' },
];

const CATEGORIES = ['All','Gaming','Business','Creator','Student','Ultrabook','Budget'];

function Stars({ count }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className="star" viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            className={i <= count ? 'star-filled' : 'star-empty'}/>
        </svg>
      ))}
    </div>
  );
}

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="130" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={sc||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
      <rect x="80" y="131" width="60" height="4" rx="2" fill="rgba(0,0,0,0.2)"/>
    </svg>
  );
}

export default function Deals() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [isLoggedIn] = useState(false);
  const [activeCategory, setCategory] = useState('All');

  const openModal  = () => { setModalOpen(true);  document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow = ''; };

  const filtered = activeCategory === 'All' ? DEALS : DEALS.filter(d => d.category === activeCategory);

  const [hours, setHours] = useState(11);
  const [mins, setMins]   = useState(47);
  const [secs, setSecs]   = useState(23);

  React.useEffect(() => {
    const t = setInterval(() => {
      setSecs(s => { if (s > 0) return s-1; setMins(m => { if (m > 0) return m-1; setHours(h => h > 0 ? h-1 : 23); return m > 0 ? m-1 : 59; }); return 59; });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="deals-root">

      {modalOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="auth-modal">
            <button className="modal-x" onClick={closeModal}><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            <div className="auth-side">
              <div className="auth-lbl">Welcome back</div><div className="auth-title">Sign in</div>
              <div className="auth-field"><label>Email</label><input type="email" placeholder="you@example.com"/></div>
              <div className="auth-field"><label>Password</label><input type="password" placeholder="••••••••"/></div>
              <div className="auth-forgot"><a href="#">Forgot password?</a></div>
              <button className="auth-btn">Sign In</button>
              <div className="auth-hint">No account? <a href="#">Create one →</a></div>
            </div>
            <div className="auth-side auth-side-right">
              <div className="auth-lbl">New here</div><div className="auth-title">Create account</div>
              <div className="auth-field"><label>Full name</label><input type="text" placeholder="Your name"/></div>
              <div className="auth-field"><label>Email</label><input type="email" placeholder="you@example.com"/></div>
              <div className="auth-field"><label>Password</label><input type="password" placeholder="••••••••"/></div>
              <div className="auth-field"><label>Confirm</label><input type="password" placeholder="••••••••"/></div>
              <button className="auth-btn" style={{marginTop:'6px'}}>Create Account</button>
              <div className="auth-hint">Have an account? <a href="#">Sign in →</a></div>
            </div>
          </div>
        </div>
      )}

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
          <li><a href="/deals" style={{color:'var(--accent)',fontWeight:500}}>Deals</a></li>
          <li><a href="/support">Support</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></button>
          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <div className="deals-body">

        {/* Hero banner */}
        <div className="deals-hero">
          <div className="deals-hero-left">
            <div className="deals-eyebrow">🔥 Limited Time Offers</div>
            <h1 className="deals-title">Today's<br/><span>Best Deals</span></h1>
            <p className="deals-sub">Hand-picked discounts on premium laptops. Prices drop — grab yours before they're gone.</p>
          </div>
          <div className="deals-countdown">
            <div className="deals-countdown-label">Flash sale ends in</div>
            <div className="deals-clock">
              <div className="deals-clock-unit">
                <span>{String(hours).padStart(2,'0')}</span>
                <span>hrs</span>
              </div>
              <div className="deals-clock-sep">:</div>
              <div className="deals-clock-unit">
                <span>{String(mins).padStart(2,'0')}</span>
                <span>min</span>
              </div>
              <div className="deals-clock-sep">:</div>
              <div className="deals-clock-unit">
                <span>{String(secs).padStart(2,'0')}</span>
                <span>sec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category filter */}
        <div className="deals-cats">
          {CATEGORIES.map(c => (
            <button key={c} className={`deals-cat ${activeCategory===c?'deals-cat-active':''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        <div className="deals-count">{filtered.length} deals available</div>

        {/* Grid */}
        <div className="deals-grid">
          {filtered.map((p, i) => {
            const savings = p.oldPrice - p.price;
            const pct = Math.round((savings / p.oldPrice) * 100);
            return (
              <div key={i} className="prod-card" onClick={() => navigate(`/products/${p.id}`)}>
                <div className="prod-img" style={{background:p.bg}}>
                  <span className="prod-badge b-sale">SALE</span>
                  <span className="deals-pct-badge">−{pct}%</span>
                  <button className="wish-btn" onClick={e => { e.stopPropagation(); openModal(); }}>
                    <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
                  </button>
                  <LaptopSVG bg={p.bg} sc={p.sc}/>
                </div>
                <div className="prod-body">
                  <div className="prod-brand">{p.brand}</div>
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-desc">{p.desc}</div>
                  <div className="prod-stars-row"><Stars count={p.rating}/><span className="rcount">({p.reviews})</span></div>
                  <div className="prod-specs">{p.specs.map(s => <span key={s} className="spill">{s}</span>)}</div>
                  <div className="deals-savings">You save ${savings.toLocaleString()}</div>
                  <div className="prod-foot">
                    <div className="prod-price">
                      <span className="price-was">${p.oldPrice.toLocaleString()}</span>
                      <span className="price-now">${p.price.toLocaleString()}</span>
                    </div>
                    <button className="cart-btn" onClick={e => { e.stopPropagation(); openModal(); }}>
                      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="lh-footer">
        <div><div className="ft-logo"><svg width="22" height="22" viewBox="0 0 36 36" fill="none"><path d="M4 30 C4 16 32 16 32 30" stroke="#0a0a0a" strokeWidth="2.2" fill="none" strokeLinecap="round"/><line x1="4" y1="30" x2="4" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/><line x1="32" y1="30" x2="32" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/><line x1="2" y1="34" x2="34" y2="34" stroke="#0a0a0a" strokeWidth="2.2" strokeLinecap="round"/><rect x="11" y="19" width="14" height="9" rx="1.5" fill="#0a0a0a"/><rect x="12" y="20" width="12" height="7" rx="1" fill="#1a1aff"/><rect x="8" y="28" width="20" height="2" rx="1" fill="#0a0a0a"/></svg>LaptopHarbor</div><div className="ft-tag">Your destination for premium laptops.</div></div>
        <div><div className="ft-col-h">Shop</div><ul className="ft-links"><li><a href="/products">All Laptops</a></li><li><a href="/deals">Deals</a></li></ul></div>
        <div><div className="ft-col-h">Company</div><ul className="ft-links"><li><a href="#">About Us</a></li><li><a href="#">Blog</a></li></ul></div>
        <div><div className="ft-col-h">Support</div><ul className="ft-links"><li><a href="/support">Contact</a></li><li><a href="#">FAQ</a></li></ul></div>
        <div className="ft-bottom"><span className="ft-copy">© 2026 <span className="ft-accent">LaptopHarbor</span>. All rights reserved.</span><span className="ft-copy">Built with precision.</span></div>
      </footer>
    </div>
  );
}