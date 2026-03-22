import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/UserProfile.css';
import { useAuth } from '../context/AuthContext';

const AVATARS = [
  { id:1,  bg:'#0a0a14', color:'#1a1aff' },
  { id:2,  bg:'#1c1c1e', color:'#ffffff' },
  { id:3,  bg:'#eef0ff', color:'#1a1aff' },
  { id:4,  bg:'#0d0a0a', color:'#cc1a1a' },
  { id:5,  bg:'#0a0d0a', color:'#00cc44' },
  { id:6,  bg:'#fff0f8', color:'#cc2266' },
  { id:7,  bg:'#f5f0ff', color:'#6644cc' },
  { id:8,  bg:'#fff8f0', color:'#cc8800' },
  { id:9,  bg:'#f0fff4', color:'#228844' },
  { id:10, bg:'#0f0f12', color:'#0066cc' },
  { id:11, bg:'#fff5f0', color:'#cc5500' },
  { id:12, bg:'#f4f0f8', color:'#8833cc' },
];

const NAV_ITEMS = [
  { id:'profile',  label:'Profile',       icon:'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z' },
  { id:'orders',   label:'Order History', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  { id:'wishlist', label:'Wishlist',       icon:'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z' },
  { id:'settings', label:'Settings',      icon:'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z' },
];

export default function UserProfile() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const [activeNav, setActiveNav] = useState('profile');
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [showPicker, setShowPicker] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    firstName:'Jade', lastName:'Adeyemi',
    email:'jade@example.com', phone:'+234 812 345 6789',
    address:'14 Victoria Island', city:'Lagos', state:'Lagos State', country:'Nigeria',
  });

  const avatar = AVATARS.find(a => a.id === selectedAvatar);
  const initials = form.firstName.charAt(0) + form.lastName.charAt(0);
  const handleForm = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleNav = id => {
    if (id === 'orders') navigate('/orders');
    else if (id === 'wishlist') navigate('/wishlist');
    else setActiveNav(id);
  };

  return (
    <div className="up-root">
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
          <div className="nav-avatar" style={{background:avatar.bg,color:avatar.color}} onClick={() => navigate('/profile')}>{initials}</div>
        </div>
      </nav>

      <div className="up-body">
        <div className="up-sidebar">
          <div className="up-avatar-section">
            <div className="up-avatar" style={{background:avatar.bg,color:avatar.color}} onClick={() => setShowPicker(v=>!v)}>
              {initials}
              <div className="up-avatar-edit"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
            </div>
            <div className="up-name">{form.firstName} {form.lastName}</div>
            <div className="up-email">{form.email}</div>
          </div>

          {showPicker && (
            <div className="up-picker">
              <div className="up-picker-title">Choose avatar</div>
              <div className="up-picker-grid">
                {AVATARS.map(a => (
                  <button key={a.id} className={`up-picker-btn ${selectedAvatar===a.id?'up-picker-selected':''}`}
                    style={{background:a.bg,color:a.color}}
                    onClick={() => { setSelectedAvatar(a.id); setShowPicker(false); }}>
                    {initials}
                  </button>
                ))}
              </div>
            </div>
          )}

          <nav className="up-sidenav">
            {NAV_ITEMS.map(item => (
              <button key={item.id} className={`up-sidenav-item ${activeNav===item.id?'up-sidenav-active':''}`} onClick={() => handleNav(item.id)}>
                <svg viewBox="0 0 24 24"><path d={item.icon}/></svg>
                {item.label}
              </button>
            ))}
          </nav>
          <button className="up-logout-btn" onClick={() => { signOut(); navigate('/'); }}>
  <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
  Sign Out
</button>
        </div>

        <div className="up-main">
          {activeNav === 'profile' && (
            <div className="up-card">
              <div className="up-card-head">
                <div>
                  <div className="up-card-title">Profile Information</div>
                  <div className="up-card-sub">Update your personal details</div>
                </div>
                {saved && <div className="up-saved">✓ Saved</div>}
              </div>
              <div className="up-form">
                <div className="up-form-row">
                  <div className="up-field"><label>First name</label><input name="firstName" value={form.firstName} onChange={handleForm}/></div>
                  <div className="up-field"><label>Last name</label><input name="lastName" value={form.lastName} onChange={handleForm}/></div>
                </div>
                <div className="up-form-row">
                  <div className="up-field"><label>Email address</label><input name="email" type="email" value={form.email} onChange={handleForm}/></div>
                  <div className="up-field"><label>Phone number</label><input name="phone" value={form.phone} onChange={handleForm}/></div>
                </div>
                <div className="up-field up-field-full"><label>Street address</label><input name="address" value={form.address} onChange={handleForm}/></div>
                <div className="up-form-row">
                  <div className="up-field"><label>City</label><input name="city" value={form.city} onChange={handleForm}/></div>
                  <div className="up-field"><label>State</label><input name="state" value={form.state} onChange={handleForm}/></div>
                  <div className="up-field"><label>Country</label><input name="country" value={form.country} onChange={handleForm}/></div>
                </div>
              </div>
              <button className="up-save-btn" onClick={handleSave}>Save Changes</button>
            </div>
          )}

          {activeNav === 'settings' && (
            <div className="up-card">
              <div className="up-card-head">
                <div>
                  <div className="up-card-title">Account Settings</div>
                  <div className="up-card-sub">Manage your preferences</div>
                </div>
              </div>
              <div className="up-settings">
                {[
                  { label:'Email notifications', sub:'Order updates and offers', on:true },
                  { label:'SMS alerts', sub:'Delivery updates via SMS', on:false },
                  { label:'Two-factor authentication', sub:'Extra security for your account', on:false },
                  { label:'Newsletter', sub:'Weekly deals and new arrivals', on:true },
                ].map(s => (
                  <div key={s.label} className="up-setting-row">
                    <div>
                      <div className="up-setting-label">{s.label}</div>
                      <div className="up-setting-sub">{s.sub}</div>
                    </div>
                    <div className={`up-toggle ${s.on?'up-toggle-on':''}`}><div className="up-toggle-knob"/></div>
                  </div>
                ))}
              </div>
              <div className="up-danger">
                <div className="up-danger-label">Danger Zone</div>
                <button className="up-delete-btn">Delete Account</button>
              </div>
            </div>
          )}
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