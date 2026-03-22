import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Checkout.css';

const ORDER_ITEMS = [
  { id:1, brand:'ASUS ROG', name:'Zephyrus G16 2026', specs:'i9-14900H · RTX 4080 · 32GB', price:2849, qty:1, bg:'#0a0a14', sc:'#1a1aff' },
  { id:5, brand:'APPLE', name:'MacBook Pro M4 Max 16"', specs:'M4 Max · 128GB · 4TB SSD', price:3499, qty:1, bg:'#1c1c1e', sc:'#2c2c2e' },
];

const STEPS = ['Shipping', 'Payment', 'Review'];

function LaptopSVG({ bg, sc }) {
  return (
    <svg width="64" viewBox="0 0 220 140" fill="none">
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

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [payMethod, setPayMethod] = useState('card');
  const [shipping, setShipping] = useState({
    firstName:'', lastName:'', email:'', phone:'',
    address:'', city:'', state:'', zip:'', country:'Nigeria',
  });

  const subtotal = ORDER_ITEMS.reduce((s,i) => s + i.price * i.qty, 0);
  const shippingFee = subtotal > 2000 ? 0 : 29;
  const total = subtotal + shippingFee;

  const handleShipping = e => setShipping(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const canProceed = () => {
    if (step === 0) return shipping.firstName && shipping.lastName && shipping.email && shipping.address && shipping.city;
    return true;
  };

  const next = () => { if (step < 2) setStep(s => s + 1); else navigate('/order-confirmation'); };
  const back = () => { if (step > 0) setStep(s => s - 1); else navigate('/cart'); };

  return (
    <div className="co-root">

      {/* NAV */}
      <nav className="co-nav">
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

        {/* Step indicator */}
        <div className="co-steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`co-step ${i === step ? 'co-step-active' : ''} ${i < step ? 'co-step-done' : ''}`}>
                <div className="co-step-num">
                  {i < step ? <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> : i + 1}
                </div>
                <span>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`co-step-line ${i < step ? 'co-step-line-done' : ''}`}/>}
            </React.Fragment>
          ))}
        </div>

        <div style={{width:140}}/>
      </nav>

      <div className="co-body">

        {/* LEFT — Form */}
        <div className="co-form-col">

          {/* STEP 0 — Shipping */}
          {step === 0 && (
            <div className="co-section">
              <div className="co-section-title">Shipping Information</div>
              <div className="co-grid-2">
                <div className="co-field">
                  <label>First name</label>
                  <input name="firstName" value={shipping.firstName} onChange={handleShipping} placeholder="John"/>
                </div>
                <div className="co-field">
                  <label>Last name</label>
                  <input name="lastName" value={shipping.lastName} onChange={handleShipping} placeholder="Doe"/>
                </div>
              </div>
              <div className="co-grid-2">
                <div className="co-field">
                  <label>Email address</label>
                  <input name="email" type="email" value={shipping.email} onChange={handleShipping} placeholder="you@example.com"/>
                </div>
                <div className="co-field">
                  <label>Phone number</label>
                  <input name="phone" type="tel" value={shipping.phone} onChange={handleShipping} placeholder="+234 000 0000 000"/>
                </div>
              </div>
              <div className="co-field">
                <label>Street address</label>
                <input name="address" value={shipping.address} onChange={handleShipping} placeholder="123 Main Street, Apt 4B"/>
              </div>
              <div className="co-grid-3">
                <div className="co-field">
                  <label>City</label>
                  <input name="city" value={shipping.city} onChange={handleShipping} placeholder="Lagos"/>
                </div>
                <div className="co-field">
                  <label>State</label>
                  <input name="state" value={shipping.state} onChange={handleShipping} placeholder="Lagos State"/>
                </div>
                <div className="co-field">
                  <label>ZIP / Postal</label>
                  <input name="zip" value={shipping.zip} onChange={handleShipping} placeholder="100001"/>
                </div>
              </div>
              <div className="co-field">
                <label>Country</label>
                <select name="country" value={shipping.country} onChange={handleShipping}>
                  <option>Nigeria</option>
                  <option>Ghana</option>
                  <option>Kenya</option>
                  <option>South Africa</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Delivery options */}
              <div className="co-section-title" style={{marginTop:32}}>Delivery Method</div>
              <div className="co-delivery-opts">
                <label className="co-delivery-opt co-delivery-opt-active">
                  <input type="radio" name="delivery" defaultChecked/>
                  <div className="co-delivery-info">
                    <span className="co-delivery-name">Standard Delivery</span>
                    <span className="co-delivery-eta">5–7 business days</span>
                  </div>
                  <span className="co-delivery-price">{shippingFee === 0 ? 'Free' : `$${shippingFee}`}</span>
                </label>
                <label className="co-delivery-opt">
                  <input type="radio" name="delivery"/>
                  <div className="co-delivery-info">
                    <span className="co-delivery-name">Express Delivery</span>
                    <span className="co-delivery-eta">2–3 business days</span>
                  </div>
                  <span className="co-delivery-price">$49</span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 1 — Payment */}
          {step === 1 && (
            <div className="co-section">
              <div className="co-section-title">Payment Method</div>

              <div className="co-pay-tabs">
                {[
                  { id:'card', label:'Credit / Debit Card', icon:'M1 4h22v16H1zM1 10h22' },
                  { id:'transfer', label:'Bank Transfer', icon:'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
                  { id:'cod', label:'Cash on Delivery', icon:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
                ].map(m => (
                  <button key={m.id} className={`co-pay-tab ${payMethod===m.id?'co-pay-tab-active':''}`} onClick={() => setPayMethod(m.id)}>
                    <svg viewBox="0 0 24 24"><path d={m.icon}/></svg>
                    {m.label}
                  </button>
                ))}
              </div>

              {payMethod === 'card' && (
                <div className="co-card-form">
                  <div className="co-field">
                    <label>Cardholder name</label>
                    <input placeholder="John Doe"/>
                  </div>
                  <div className="co-field">
                    <label>Card number</label>
                    <input placeholder="1234 5678 9012 3456" maxLength={19}/>
                  </div>
                  <div className="co-grid-2">
                    <div className="co-field">
                      <label>Expiry date</label>
                      <input placeholder="MM / YY" maxLength={7}/>
                    </div>
                    <div className="co-field">
                      <label>CVV</label>
                      <input placeholder="•••" maxLength={4} type="password"/>
                    </div>
                  </div>
                  <div className="co-save-card">
                    <input type="checkbox" id="saveCard"/>
                    <label htmlFor="saveCard">Save card for future purchases</label>
                  </div>
                </div>
              )}

              {payMethod === 'transfer' && (
                <div className="co-transfer-info">
                  <div className="co-transfer-row"><span>Bank</span><strong>First Bank of Nigeria</strong></div>
                  <div className="co-transfer-row"><span>Account Name</span><strong>LaptopHarbor Ltd</strong></div>
                  <div className="co-transfer-row"><span>Account Number</span><strong>0123456789</strong></div>
                  <div className="co-transfer-row"><span>Amount</span><strong>${total.toLocaleString()}</strong></div>
                  <p className="co-transfer-note">Transfer the exact amount and use your order number as reference. Your order will be processed within 24 hours of payment confirmation.</p>
                </div>
              )}

              {payMethod === 'cod' && (
                <div className="co-cod-info">
                  <svg viewBox="0 0 24 24"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                  <div>
                    <h4>Pay when your order arrives</h4>
                    <p>Have the exact amount ready. Our delivery agent will collect payment upon delivery. A small handling fee of $5 applies.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2 — Review */}
          {step === 2 && (
            <div className="co-section">
              <div className="co-section-title">Review Your Order</div>

              <div className="co-review-block">
                <div className="co-review-label">Shipping to</div>
                <p>{shipping.firstName} {shipping.lastName}</p>
                <p>{shipping.address}</p>
                <p>{shipping.city}, {shipping.state} {shipping.zip}</p>
                <p>{shipping.country}</p>
                <p>{shipping.email} · {shipping.phone}</p>
                <button className="co-review-edit" onClick={() => setStep(0)}>Edit</button>
              </div>

              <div className="co-review-block">
                <div className="co-review-label">Payment</div>
                <p>{payMethod === 'card' ? 'Credit / Debit Card ending in ••••' : payMethod === 'transfer' ? 'Bank Transfer' : 'Cash on Delivery'}</p>
                <button className="co-review-edit" onClick={() => setStep(1)}>Edit</button>
              </div>

              <div className="co-review-block">
                <div className="co-review-label">Items ({ORDER_ITEMS.length})</div>
                {ORDER_ITEMS.map(item => (
                  <div key={item.id} className="co-review-item">
                    <div className="co-review-item-img" style={{background:item.bg}}>
                      <LaptopSVG bg={item.bg} sc={item.sc}/>
                    </div>
                    <div className="co-review-item-info">
                      <div className="co-review-item-brand">{item.brand}</div>
                      <div className="co-review-item-name">{item.name}</div>
                      <div className="co-review-item-specs">{item.specs}</div>
                    </div>
                    <div className="co-review-item-price">${(item.price * item.qty).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              <div className="co-terms">
                <input type="checkbox" id="terms"/>
                <label htmlFor="terms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
              </div>
            </div>
          )}

          {/* NAV BUTTONS */}
          <div className="co-nav-btns">
            <button className="co-back-btn" onClick={back}>
              <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              {step === 0 ? 'Back to Cart' : 'Back'}
            </button>
            <button className="co-next-btn" onClick={next} disabled={!canProceed()}>
              {step === 2 ? 'Place Order' : 'Continue'}
              <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
        </div>

        {/* RIGHT — Order Summary */}
        <div className="co-summary-col">
          <div className="co-summary">
            <div className="co-summary-title">Order Summary</div>

            <div className="co-summary-items">
              {ORDER_ITEMS.map(item => (
                <div key={item.id} className="co-summary-item">
                  <div className="co-summary-item-img" style={{background:item.bg}}>
                    <LaptopSVG bg={item.bg} sc={item.sc}/>
                    <span className="co-item-qty">{item.qty}</span>
                  </div>
                  <div className="co-summary-item-info">
                    <div className="co-summary-item-name">{item.name}</div>
                    <div className="co-summary-item-specs">{item.specs}</div>
                  </div>
                  <div className="co-summary-item-price">${(item.price * item.qty).toLocaleString()}</div>
                </div>
              ))}
            </div>

            <div className="co-summary-rows">
              <div className="co-summary-row"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
              <div className="co-summary-row"><span>Shipping</span><span>{shippingFee === 0 ? 'Free' : `$${shippingFee}`}</span></div>
              <div className="co-summary-row"><span>Tax</span><span>$0</span></div>
            </div>

            <div className="co-summary-total">
              <span>Total</span>
              <span>${total.toLocaleString()}</span>
            </div>

            <div className="co-summary-trust">
              <div><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>256-bit SSL encryption</div>
              <div><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Secure & protected</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}