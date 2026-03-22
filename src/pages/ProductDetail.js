import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/ProductDetail.css';

const ALL_PRODUCTS = [
  { id:1,  brand:'ASUS',      name:'ROG Zephyrus G16 2026',     category:'Gaming',    price:2849, oldPrice:3299, rating:4, reviews:284,  badge:'HOT',  bg:'#0a0a14', sc:'#1a1aff', specs:{ processor:'Intel Core i9-14900H', ram:'32GB DDR5', storage:'2TB NVMe SSD', display:'16" QHD+ 240Hz IPS', gpu:'NVIDIA RTX 4080 16GB', battery:'90Wh, ~8hrs', os:'Windows 11 Home', weight:'1.95kg' }, description:'The ROG Zephyrus G16 is ASUS\'s flagship thin-and-light gaming laptop, combining raw power with a premium build. The 2026 edition pushes the envelope with Intel\'s latest Core i9 and NVIDIA\'s RTX 4080, wrapped in a sleek magnesium-aluminum chassis.' },
  { id:2,  brand:'MSI',       name:'Titan GT77 HX',             category:'Gaming',    price:3199, oldPrice:null, rating:4, reviews:156,  badge:'NEW',  bg:'#0d0a0a', sc:'#cc1a1a', specs:{ processor:'Intel Core i9-13980HX', ram:'64GB DDR5', storage:'4TB NVMe SSD', display:'17.3" UHD 144Hz', gpu:'NVIDIA RTX 4090 16GB', battery:'99.9Wh, ~5hrs', os:'Windows 11 Pro', weight:'3.1kg' }, description:'The MSI Titan GT77 HX is the ultimate desktop-replacement gaming laptop. Built for those who refuse to compromise, it packs a full desktop-class Core i9 processor and the top-of-the-line RTX 4090 into a bold 17-inch chassis.' },
  { id:3,  brand:'Razer',     name:'Blade 16 2026',             category:'Gaming',    price:2599, oldPrice:2999, rating:5, reviews:312,  badge:'SALE', bg:'#0a0d0a', sc:'#00cc44', specs:{ processor:'Intel Core i9-14900HX', ram:'32GB DDR5', storage:'1TB NVMe SSD', display:'16" QHD+ 240Hz OLED', gpu:'NVIDIA RTX 4080 12GB', battery:'95.2Wh, ~7hrs', os:'Windows 11 Home', weight:'2.17kg' }, description:'The Razer Blade 16 is the pinnacle of gaming laptop design. With a stunning QHD+ OLED display and precision-engineered chassis, it delivers an unmatched blend of performance and aesthetics.' },
  { id:4,  brand:'Lenovo',    name:'Legion Pro 7i Gen 9',       category:'Gaming',    price:1899, oldPrice:null, rating:4, reviews:198,  badge:'NEW',  bg:'#0a0a12', sc:'#4444ff', specs:{ processor:'Intel Core i7-14700HX', ram:'32GB DDR5', storage:'1TB NVMe SSD', display:'16" WQXGA 240Hz IPS', gpu:'NVIDIA RTX 4070 8GB', battery:'80Wh, ~6hrs', os:'Windows 11 Home', weight:'2.5kg' }, description:'The Lenovo Legion Pro 7i Gen 9 delivers exceptional gaming performance at a competitive price point. With Legion\'s signature thermal design and a brilliant 240Hz display, it\'s built for serious gamers.' },
  { id:5,  brand:'Apple',     name:'MacBook Pro M4 Max 16"',    category:'Creator',   price:3499, oldPrice:null, rating:5, reviews:611,  badge:'NEW',  bg:'#1c1c1e', sc:'#2c2c2e', specs:{ processor:'Apple M4 Max (16-core)', ram:'128GB Unified Memory', storage:'4TB SSD', display:'16.2" Liquid Retina XDR', gpu:'40-core GPU', battery:'100Wh, ~22hrs', os:'macOS Sequoia', weight:'2.14kg' }, description:'The MacBook Pro with M4 Max is the most powerful Mac laptop ever made. Designed for creative professionals who demand the absolute best, it delivers extraordinary performance with incredible efficiency.' },
  { id:6,  brand:'Apple',     name:'MacBook Pro M4 Pro 14"',    category:'Creator',   price:1999, oldPrice:null, rating:5, reviews:445,  badge:null,   bg:'#1c1c1e', sc:'#3a3a3c', specs:{ processor:'Apple M4 Pro (14-core)', ram:'24GB Unified Memory', storage:'1TB SSD', display:'14.2" Liquid Retina XDR', gpu:'20-core GPU', battery:'72Wh, ~18hrs', os:'macOS Sequoia', weight:'1.61kg' }, description:'The 14-inch MacBook Pro with M4 Pro brings pro-level performance to a compact, portable form factor. Perfect for developers, designers and content creators on the move.' },
  { id:7,  brand:'Dell',      name:'XPS 15 9530 OLED',          category:'Creator',   price:1449, oldPrice:1799, rating:4, reviews:398,  badge:'SALE', bg:'#f0f0ed', sc:'#334155', specs:{ processor:'Intel Core i7-13700H', ram:'16GB DDR5', storage:'512GB NVMe SSD', display:'15.6" 3.5K OLED Touch', gpu:'NVIDIA RTX 4060 8GB', battery:'86Wh, ~9hrs', os:'Windows 11 Home', weight:'1.86kg' }, description:'The Dell XPS 15 combines a stunning 3.5K OLED display with capable discrete graphics in a thin, premium chassis. It\'s the go-to choice for creative professionals who work on the Windows ecosystem.' },
  { id:8,  brand:'HP',        name:'Spectre x360 14 OLED',      category:'Creator',   price:1699, oldPrice:null, rating:4, reviews:223,  badge:'NEW',  bg:'#f5f0ff', sc:'#6644cc', specs:{ processor:'Intel Core Ultra 7 155H', ram:'32GB LPDDR5', storage:'2TB NVMe SSD', display:'14" 2.8K OLED Touch 120Hz', gpu:'Intel Arc Graphics', battery:'83Wh, ~17hrs', os:'Windows 11 Home', weight:'1.41kg' }, description:'The HP Spectre x360 14 is a premium 2-in-1 convertible that excels at both productivity and creativity. Its OLED touchscreen and exceptional battery life make it one of the most versatile laptops available.' },
  { id:9,  brand:'Lenovo',    name:'ThinkPad X1 Carbon Gen 13', category:'Business',  price:1899, oldPrice:null, rating:5, reviews:512,  badge:'NEW',  bg:'#eef0ff', sc:'#1e293b', specs:{ processor:'Intel Core Ultra 7 165H', ram:'32GB LPDDR5', storage:'1TB NVMe SSD', display:'14" 2.8K IPS Anti-glare', gpu:'Intel Arc Graphics', battery:'57Wh, ~15hrs', os:'Windows 11 Pro', weight:'1.12kg' }, description:'The ThinkPad X1 Carbon is Lenovo\'s iconic ultra-light business laptop, now in its 13th generation. At just 1.12kg, it\'s one of the lightest 14-inch business laptops available without sacrificing durability or performance.' },
  { id:10, brand:'Dell',      name:'Latitude 9450 2-in-1',      category:'Business',  price:2199, oldPrice:null, rating:4, reviews:167,  badge:null,   bg:'#f0f4f8', sc:'#2d4a6e', specs:{ processor:'Intel Core Ultra 7 165H', ram:'32GB LPDDR5x', storage:'1TB NVMe SSD', display:'14" 2.8K OLED Touch', gpu:'Intel Arc Graphics', battery:'65Wh, ~14hrs', os:'Windows 11 Pro', weight:'1.35kg' }, description:'The Dell Latitude 9450 2-in-1 is Dell\'s premium business convertible. Built for executives and road warriors, it combines enterprise-grade security features with a beautiful OLED display.' },
  { id:11, brand:'HP',        name:'EliteBook 840 G11',         category:'Business',  price:1599, oldPrice:1799, rating:4, reviews:289,  badge:'SALE', bg:'#f0f8f4', sc:'#1e4d3a', specs:{ processor:'Intel Core Ultra 5 135U', ram:'16GB LPDDR5', storage:'512GB NVMe SSD', display:'14" WUXGA IPS Sure View', gpu:'Intel Graphics', battery:'51Wh, ~13hrs', os:'Windows 11 Pro', weight:'1.4kg' }, description:'The HP EliteBook 840 G11 is a reliable business workhorse with enterprise-grade security and manageability. HP\'s Sure View privacy screen makes it ideal for professionals working in public spaces.' },
  { id:12, brand:'Microsoft', name:'Surface Laptop 6',          category:'Business',  price:1499, oldPrice:null, rating:4, reviews:334,  badge:null,   bg:'#f4f0f8', sc:'#3d2d6e', specs:{ processor:'Intel Core Ultra 5 135H', ram:'16GB LPDDR5x', storage:'512GB SSD', display:'13.5" PixelSense 2256x1504', gpu:'Intel Arc Graphics', battery:'54Wh, ~17hrs', os:'Windows 11 Home', weight:'1.34kg' }, description:'The Microsoft Surface Laptop 6 is the cleanest, most refined laptop in the Surface lineup. With its premium alcantara or metal finish and perfectly tuned PixelSense display, it\'s Windows at its most elegant.' },
  { id:13, brand:'HP',        name:'Pavilion 15 Laptop',        category:'Student',   price:699,  oldPrice:849,  rating:4, reviews:876,  badge:'SALE', bg:'#fff0f8', sc:'#cc2266', specs:{ processor:'AMD Ryzen 5 7530U', ram:'16GB DDR4', storage:'512GB NVMe SSD', display:'15.6" FHD IPS 250nits', gpu:'AMD Radeon Graphics', battery:'41Wh, ~7hrs', os:'Windows 11 Home', weight:'1.75kg' }, description:'The HP Pavilion 15 is the perfect student companion. It offers solid everyday performance at an accessible price, with enough power to handle coursework, video calls, and light creative projects.' },
  { id:14, brand:'Lenovo',    name:'IdeaPad Slim 5i Gen 10',    category:'Student',   price:749,  oldPrice:null, rating:4, reviews:543,  badge:'NEW',  bg:'#eef0ff', sc:'#4455cc', specs:{ processor:'Intel Core i5-1335U', ram:'16GB LPDDR5', storage:'512GB NVMe SSD', display:'16" WUXGA IPS 300nits', gpu:'Intel Iris Xe', battery:'60Wh, ~10hrs', os:'Windows 11 Home', weight:'1.67kg' }, description:'The Lenovo IdeaPad Slim 5i Gen 10 is a well-rounded student laptop that punches above its weight class. A large 16-inch display, solid battery life and modern Intel processor make it great value for students.' },
  { id:15, brand:'Acer',      name:'Aspire 5 A515',             category:'Student',   price:599,  oldPrice:699,  rating:3, reviews:1024, badge:'SALE', bg:'#fff5f0', sc:'#cc5500', specs:{ processor:'AMD Ryzen 5 7520U', ram:'8GB LPDDR5', storage:'256GB NVMe SSD', display:'15.6" FHD IPS', gpu:'AMD Radeon 610M', battery:'50Wh, ~8hrs', os:'Windows 11 Home', weight:'1.8kg' }, description:'The Acer Aspire 5 is one of the best budget laptops for students who need a reliable daily driver. It covers all the basics well — solid display, adequate performance, and a comfortable keyboard.' },
  { id:16, brand:'ASUS',      name:'VivoBook 16 OLED',          category:'Student',   price:799,  oldPrice:null, rating:4, reviews:412,  badge:null,   bg:'#f0fff4', sc:'#228844', specs:{ processor:'AMD Ryzen 7 7730U', ram:'16GB DDR4', storage:'512GB NVMe SSD', display:'16" FHD+ OLED 60Hz', gpu:'AMD Radeon Graphics', battery:'50Wh, ~8hrs', os:'Windows 11 Home', weight:'1.88kg' }, description:'The ASUS VivoBook 16 OLED brings a premium OLED display to the student budget segment. Vivid colors and deep blacks make it stand out for students who watch a lot of content or study design.' },
  { id:17, brand:'Dell',      name:'XPS 13 9340 Plus',          category:'Ultrabook', price:1299, oldPrice:1499, rating:5, reviews:287,  badge:'SALE', bg:'#f8f8f8', sc:'#444444', specs:{ processor:'Intel Core Ultra 7 165H', ram:'16GB LPDDR5x', storage:'512GB NVMe SSD', display:'13.4" FHD+ InfinityEdge', gpu:'Intel Arc Graphics', battery:'55Wh, ~12hrs', os:'Windows 11 Home', weight:'1.17kg' }, description:'The Dell XPS 13 Plus is Dell\'s most futuristic laptop design, with a seamless glass touchpad and capacitive function row. It\'s ultra-portable, beautifully built, and powerful enough for demanding workloads.' },
  { id:18, brand:'ASUS',      name:'ZenBook 14 OLED',           category:'Ultrabook', price:1099, oldPrice:null, rating:4, reviews:356,  badge:'NEW',  bg:'#f0f8ff', sc:'#2266cc', specs:{ processor:'AMD Ryzen 7 7745HX', ram:'16GB LPDDR5', storage:'1TB NVMe SSD', display:'14" 2.8K OLED 90Hz', gpu:'AMD Radeon 780M', battery:'75Wh, ~11hrs', os:'Windows 11 Home', weight:'1.39kg' }, description:'The ASUS ZenBook 14 OLED delivers a stunning 2.8K OLED display in a slim, lightweight package. Its combination of AMD Ryzen performance and beautiful display makes it one of the best ultrabooks at its price.' },
  { id:19, brand:'LG',        name:'Gram 16 2026',              category:'Ultrabook', price:1399, oldPrice:null, rating:4, reviews:198,  badge:null,   bg:'#fff8f0', sc:'#cc8800', specs:{ processor:'Intel Core Ultra 7 155H', ram:'32GB LPDDR5', storage:'1TB NVMe SSD', display:'16" WQXGA IPS Anti-glare', gpu:'Intel Arc Graphics', battery:'80Wh, ~22hrs', os:'Windows 11 Home', weight:'1.19kg' }, description:'The LG Gram 16 is legendary for its featherlight weight and extraordinary battery life. MIL-SPEC certified for durability, it\'s the ideal laptop for frequent travelers who need all-day power.' },
  { id:20, brand:'Acer',      name:'Swift 14 AI',               category:'Budget',    price:549,  oldPrice:649,  rating:3, reviews:234,  badge:'SALE', bg:'#fff0f0', sc:'#cc3300', specs:{ processor:'Intel Core i3-N305', ram:'8GB LPDDR5', storage:'256GB NVMe SSD', display:'14" FHD IPS 100% sRGB', gpu:'Intel UHD Graphics', battery:'65Wh, ~12hrs', os:'Windows 11 Home', weight:'1.39kg' }, description:'The Acer Swift 14 AI offers surprising value at its price point. A slim design, decent display and long battery life make it a solid choice for basic productivity tasks on a tight budget.' },
  { id:21, brand:'HP',        name:'255 G10 Laptop',            category:'Budget',    price:449,  oldPrice:null, rating:3, reviews:567,  badge:null,   bg:'#f8fff0', sc:'#558800', specs:{ processor:'AMD Ryzen 3 7330U', ram:'8GB DDR4', storage:'256GB NVMe SSD', display:'15.6" FHD IPS', gpu:'AMD Radeon Graphics', battery:'41Wh, ~7hrs', os:'Windows 11 Home', weight:'1.78kg' }, description:'The HP 255 G10 is a no-frills budget laptop that gets the job done. Best suited for basic tasks like web browsing, document editing, and video calls, it\'s a sensible entry-level option.' },
  { id:22, brand:'Lenovo',    name:'IdeaPad 1 15AMN7',          category:'Budget',    price:399,  oldPrice:499,  rating:3, reviews:789,  badge:'SALE', bg:'#f0f8ff', sc:'#004499', specs:{ processor:'AMD Ryzen 5 7520U', ram:'8GB LPDDR5', storage:'256GB NVMe SSD', display:'15.6" FHD IPS', gpu:'AMD Radeon 610M', battery:'38Wh, ~6hrs', os:'Windows 11 Home in S mode', weight:'1.62kg' }, description:'The Lenovo IdeaPad 1 is the most affordable option in our lineup. It handles everyday computing tasks adequately and is ideal for students or first-time laptop owners who need the basics covered.' },
];

const RELATED_COUNT = 4;

function Stars({ count, large }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={large ? 'star star-lg' : 'star'} viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            className={i <= count ? 'star-filled' : 'star-empty'}/>
        </svg>
      ))}
    </div>
  );
}

function LaptopSVG({ bg, sc, size = 200 }) {
  return (
    <svg width={size} viewBox="0 0 220 140" fill="none">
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

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [isLoggedIn] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [wishlisted, setWishlisted] = useState(false);

  const product = ALL_PRODUCTS.find(p => p.id === parseInt(id));

  const openModal  = () => { setModalOpen(true);  document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setModalOpen(false); document.body.style.overflow = ''; };

  const handleWishlist = () => { if (!isLoggedIn) { openModal(); return; } setWishlisted(v => !v); };
  const handleCart     = () => { if (!isLoggedIn) { openModal(); return; } };

  const related = ALL_PRODUCTS.filter(p => p.id !== product?.id && p.category === product?.category).slice(0, RELATED_COUNT);

  if (!product) return (
    <div className="pd-notfound">
      <h2>Product not found</h2>
      <button onClick={() => navigate('/products')}>← Back to products</button>
    </div>
  );

  return (
    <div className="pd-root">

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
          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>{isLoggedIn && <span className="nav-badge">2</span>}</button>
          <button className="nav-icon-btn" onClick={!isLoggedIn ? openModal : undefined}><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>{isLoggedIn && <span className="nav-badge">3</span>}</button>
          <button className="btn-signin" onClick={openModal}>Sign In</button>
        </div>
      </nav>

      <div className="pd-body">

        {/* BREADCRUMB */}
        <div className="breadcrumb">
          <button onClick={() => navigate('/')}>Home</button>
          <span>›</span>
          <button onClick={() => navigate('/products')}>Products</button>
          <span>›</span>
          <button onClick={() => navigate(`/products?cat=${product.category}`)}>{product.category}</button>
          <span>›</span>
          <span className="breadcrumb-current">{product.name}</span>
        </div>

        {/* MAIN PRODUCT SECTION */}
        <div className="pd-main">

          {/* LEFT — Image */}
          <div className="pd-image-col">
            <div className="pd-image-main" style={{background: product.bg}}>
              {product.badge && <span className={`prod-badge b-${product.badge.toLowerCase()}`}>{product.badge}</span>}
              <LaptopSVG bg={product.bg} sc={product.sc} size={280}/>
            </div>
            <div className="pd-image-thumbs">
              {[1,2,3].map(i => (
                <div key={i} className={`pd-thumb ${i===1?'pd-thumb-active':''}`} style={{background: product.bg}}>
                  <LaptopSVG bg={product.bg} sc={product.sc} size={60}/>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Info */}
          <div className="pd-info-col">
            <div className="pd-brand-badge">{product.brand}</div>
            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-rating-row">
              <Stars count={product.rating} large/>
              <span className="pd-rating-num">{product.rating}.0</span>
              <span className="pd-reviews">({product.reviews} reviews)</span>
              <span className="pd-in-stock">● In Stock</span>
            </div>

            <div className="pd-price-row">
              {product.oldPrice && <span className="pd-price-old">${product.oldPrice.toLocaleString()}</span>}
              <span className="pd-price-now">${product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="pd-discount">
                  {Math.round((1 - product.price / product.oldPrice) * 100)}% off
                </span>
              )}
            </div>

            {/* Key specs */}
            <div className="pd-key-specs">
              {Object.entries(product.specs).slice(0,4).map(([k,v]) => (
                <div key={k} className="pd-spec-pill">
                  <span className="pd-spec-key">{k}</span>
                  <span className="pd-spec-val">{v}</span>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="pd-qty-row">
              <span className="pd-qty-label">Quantity</span>
              <div className="pd-qty">
                <button onClick={() => setQty(q => Math.max(1, q-1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q+1)}>+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="pd-ctas">
              <button className="pd-add-cart" onClick={handleCart}>
                <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                Add to Cart
              </button>
              <button className={`pd-wishlist ${wishlisted ? 'wishlisted' : ''}`} onClick={handleWishlist}>
                <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="pd-trust">
              {[
                { icon:'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', text:'2-Year Warranty' },
                { icon:'M5 12h14M12 5l7 7-7 7',                          text:'Free Delivery' },
                { icon:'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', text:'30-Day Returns' },
              ].map(t => (
                <div key={t.text} className="pd-trust-item">
                  <svg viewBox="0 0 24 24"><path d={t.icon}/></svg>
                  <span>{t.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="pd-tabs-section">
          <div className="pd-tabs">
            {['description','specifications','reviews'].map(tab => (
              <button key={tab} className={`pd-tab ${activeTab===tab?'pd-tab-active':''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="pd-tab-content">
            {activeTab === 'description' && (
              <p className="pd-description">{product.description}</p>
            )}
            {activeTab === 'specifications' && (
              <div className="pd-specs-table">
                {Object.entries(product.specs).map(([k,v]) => (
                  <div key={k} className="pd-spec-row">
                    <span className="pd-spec-label">{k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <span className="pd-spec-value">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="pd-reviews-section">
                <div className="pd-review-summary">
                  <div className="pd-review-score">{product.rating}.0</div>
                  <div>
                    <Stars count={product.rating} large/>
                    <p className="pd-review-count">Based on {product.reviews} reviews</p>
                  </div>
                </div>
                <div className="pd-review-placeholder">
                  <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                  <p>Reviews will appear here once connected to the database.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="pd-related">
            <h2 className="pd-related-title">More in {product.category}</h2>
            <div className="pd-related-grid">
              {related.map(p => (
                <div key={p.id} className="prod-card" onClick={() => navigate(`/products/${p.id}`)}>
                  <div className="prod-img" style={{background: p.bg}}>
                    {p.badge && <span className={`prod-badge b-${p.badge.toLowerCase()}`}>{p.badge}</span>}
                    <LaptopSVG bg={p.bg} sc={p.sc} size={120}/>
                  </div>
                  <div className="prod-body">
                    <div className="prod-brand">{p.brand}</div>
                    <div className="prod-name">{p.name}</div>
                    <div className="prod-stars-row"><Stars count={p.rating}/><span className="rcount">({p.reviews})</span></div>
                    <div className="prod-foot">
                      <div className="prod-price">
                        {p.oldPrice && <span className="price-was">${p.oldPrice.toLocaleString()}</span>}
                        <span className="price-now">${p.price.toLocaleString()}</span>
                      </div>
                      <button className="cart-btn" onClick={e => { e.stopPropagation(); openModal(); }}>
                        <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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