import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';
import { useNavigate } from 'react-router-dom';

const BRANDS = ['Dell','Apple','Lenovo','ASUS','HP','Acer','MSI','Razer','Samsung','LG','Microsoft','Huawei'];

const CATEGORIES = [
  { id:1, name:'Gaming', count:340, brands:['ASUS ROG','MSI','Razer','Lenovo LOQ'],
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="12" y1="10" x2="12" y2="14"/><line x1="10" y1="12" x2="14" y2="12"/><circle cx="17" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="13" r="1" fill="currentColor" stroke="none"/></svg> },
  { id:2, name:'Business', count:218, brands:['Lenovo','Dell','HP EliteBook','Microsoft'],
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg> },
  { id:3, name:'Creator', count:129, brands:['Apple','Dell XPS','HP Spectre','Huawei'], dark:true,
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg> },
  { id:4, name:'Student', count:412, brands:['HP','Lenovo IdeaPad','Acer Aspire','Asus VivoBook'],
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg> },
  { id:5, name:'Ultrabook', count:187, brands:['Dell XPS','Asus ZenBook','LG Gram','Samsung'],
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M2 19h20"/><path d="M8 19l1-2h6l1 2"/></svg> },
  { id:6, name:'Budget', count:296, brands:['Acer','HP Pavilion','Lenovo IdeaPad','Asus'], orange:true,
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg> },
];

const PRODUCTS = [
  { id:1, brand:'ASUS ROG', name:'Zephyrus G16 2026', desc:"ASUS's flagship thin-and-light gaming powerhouse.", badge:'HOT', badgeType:'hot', specs:['i9-14900H','RTX 4080','32GB','2TB'], price:2849, oldPrice:3299, rating:4, reviews:284, bg:'#0a0a14', screenColor:'#1a1aff' },
  { id:2, brand:'APPLE', name:'MacBook Pro M4 Max 16"', desc:'Extraordinary performance for creative professionals.', badge:'NEW', badgeType:'new', specs:['M4 Max','128GB','4TB SSD','16"'], price:3499, oldPrice:null, rating:5, reviews:611, bg:'#1c1c1e', screenColor:'#2c2c2e' },
  { id:3, brand:'DELL', name:'XPS 15 9530 OLED', desc:'Stunning 3.5K OLED display meets discrete graphics.', badge:'SALE', badgeType:'sale', specs:['i7-13700H','RTX 4060','16GB','OLED'], price:1449, oldPrice:1799, rating:4, reviews:398, bg:'#f0f0ed', screenColor:'#334155' },
  { id:4, brand:'LENOVO', name:'ThinkPad X1 Carbon Gen 13', desc:'Ultra-light business legend, now in Gen 13.', badge:'NEW', badgeType:'new', specs:['Ultra 7 165H','32GB','1TB','14"'], price:1899, oldPrice:null, rating:5, reviews:512, bg:'#eef0ff', screenColor:'#1e293b' },
];

function Stars({ count }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className="star" viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" className={i <= count ? 'star-filled' : 'star-empty'}/>
        </svg>
      ))}
    </div>
  );
}

function LaptopSVG({ bg, screenColor }) {
  return (
    <svg width="140" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={screenColor||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
      <rect x="80" y="131" width="60" height="4" rx="2" fill="rgba(0,0,0,0.2)"/>
    </svg>
  );
}

function HeroLaptop() {
  return (
    <svg width="320" viewBox="0 0 340 230" fill="none">
      <rect x="28" y="8" width="284" height="182" rx="11" fill="#0d0d0d"/>
      <rect x="34" y="14" width="272" height="170" rx="8" fill="#141420"/>
      <rect x="34" y="14" width="272" height="170" rx="8" fill="url(#sg)"/>
      <rect x="50" y="30" width="70" height="7" rx="3.5" fill="rgba(255,255,255,0.14)"/>
      <rect x="50" y="46" width="120" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
      <rect x="196" y="44" width="94" height="64" rx="9" fill="rgba(26,26,255,0.18)"/>
      <rect x="204" y="52" width="78" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
      <rect x="50" y="78" width="128" height="72" rx="8" fill="rgba(255,255,255,0.03)"/>
      <rect x="57" y="85" width="55" height="38" rx="5" fill="rgba(255,255,255,0.05)"/>
      <rect x="18" y="188" width="304" height="6" rx="3" fill="#1a1a1a"/>
      <path d="M8 194 L18 194 L322 194 L332 194 L342 222 H0 Z" fill="#0e0e0e"/>
      <rect x="128" y="210" width="84" height="4" rx="2" fill="#1e1e1e"/>
      <circle cx="170" cy="18" r="3.5" fill="#1c1c1c"/>
      <defs>
        <radialGradient id="sg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="rgba(26,26,255,0.18)"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
      </defs>
    </svg>
  );
}

function PasswordField({ label, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="auth-field">
      <label>{label}</label>
      <div className="pw-wrap">
        <input type={show ? 'text' : 'password'} placeholder={placeholder}/>
        <button type="button" className="pw-eye" onClick={() => setShow(v => !v)}>
          {show ? (
            <svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal]   = useState('');
  const [isLoggedIn]                = useState(false);
  const [heroSearch, setHeroSearch] = useState('');
  const revealRefs = useRef([]);
  const searchRef  = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    revealRefs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handler = e => { if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const addReveal = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };
  const openModal  = () => { setModalOpen(true);  document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow = ''; };

  return (
    <div className="lh-root">

      {modalOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="auth-modal">
            <button className="modal-x" onClick={closeModal}>
              <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="auth-side">
              <div className="auth-lbl">Welcome back</div>
              <div className="auth-title">Sign in</div>
              <div className="auth-field"><label>Email address</label><input type="email" placeholder="you@example.com"/></div>
              <PasswordField label="Password" placeholder="••••••••"/>
              <div className="auth-forgot"><a href="#">Forgot password?</a></div>
              <button className="auth-btn">Sign In</button>
              <div className="auth-hint">No account? <a href="#">Create one →</a></div>
            </div>
            <div className="auth-side auth-side-right">
              <div className="auth-lbl">New here</div>
              <div className="auth-title">Create account</div>
              <div className="auth-field"><label>Full name</label><input type="text" placeholder="Your name"/></div>
              <div className="auth-field"><label>Email address</label><input type="email" placeholder="you@example.com"/></div>
              <div className="auth-field"><label>Password</label><input type="password" placeholder="••••••••"/></div>
              <PasswordField label="Confirm password" placeholder="••••••••"/> 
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
          <li><a href="/deals">Deals</a></li>
          <li><a href="/support">Support</a></li>
        </ul>

        <div className="nav-right">
          <div className="search-wrap" ref={searchRef}>
            <button className="nav-icon-btn" onClick={() => setSearchOpen(v => !v)}>
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
            {searchOpen && (
              <div className="search-dropdown">
                <input autoFocus type="text" placeholder="Search laptops, brands, specs..." value={searchVal} onChange={e => setSearchVal(e.target.value)}/>
                <button className="search-go">
                  <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>
            )}
          </div>

          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}>
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            {isLoggedIn && <span className="nav-badge">2</span>}
          </button>

          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}>
            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {isLoggedIn && <span className="nav-badge">3</span>}
          </button>

          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-grid-bg"/>
        <div className="hero-text">
          <div className="hero-eyebrow"><span className="eyebrow-dot"/>2026 COLLECTION — NOW LIVE</div>
          <h1 className="hero-h1">Find Your<br/><span className="accent">Perfect</span><br/>Machine.</h1>
          <p className="hero-p">Premium laptops for every ambition. Gaming, business, design, student — curated, compared, delivered.</p>
         <div className="hero-search">
  <input type="text" placeholder="Search laptops, brands, specs..." value={heroSearch} onChange={e => setHeroSearch(e.target.value)}/>
  <button onClick={() => navigate(heroSearch ? `/products?q=${heroSearch}` : '/products')}>Search</button>
</div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">2,400+</span><span className="stat-lbl">Products</span></div>
            <div className="stat-divider"/>
            <div className="stat"><span className="stat-num">48</span><span className="stat-lbl">Brands</span></div>
            <div className="stat-divider"/>
            <div className="stat"><span className="stat-num">98%</span><span className="stat-lbl">Satisfaction</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="laptop-wrap">
            <div className="laptop-glow"/>
            <div className="laptop-3d"><HeroLaptop/></div>
            <div className="chip c1"><span className="chip-dot"/>Intel Core i9-14900H</div>
            <div className="chip c2"><span className="chip-dot"/>RTX 4080 16GB</div>
            <div className="chip c3"><span className="chip-dot"/>32GB DDR5 RAM</div>
            <div className="chip c4"><span className="chip-dot"/>2TB NVMe SSD</div>
          </div>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          {[...BRANDS,...BRANDS].map((b,i) => <span key={i} className="marquee-item">{b}</span>)}
        </div>
      </div>

      <section className="section reveal" ref={addReveal}>
        <div className="section-head">
          <div className="section-head-row">
            <div><h2 className="sec-title">Shop by Category</h2><p className="sec-sub">Every machine, matched to your mission.</p></div>
            <a href="/products" className="see-all">Browse all →</a>
          </div>
        </div>
        <div className="cat-rows">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="cat-row" onClick={() => navigate(`/products?cat=${cat.name.toLowerCase()}`)}>
              <div className={`cat-logo ${cat.dark?'cat-logo-dark':''} ${cat.orange?'cat-logo-orange':''}`}>{cat.icon}</div>
              <div className="cat-row-name">{cat.name}</div>
              <div className="cat-row-brands">
                {cat.brands.map((b,i) => <span key={b} className={`cat-brand-pill ${i===0?'accent-pill':''}`}>{b}</span>)}
              </div>
              <span className="cat-row-count">{cat.count} laptops</span>
              <div className="cat-row-arrow"><svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal" style={{paddingTop:0}} ref={addReveal}>
        <div className="section-head">
          <div className="section-head-row">
            <div><h2 className="sec-title">Featured Laptops</h2><p className="sec-sub">Trending picks, hand-curated for 2026.</p></div>
            <a href="/products" className="see-all">View all →</a>
          </div>
        </div>
        <div className="products-grid">
          {PRODUCTS.map(p => (
            <div key={p.id} className="prod-card">
              <div className="prod-img" style={{background:p.bg}}>
                <span className={`prod-badge b-${p.badgeType}`}>{p.badge}</span>
                <button className="wish-btn" onClick={openModal}><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
                <LaptopSVG bg={p.bg} screenColor={p.screenColor}/>
              </div>
              <div className="prod-body">
                <div className="prod-brand">{p.brand}</div>
                <div className="prod-name">{p.name}</div>
                <div className="prod-desc">{p.desc}</div>
                <div className="prod-stars-row"><Stars count={p.rating}/><span className="rcount">({p.reviews})</span></div>
                <div className="prod-specs">{p.specs.map(s => <span key={s} className="spill">{s}</span>)}</div>
                <div className="prod-foot">
                  <div className="prod-price">
                    {p.oldPrice && <span className="price-was">${p.oldPrice.toLocaleString()}</span>}
                    <span className="price-now">${p.price.toLocaleString()}</span>
                  </div>
                  <button className="cart-btn" onClick={openModal}><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="why-section reveal" ref={addReveal}>
        <div>
          <div className="why-label">Why choose us</div>
          <h2 className="why-title">The Harbor<br/>Difference.</h2>
          <p className="why-sub">We don't just sell laptops — we match you with the right machine for your life, backed by the best service around.</p>
        </div>
        <div className="why-grid">
          {[
            { d:'M5 12h14M12 5l7 7-7 7', title:'Fast Delivery', desc:'Same-day dispatch on orders before 2pm. Tracked nationwide.' },
            { d:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', title:'Price Match', desc:'Find it cheaper? We match it — no questions asked.' },
            { d:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', title:'2-Year Warranty', desc:'All laptops covered. Hardware repairs handled by us.' },
            { d:'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z', title:'Expert Support', desc:'Live chat with a tech specialist, not a bot. Always.' },
          ].map(w => (
            <div key={w.title} className="why-card">
              <div className="why-icon"><svg viewBox="0 0 24 24"><path d={w.d}/></svg></div>
              <div className="why-card-t">{w.title}</div>
              <div className="why-card-d">{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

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
          <div className="ft-tag">Your destination for premium laptops. Curated picks, unbeatable prices, expert support.</div>
        </div>
        <div>
          <div className="ft-col-h">Shop</div>
          <ul className="ft-links">
            <li><a href="/products">All Laptops</a></li>
            <li><a href="/products?cat=gaming">Gaming</a></li>
            <li><a href="/products?cat=business">Business</a></li>
            <li><a href="/products?cat=student">Student</a></li>
            <li><a href="/deals">Deals</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-col-h">Company</div>
          <ul className="ft-links">
            <li><a href="/about">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-col-h">Support</div>
          <ul className="ft-links">
            <li><a href="/support">Contact</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        <div className="ft-bottom">
          <span className="ft-copy">© 2026 <span className="ft-accent">LaptopHarbor</span>. All rights reserved.</span>
          <span className="ft-copy">Built with precision.</span>
        </div>
      </footer>

    </div>

  );
}
