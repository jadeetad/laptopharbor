import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/OrderHistory.css';

const ORDERS = [
  {
    id:'LH-847291', date:'March 18, 2026', status:'Delivered', total:6348,
    items:[
      { brand:'ASUS ROG', name:'Zephyrus G16 2026', price:2849, bg:'#0a0a14', sc:'#1a1aff' },
      { brand:'APPLE',    name:'MacBook Pro M4 Max 16"', price:3499, bg:'#1c1c1e', sc:'#2c2c2e' },
    ],
    tracking:[ {label:'Order Placed',true:true},{label:'Confirmed',done:true},{label:'Shipped',done:true},{label:'Out for Delivery',done:true},{label:'Delivered',done:true} ],
  },
  {
    id:'LH-632018', date:'February 5, 2026', status:'Delivered', total:1449,
    items:[
      { brand:'DELL', name:'XPS 15 9530 OLED', price:1449, bg:'#f0f0ed', sc:'#334155' },
    ],
    tracking:[{label:'Order Placed',done:true},{label:'Confirmed',done:true},{label:'Shipped',done:true},{label:'Out for Delivery',done:true},{label:'Delivered',done:true}],
  },
  {
    id:'LH-501847', date:'January 12, 2026', status:'In Transit', total:749,
    items:[
      { brand:'LENOVO', name:'IdeaPad Slim 5i Gen 10', price:749, bg:'#eef0ff', sc:'#4455cc' },
    ],
    tracking:[{label:'Order Placed',done:true},{label:'Confirmed',done:true},{label:'Shipped',done:true},{label:'Out for Delivery',done:false},{label:'Delivered',done:false}],
  },
];

const STATUS_COLORS = { Delivered:'status-delivered', 'In Transit':'status-transit', Processing:'status-processing', Cancelled:'status-cancelled' };

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="64" viewBox="0 0 220 140" fill="none">
      <rect x="10" y="5" width="200" height="118" rx="9" fill={bg||'#111'}/>
      <rect x="16" y="11" width="188" height="106" rx="6" fill={sc||'#1a1aff'} opacity="0.85"/>
      <rect x="0" y="124" width="220" height="11" rx="3" fill={bg||'#111'}/>
    </svg>
  );
}

export default function OrderHistory() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="oh-root">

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
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></button>
          <a href="/profile" className="btn-signin">My Account</a>
        </div>
      </nav>

      <div className="oh-body">
        <div className="oh-header">
          <div>
            <h1 className="oh-title">Order History</h1>
            <p className="oh-subtitle">{ORDERS.length} orders placed</p>
          </div>
          <button className="oh-back" onClick={() => navigate('/profile')}>← Back to Profile</button>
        </div>

        <div className="oh-list">
          {ORDERS.map(order => (
            <div key={order.id} className="oh-card">

              {/* Order header */}
              <div className="oh-card-head">
                <div className="oh-card-meta">
                  <div className="oh-order-id">{order.id}</div>
                  <div className="oh-order-date">{order.date}</div>
                </div>
                <div className="oh-card-right">
                  <span className={`oh-status ${STATUS_COLORS[order.status]||''}`}>{order.status}</span>
                  <span className="oh-total">${order.total.toLocaleString()}</span>
                  <button className="oh-expand-btn" onClick={() => setExpanded(expanded===order.id ? null : order.id)}>
                    {expanded===order.id ? 'Hide details' : 'View details'}
                    <svg viewBox="0 0 24 24" style={{transform: expanded===order.id?'rotate(180deg)':'none',transition:'transform 0.25s'}}><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
              </div>

              {/* Item thumbnails row */}
              <div className="oh-items-row">
                {order.items.map((item,i) => (
                  <div key={i} className="oh-item-thumb" style={{background:item.bg}}>
                    <LaptopSVG bg={item.bg} sc={item.sc}/>
                  </div>
                ))}
                <div className="oh-items-summary">
                  {order.items.map((item,i) => (
                    <div key={i} className="oh-item-name">{item.brand} {item.name}</div>
                  ))}
                </div>
              </div>

              {/* Expanded tracking */}
              {expanded === order.id && (
                <div className="oh-expanded">
                  <div className="oh-track-title">Tracking</div>
                  <div className="oh-track">
                    {order.tracking.map((step, i, arr) => (
                      <React.Fragment key={step.label}>
                        <div className="oh-track-step">
                          <div className={`oh-track-dot ${step.done?'dot-done':''}`}>
                            {step.done && <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>}
                          </div>
                          <span className={`oh-track-label ${step.done?'label-done':''}`}>{step.label}</span>
                        </div>
                        {i < arr.length-1 && <div className={`oh-track-line ${step.done?'line-done':''}`}/>}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="oh-expanded-items">
                    {order.items.map((item,i) => (
                      <div key={i} className="oh-expanded-item">
                        <div className="oh-exp-img" style={{background:item.bg}}><LaptopSVG bg={item.bg} sc={item.sc}/></div>
                        <div className="oh-exp-info">
                          <div className="oh-exp-brand">{item.brand}</div>
                          <div className="oh-exp-name">{item.name}</div>
                        </div>
                        <div className="oh-exp-price">${item.price.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>

                  <div className="oh-actions">
                    <button className="oh-action-btn">Download Invoice</button>
                    <button className="oh-action-btn">Need Help?</button>
                    {order.status === 'Delivered' && <button className="oh-action-btn oh-reorder" onClick={() => navigate('/products')}>Buy Again</button>}
                  </div>
                </div>
              )}
            </div>
          ))}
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