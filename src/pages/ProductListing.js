import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProductListing.css';

const ALL_PRODUCTS = [
  { id:1,  brand:'ASUS',     name:'ROG Zephyrus G16 2026',     category:'Gaming',    price:2849, oldPrice:3299, rating:4, reviews:284,  badge:'HOT',  specs:{ ram:'32GB',  storage:'2TB SSD',   processor:'Intel i9',   screen:'16"' }, bg:'#0a0a14', sc:'#1a1aff' },
  { id:2,  brand:'MSI',      name:'Titan GT77 HX',             category:'Gaming',    price:3199, oldPrice:null, rating:4, reviews:156,  badge:'NEW',  specs:{ ram:'64GB',  storage:'4TB SSD',   processor:'Intel i9',   screen:'17"' }, bg:'#0d0a0a', sc:'#cc1a1a' },
  { id:3,  brand:'Razer',    name:'Blade 16 2026',             category:'Gaming',    price:2599, oldPrice:2999, rating:5, reviews:312,  badge:'SALE', specs:{ ram:'32GB',  storage:'1TB SSD',   processor:'Intel i9',   screen:'16"' }, bg:'#0a0d0a', sc:'#00cc44' },
  { id:4,  brand:'Lenovo',   name:'Legion Pro 7i Gen 9',       category:'Gaming',    price:1899, oldPrice:null, rating:4, reviews:198,  badge:'NEW',  specs:{ ram:'32GB',  storage:'1TB SSD',   processor:'Intel i7',   screen:'16"' }, bg:'#0a0a12', sc:'#4444ff' },
  { id:5,  brand:'Apple',    name:'MacBook Pro M4 Max 16"',    category:'Creator',   price:3499, oldPrice:null, rating:5, reviews:611,  badge:'NEW',  specs:{ ram:'128GB', storage:'4TB SSD',   processor:'Apple M4',   screen:'16"' }, bg:'#1c1c1e', sc:'#2c2c2e' },
  { id:6,  brand:'Apple',    name:'MacBook Pro M4 Pro 14"',    category:'Creator',   price:1999, oldPrice:null, rating:5, reviews:445,  badge:null,   specs:{ ram:'24GB',  storage:'1TB SSD',   processor:'Apple M4',   screen:'14"' }, bg:'#1c1c1e', sc:'#3a3a3c' },
  { id:7,  brand:'Dell',     name:'XPS 15 9530 OLED',          category:'Creator',   price:1449, oldPrice:1799, rating:4, reviews:398,  badge:'SALE', specs:{ ram:'16GB',  storage:'512GB SSD', processor:'Intel i7',   screen:'15"' }, bg:'#f0f0ed', sc:'#334155' },
  { id:8,  brand:'HP',       name:'Spectre x360 14 OLED',      category:'Creator',   price:1699, oldPrice:null, rating:4, reviews:223,  badge:'NEW',  specs:{ ram:'32GB',  storage:'2TB SSD',   processor:'Intel U7',   screen:'14"' }, bg:'#f5f0ff', sc:'#6644cc' },
  { id:9,  brand:'Lenovo',   name:'ThinkPad X1 Carbon Gen 13', category:'Business',  price:1899, oldPrice:null, rating:5, reviews:512,  badge:'NEW',  specs:{ ram:'32GB',  storage:'1TB SSD',   processor:'Intel U7',   screen:'14"' }, bg:'#eef0ff', sc:'#1e293b' },
  { id:10, brand:'Dell',     name:'Latitude 9450 2-in-1',      category:'Business',  price:2199, oldPrice:null, rating:4, reviews:167,  badge:null,   specs:{ ram:'32GB',  storage:'1TB SSD',   processor:'Intel U7',   screen:'14"' }, bg:'#f0f4f8', sc:'#2d4a6e' },
  { id:11, brand:'HP',       name:'EliteBook 840 G11',         category:'Business',  price:1599, oldPrice:1799, rating:4, reviews:289,  badge:'SALE', specs:{ ram:'16GB',  storage:'512GB SSD', processor:'Intel U5',   screen:'14"' }, bg:'#f0f8f4', sc:'#1e4d3a' },
  { id:12, brand:'Microsoft',name:'Surface Laptop 6',          category:'Business',  price:1499, oldPrice:null, rating:4, reviews:334,  badge:null,   specs:{ ram:'16GB',  storage:'512GB SSD', processor:'Intel U5',   screen:'13"' }, bg:'#f4f0f8', sc:'#3d2d6e' },
  { id:13, brand:'HP',       name:'Pavilion 15 Laptop',        category:'Student',   price:699,  oldPrice:849,  rating:4, reviews:876,  badge:'SALE', specs:{ ram:'16GB',  storage:'512GB SSD', processor:'AMD R5',     screen:'15"' }, bg:'#fff0f8', sc:'#cc2266' },
  { id:14, brand:'Lenovo',   name:'IdeaPad Slim 5i Gen 10',    category:'Student',   price:749,  oldPrice:null, rating:4, reviews:543,  badge:'NEW',  specs:{ ram:'16GB',  storage:'512GB SSD', processor:'Intel i5',   screen:'16"' }, bg:'#eef0ff', sc:'#4455cc' },
  { id:15, brand:'Acer',     name:'Aspire 5 A515',             category:'Student',   price:599,  oldPrice:699,  rating:3, reviews:1024, badge:'SALE', specs:{ ram:'8GB',   storage:'256GB SSD', processor:'AMD R5',     screen:'15"' }, bg:'#fff5f0', sc:'#cc5500' },
  { id:16, brand:'ASUS',     name:'VivoBook 16 OLED',          category:'Student',   price:799,  oldPrice:null, rating:4, reviews:412,  badge:null,   specs:{ ram:'16GB',  storage:'512GB SSD', processor:'AMD R7',     screen:'16"' }, bg:'#f0fff4', sc:'#228844' },
  { id:17, brand:'Dell',     name:'XPS 13 9340 Plus',          category:'Ultrabook', price:1299, oldPrice:1499, rating:5, reviews:287,  badge:'SALE', specs:{ ram:'16GB',  storage:'512GB SSD', processor:'Intel U7',   screen:'13"' }, bg:'#f8f8f8', sc:'#444444' },
  { id:18, brand:'ASUS',     name:'ZenBook 14 OLED',           category:'Ultrabook', price:1099, oldPrice:null, rating:4, reviews:356,  badge:'NEW',  specs:{ ram:'16GB',  storage:'1TB SSD',   processor:'AMD R7',     screen:'14"' }, bg:'#f0f8ff', sc:'#2266cc' },
  { id:19, brand:'LG',       name:'Gram 16 2026',              category:'Ultrabook', price:1399, oldPrice:null, rating:4, reviews:198,  badge:null,   specs:{ ram:'32GB',  storage:'1TB SSD',   processor:'Intel U7',   screen:'16"' }, bg:'#fff8f0', sc:'#cc8800' },
  { id:20, brand:'Acer',     name:'Swift 14 AI',               category:'Budget',    price:549,  oldPrice:649,  rating:3, reviews:234,  badge:'SALE', specs:{ ram:'8GB',   storage:'256GB SSD', processor:'Intel N200', screen:'14"' }, bg:'#fff0f0', sc:'#cc3300' },
  { id:21, brand:'HP',       name:'255 G10 Laptop',            category:'Budget',    price:449,  oldPrice:null, rating:3, reviews:567,  badge:null,   specs:{ ram:'8GB',   storage:'256GB SSD', processor:'AMD R3',     screen:'15"' }, bg:'#f8fff0', sc:'#558800' },
  { id:22, brand:'Lenovo',   name:'IdeaPad 1 15AMN7',          category:'Budget',    price:399,  oldPrice:499,  rating:3, reviews:789,  badge:'SALE', specs:{ ram:'8GB',   storage:'256GB SSD', processor:'AMD R5',     screen:'15"' }, bg:'#f0f8ff', sc:'#004499' },
];

const BRANDS     = ['All','ASUS','Apple','Dell','HP','Lenovo','MSI','Razer','Microsoft','LG','Acer'];
const CATEGORIES = ['All','Gaming','Business','Creator','Student','Ultrabook','Budget'];
const RAM_OPTS   = ['All','8GB','16GB','32GB','64GB','128GB'];
const SORT_OPTS  = [
  { value:'featured',  label:'Featured' },
  { value:'price-asc', label:'Price: Low → High' },
  { value:'price-desc',label:'Price: High → Low' },
  { value:'rating',    label:'Top Rated' },
];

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
      <rect x="80" y="131" width="60" height="4" rx="2" fill="rgba(0,0,0,0.15)"/>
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

export default function ProductListing() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen]   = useState(false);
  const [isLoggedIn]                = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const params = new URLSearchParams(window.location.search);
const urlCat = params.get('cat');
const urlQ   = params.get('q');
const [searchVal, setSearchVal]     = useState(urlQ || '');
const [activeCategory, setCategory] = useState(
  urlCat ? CATEGORIES.find(c => c.toLowerCase() === urlCat.toLowerCase()) || 'All' : 'All'
);
  const [activeBrand, setBrand]     = useState('All');
  const [activeRam, setRam]         = useState('All');
  const [priceRange, setPriceRange] = useState([0, 4000]);
  const [sortBy, setSortBy]         = useState('featured');
const [sortOpen, setSortOpen] = useState(false);

  const openModal  = () => { setModalOpen(true);  document.body.style.overflow='hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow=''; };

  const chips = useMemo(() => {
    const c = [];
    if (activeCategory !== 'All') c.push({ label:activeCategory, clear:()=>setCategory('All') });
    if (activeBrand    !== 'All') c.push({ label:activeBrand,    clear:()=>setBrand('All') });
    if (activeRam      !== 'All') c.push({ label:activeRam,      clear:()=>setRam('All') });
    if (priceRange[0]>0||priceRange[1]<4000) c.push({ label:`$${priceRange[0]}–$${priceRange[1]}`, clear:()=>setPriceRange([0,4000]) });
    return c;
  }, [activeCategory, activeBrand, activeRam, priceRange]);

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS.filter(p => {
      if (activeCategory!=='All' && p.category!==activeCategory) return false;
      if (activeBrand!=='All'    && p.brand!==activeBrand)       return false;
      if (activeRam!=='All'      && p.specs.ram!==activeRam)     return false;
      if (p.price<priceRange[0]  || p.price>priceRange[1])       return false;
      if (searchVal && !p.name.toLowerCase().includes(searchVal.toLowerCase()) && !p.brand.toLowerCase().includes(searchVal.toLowerCase())) return false;
      return true;
    });
    if (sortBy==='price-asc')  list = [...list].sort((a,b)=>a.price-b.price);
    if (sortBy==='price-desc') list = [...list].sort((a,b)=>b.price-a.price);
    if (sortBy==='rating')     list = [...list].sort((a,b)=>b.rating-a.rating);
    return list;
  }, [activeCategory, activeBrand, activeRam, priceRange, sortBy, searchVal]);

  const clearAll = () => { setCategory('All'); setBrand('All'); setRam('All'); setPriceRange([0,4000]); setSearchVal(''); };

  return (
    <div className="pl-root">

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

      {/* FILTER MODAL */}
      {filterOpen && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setFilterOpen(false)}>
          <div className="filter-modal">
            <div className="filter-modal-head">
              <span className="filter-modal-title">Filters</span>
              <button className="modal-x" style={{position:'static',width:32,height:32}} onClick={()=>setFilterOpen(false)}>
                <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div className="filter-group">
              <div className="filter-group-title">Category</div>
              <div className="filter-pills">{CATEGORIES.map(c=><button key={c} className={`filter-pill${activeCategory===c?' active':''}`} onClick={()=>setCategory(c)}>{c}</button>)}</div>
            </div>
            <div className="filter-group">
              <div className="filter-group-title">Brand</div>
              <div className="filter-pills">{BRANDS.map(b=><button key={b} className={`filter-pill${activeBrand===b?' active':''}`} onClick={()=>setBrand(b)}>{b}</button>)}</div>
            </div>
            <div className="filter-group">
              <div className="filter-group-title">RAM</div>
              <div className="filter-pills">{RAM_OPTS.map(r=><button key={r} className={`filter-pill${activeRam===r?' active':''}`} onClick={()=>setRam(r)}>{r}</button>)}</div>
            </div>
            <div className="filter-group">
              <div className="filter-group-title">Price — <span style={{color:'var(--accent)'}}>${priceRange[0].toLocaleString()} – ${priceRange[1].toLocaleString()}</span></div>
              <div className="price-range-wrap">
                <input type="range" min="0" max="4000" step="50" value={priceRange[0]} onChange={e=>setPriceRange([+e.target.value,priceRange[1]])} className="price-slider"/>
                <input type="range" min="0" max="4000" step="50" value={priceRange[1]} onChange={e=>setPriceRange([priceRange[0],+e.target.value])} className="price-slider"/>
              </div>
            </div>
            <div className="filter-actions">
              <button className="filter-clear" onClick={clearAll}>Clear all</button>
              <button className="filter-apply" onClick={()=>setFilterOpen(false)}>Show {filtered.length} results</button>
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
          <li><a href="/products" style={{color:'var(--accent)'}}>Products</a></li>
          <li><a href="/deals">Deals</a></li>
          <li><a href="/support">Support</a></li>
        </ul>
        <div className="nav-right">
          <button className="nav-icon-btn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
          <button className="nav-icon-btn" onClick={!isLoggedIn?openModal:undefined}><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>{isLoggedIn&&<span className="nav-badge">2</span>}</button>
          <button className="nav-icon-btn" onClick={!isLoggedIn?openModal:undefined}><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>{isLoggedIn&&<span className="nav-badge">3</span>}</button>
          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <div className="pl-body">

        {/* FILTER BAR */}
        <div className="pl-filter-bar">
          <div className="pl-filter-left">
            <button className="filter-btn" onClick={()=>setFilterOpen(true)}>
              <svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
              Filters
              {chips.length>0&&<span className="filter-count">{chips.length}</span>}
            </button>
            <div className="quick-cats">
              {CATEGORIES.map(c=><button key={c} className={`quick-cat${activeCategory===c?' active':''}`} onClick={()=>setCategory(c)}>{c}</button>)}
            </div>
          </div>
          <div className="pl-filter-right">
            <div className="pl-search">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search..." value={searchVal} onChange={e=>setSearchVal(e.target.value)}/>
            </div>
            <div className="custom-select-wrap">
  <button className="custom-select-btn" onClick={()=>setSortOpen(v=>!v)}>
    <span>{SORT_OPTS.find(o=>o.value===sortBy)?.label}</span>
    <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
  </button>
  {sortOpen&&(
    <div className="custom-select-menu">
      {SORT_OPTS.map(o=>(
        <button key={o.value} className={`custom-select-opt${sortBy===o.value?' opt-active':''}`}
          onClick={()=>{setSortBy(o.value);setSortOpen(false);}}>
          {o.label}
          {sortBy===o.value&&<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>}
        </button>
      ))}
    </div>
  )}
</div>
          </div>
        </div>

        {chips.length>0&&(
          <div className="active-chips">
            {chips.map((c,i)=>(
              <button key={i} className="active-chip" onClick={c.clear}>
                {c.label}<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            ))}
            <button className="clear-all-chip" onClick={clearAll}>Clear all</button>
          </div>
        )}

        <div className="pl-results-row">
          <span className="pl-count"><span>{filtered.length}</span> laptops found</span>
        </div>

        {filtered.length===0 ? (
          <div className="pl-empty">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <h3>No laptops found</h3>
            <p>Try adjusting your filters or search term</p>
            <button onClick={clearAll}>Clear filters</button>
          </div>
        ) : (
          <div className="pl-grid">
            {filtered.map(p=>(
              <div key={p.id} className="prod-card" onClick={()=>navigate(`/products/${p.id}`)}>
                <div className="prod-img" style={{background:p.bg}}>
                  {p.badge&&<span className={`prod-badge b-${p.badge.toLowerCase()}`}>{p.badge}</span>}
                  <button className="wish-btn" onClick={e=>{e.stopPropagation();openModal();}}>
                    <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
                  </button>
                  <LaptopSVG bg={p.bg} sc={p.sc}/>
                </div>
                <div className="prod-body">
                  <div className="prod-brand">{p.brand}</div>
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-stars-row"><Stars count={p.rating}/><span className="rcount">({p.reviews})</span></div>
                  <div className="prod-specs">
                    <span className="spill">{p.specs.processor}</span>
                    <span className="spill">{p.specs.ram}</span>
                    <span className="spill">{p.specs.storage}</span>
                    <span className="spill">{p.specs.screen}</span>
                  </div>
                  <div className="prod-foot">
                    <div className="prod-price">
                      {p.oldPrice&&<span className="price-was">${p.oldPrice.toLocaleString()}</span>}
                      <span className="price-now">${p.price.toLocaleString()}</span>
                    </div>
                    <button className="cart-btn" onClick={e=>{e.stopPropagation();openModal();}}>
                      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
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