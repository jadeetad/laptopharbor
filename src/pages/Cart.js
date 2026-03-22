import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

const INITIAL_ITEMS = [
  { id:1, brand:'ASUS ROG', name:'Zephyrus G16 2026', specs:'i9-14900H · RTX 4080 · 32GB · 2TB', price:2849, qty:1, bg:'#0a0a14', sc:'#1a1aff' },
  { id:5, brand:'APPLE',    name:'MacBook Pro M4 Max 16"', specs:'M4 Max · 128GB · 4TB SSD · 16"', price:3499, qty:1, bg:'#1c1c1e', sc:'#2c2c2e' },
];

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="90" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={sc||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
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

export default function Cart() {
  const navigate = useNavigate();
  const [isLoggedIn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const openModal  = () => { setModalOpen(true);  document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow = ''; };

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };
  const removeItem = (id) => setItems(prev => prev.filter(item => item.id !== id));

  const subtotal  = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount  = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping  = subtotal > 2000 ? 0 : 29;
  const total     = subtotal - discount + shipping;

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'HARBOR10') setPromoApplied(true);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) { openModal(); return; }
    navigate('/checkout');
  };

  return (
    <div className="cart-root">

      {/* AUTH MODAL */}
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
        <PasswordField label="Password" placeholder="••••••••"/>
        <PasswordField label="Confirm password" placeholder="••••••••"/>
        <button className="auth-btn" style={{marginTop:'6px'}}>Create Account</button>
        <div className="auth-hint">Have an account? <a href="#">Sign in →</a></div>
      </div>
    </div>
  </div>
)}

      {/* NAV */}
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
          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
          <button className="nav-icon-btn cart-nav-btn">
            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {items.length > 0 && <span className="nav-badge">{items.reduce((s,i) => s + i.qty, 0)}</span>}
          </button>
          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <div className="cart-body">

        {/* Header */}
        <div className="cart-header">
          <div>
            <h1 className="cart-title">Your Cart</h1>
            <p className="cart-subtitle">{items.length === 0 ? 'Your cart is empty' : `${items.reduce((s,i) => s + i.qty, 0)} item${items.reduce((s,i) => s+i.qty,0)!==1?'s':''} in your cart`}</p>
          </div>
          <a href="/products" className="continue-shopping">← Continue shopping</a>
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div className="cart-empty">
            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <h3>Nothing here yet</h3>
            <p>Browse our laptops and add something you love</p>
            <button onClick={() => navigate('/products')}>Browse Laptops</button>
          </div>
        ) : (
          <div className="cart-layout">

            {/* ITEMS */}
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{background: item.bg}}>
                    <LaptopSVG bg={item.bg} sc={item.sc}/>
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.brand}</div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-specs">{item.specs}</div>
                    <div className="cart-item-bottom">
                      <div className="cart-qty">
                        <button onClick={() => updateQty(item.id, -1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, +1)}>+</button>
                      </div>
                      <button className="cart-remove" onClick={() => removeItem(item.id)}>
                        <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-price">
                    <span className="cart-item-total">${(item.price * item.qty).toLocaleString()}</span>
                    {item.qty > 1 && <span className="cart-item-unit">${item.price.toLocaleString()} each</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* ORDER SUMMARY */}
            <div className="cart-summary">
              <div className="cart-summary-title">Order Summary</div>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {promoApplied && (
                  <div className="cart-summary-row cart-discount-row">
                    <span>Discount (HARBOR10)</span>
                    <span>−${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="cart-summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="free-ship">Free</span> : `$${shipping}`}</span>
                </div>
                {subtotal <= 2000 && (
                  <div className="cart-free-ship-note">
                    Add ${(2000 - subtotal).toLocaleString()} more for free shipping
                  </div>
                )}
              </div>

              {/* Promo */}
              <div className="cart-promo">
                <input
                  type="text"
                  placeholder="Promo code"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  disabled={promoApplied}
                />
                <button onClick={handlePromo} disabled={promoApplied}>
                  {promoApplied ? '✓' : 'Apply'}
                </button>
              </div>
              {promoApplied && <p className="promo-success">Promo code applied — 10% off!</p>}

              <div className="cart-summary-total">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>

              <button className="cart-checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
                <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>

              <div className="cart-trust">
                <div className="cart-trust-item"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>Secure checkout</div>
                <div className="cart-trust-item"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>2-year warranty</div>
                <div className="cart-trust-item"><svg viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>30-day returns</div>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* FOOTER */}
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