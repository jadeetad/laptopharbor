import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/OrderConfirmation.css';

const ORDER_ITEMS = [
  { id:1, brand:'ASUS ROG', name:'Zephyrus G16 2026', specs:'i9-14900H · RTX 4080 · 32GB', price:2849, qty:1, bg:'#0a0a14', sc:'#1a1aff' },
  { id:5, brand:'APPLE', name:'MacBook Pro M4 Max 16"', specs:'M4 Max · 128GB · 4TB SSD', price:3499, qty:1, bg:'#1c1c1e', sc:'#2c2c2e' },
];

const ORDER_NUMBER = `LH-${Math.floor(100000 + Math.random() * 900000)}`;
const DELIVERY_DATE = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' });
})();

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="72" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={sc||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
    </svg>
  );
}

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setChecked(true), 400);
    return () => clearTimeout(t);
  }, []);

  const total = ORDER_ITEMS.reduce((s,i) => s + i.price * i.qty, 0);

  return (
    <div className="oc-root">

      {/* NAV */}
      <nav className="oc-nav">
        <a href="/" className="nav-logo">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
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
      </nav>

      <div className="oc-body">

        {/* SUCCESS CARD */}
        <div className="oc-card">

          {/* Animated checkmark */}
          <div className={`oc-check-wrap ${checked ? 'oc-check-visible' : ''}`}>
            <div className="oc-check-circle">
              <svg viewBox="0 0 52 52">
                <circle className="oc-check-bg" cx="26" cy="26" r="25"/>
                <path className="oc-check-tick" fill="none" d="M14 27l8 8 16-16"/>
              </svg>
            </div>
          </div>

          <div className="oc-title">Order Placed!</div>
          <p className="oc-subtitle">Thank you for your purchase. Your order has been confirmed and is being prepared.</p>

          <div className="oc-meta">
            <div className="oc-meta-item">
              <span className="oc-meta-label">Order number</span>
              <span className="oc-meta-value">{ORDER_NUMBER}</span>
            </div>
            <div className="oc-meta-div"/>
            <div className="oc-meta-item">
              <span className="oc-meta-label">Estimated delivery</span>
              <span className="oc-meta-value">{DELIVERY_DATE}</span>
            </div>
            <div className="oc-meta-div"/>
            <div className="oc-meta-item">
              <span className="oc-meta-label">Total paid</span>
              <span className="oc-meta-value">${total.toLocaleString()}</span>
            </div>
          </div>

          {/* Order items */}
          <div className="oc-items">
            {ORDER_ITEMS.map(item => (
              <div key={item.id} className="oc-item">
                <div className="oc-item-img" style={{background: item.bg}}>
                  <LaptopSVG bg={item.bg} sc={item.sc}/>
                </div>
                <div className="oc-item-info">
                  <div className="oc-item-brand">{item.brand}</div>
                  <div className="oc-item-name">{item.name}</div>
                  <div className="oc-item-specs">{item.specs}</div>
                </div>
                <div className="oc-item-price">${(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>

          {/* Tracking timeline */}
          <div className="oc-timeline">
            <div className="oc-timeline-title">Order Status</div>
            <div className="oc-track">
              {[
                { label:'Order Placed',     done:true,  active:false },
                { label:'Confirmed',        done:true,  active:false },
                { label:'Shipped',          done:false, active:true  },
                { label:'Out for Delivery', done:false, active:false },
                { label:'Delivered',        done:false, active:false },
              ].map((s, i, arr) => (
                <React.Fragment key={s.label}>
                  <div className="oc-track-step">
                    <div className={`oc-track-dot ${s.done ? 'dot-done' : ''} ${s.active ? 'dot-active' : ''}`}>
                      {s.done && <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>}
                    </div>
                    <span className={`oc-track-label ${s.done||s.active ? 'label-active' : ''}`}>{s.label}</span>
                  </div>
                  {i < arr.length - 1 && <div className={`oc-track-line ${s.done ? 'line-done' : ''}`}/>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="oc-ctas">
            <button className="oc-btn-primary" onClick={() => navigate('/products')}>
              Continue Shopping
            </button>
            <button className="oc-btn-secondary" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>

          <p className="oc-email-note">
            A confirmation email has been sent to your email address with your order details and tracking information.
          </p>
        </div>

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