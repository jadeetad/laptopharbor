import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Wishlist.css';

const INITIAL_WISHLIST = [
  { id:1,  brand:'ASUS ROG', name:'Zephyrus G16 2026',      specs:'i9-14900H · RTX 4080 · 32GB · 2TB', price:2849, oldPrice:3299, bg:'#0a0a14', sc:'#1a1aff', badge:'HOT'  },
  { id:5,  brand:'APPLE',    name:'MacBook Pro M4 Max 16"', specs:'M4 Max · 128GB · 4TB SSD · 16"',    price:3499, oldPrice:null, bg:'#1c1c1e', sc:'#2c2c2e', badge:'NEW'  },
  { id:9,  brand:'LENOVO',   name:'IdeaPad Slim 5i Gen 10', specs:'Intel i5 · 16GB · 512GB · 16"',     price:749,  oldPrice:null, bg:'#eef0ff', sc:'#4455cc', badge:'NEW'  },
  { id:17, brand:'DELL',     name:'XPS 13 9340 Plus',       specs:'Intel U7 · 16GB · 512GB · 13.4"',   price:1299, oldPrice:1499, bg:'#f8f8f8', sc:'#444444', badge:'SALE' },
];

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="120" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={sc||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
    </svg>
  );
}

export default function Wishlist() {
  const navigate = useNavigate();
  const [items, setItems] = useState(INITIAL_WISHLIST);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal  = () => { setModalOpen(true);  document.body.style.overflow='hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow=''; };
  const remove     = id => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div className="wl-root">

      {modalOpen && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&closeModal()}>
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
          <li><a href="/deals">Deals</a></li>
          <li><a href="/support">Support</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
          <button className="nav-icon-btn wl-nav-active"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
          <button className="nav-icon-btn" onClick={openModal}><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></button>
          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <div className="wl-body">
        <div className="wl-header">
          <div>
            <h1 className="wl-title">Wishlist</h1>
            <p className="wl-subtitle">{items.length} saved {items.length===1?'item':'items'}</p>
          </div>
          <a href="/products" className="wl-browse">Browse more →</a>
        </div>

        {items.length === 0 ? (
          <div className="wl-empty">
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            <h3>Your wishlist is empty</h3>
            <p>Save laptops you love and come back anytime</p>
            <button onClick={() => navigate('/products')}>Browse Laptops</button>
          </div>
        ) : (
          <div className="wl-grid">
            {items.map(item => (
              <div key={item.id} className="wl-card">
                <div className="wl-card-img" style={{background:item.bg}} onClick={() => navigate(`/products/${item.id}`)}>
                  {item.badge && <span className={`prod-badge b-${item.badge.toLowerCase()}`}>{item.badge}</span>}
                  <LaptopSVG bg={item.bg} sc={item.sc}/>
                </div>
                <div className="wl-card-body">
                  <div className="wl-card-brand">{item.brand}</div>
                  <div className="wl-card-name" onClick={() => navigate(`/products/${item.id}`)}>{item.name}</div>
                  <div className="wl-card-specs">{item.specs}</div>
                  <div className="wl-card-price">
                    {item.oldPrice && <span className="wl-price-old">${item.oldPrice.toLocaleString()}</span>}
                    <span className="wl-price-now">${item.price.toLocaleString()}</span>
                  </div>
                  <div className="wl-card-actions">
                    <button className="wl-move-cart" onClick={openModal}>
                      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                      Move to Cart
                    </button>
                    <button className="wl-remove" onClick={() => remove(item.id)}>
                      <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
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