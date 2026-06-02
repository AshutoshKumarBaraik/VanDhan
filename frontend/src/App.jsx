import React, { useState, useEffect } from 'react';
import Login from './Login';
import Register from './Register';
import AddProduct from './AddProduct';
import SellerInventory from './SellerInventory'; 
import ProductGallery from './ProductGallery';
import ProductDetail from './ProductDetail'; 
import Checkout from './Checkout'; 
import MyOrders from './MyOrders';
import OurStory from './OurStory'; // Import the new OurStory component
import Journal from './Journal';   // Import the new Journal component
import './App.css';

import logo from './assets/logo.png';

// --- HERO CAROUSEL IMPORTS ---
import heroPhoto1 from './assets/herosectionphoto.png';
import heroPhoto2 from './assets/herosectionphoto2.png';
import heroPhoto3 from './assets/herosectionphoto3.png';

// Import images for helpers
import lakhBangles from './assets/lakh bangles.jpg';
import localBandi from './assets/local cloth bandi.webp';
import localShirt from './assets/local cloth shirt.webp';
import ragiCookies from './assets/ragi cookies.jpg';
import ragiLaddo from './assets/ragi laddo.webp';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // --- CAROUSEL LOGIC ---
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [heroPhoto1, heroPhoto2, heroPhoto3];

  useEffect(() => {
    if (view === 'home' && !selectedProduct) {
      const interval = setInterval(() => {
        setHeroIndex((prev) => (prev + 1) % heroImages.length);
      }, 5000); // Rotate every 5 seconds
      return () => clearInterval(interval);
    }
  }, [view, selectedProduct]);

  // --- PERSISTENCE LOGIC START ---
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("vanDhanCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("vanDhanCart", JSON.stringify(cartItems));
  }, [cartItems]);
  // --- PERSISTENCE LOGIC END ---

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const [addedProduct, setAddedProduct] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const getProductImage = (name, category) => {
    const title = name?.toLowerCase() || "";
    if (title.includes('laddo') || title.includes('laddu')) return ragiLaddo;
    if (title.includes('cookie')) return ragiCookies;
    if (title.includes('bangle') || title.includes('lakh')) return lakhBangles;
    if (title.includes('bandi')) return localBandi;
    if (title.includes('shirt')) return localShirt;
    return "https://placehold.co/500x600";
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setView('home');
    setSelectedProduct(null);
  };

  const handleLoginSuccess = (loggedInUser) => {
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    setView('home');
  };

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  const handleAddToBag = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? {...item, quantity: item.quantity + quantity} : item
        );
      }
      return [...prev, {...product, quantity}];
    });
    setAddedProduct(product);
    setIsCartOpen(true);
    setShowAddSuccess(true);
    setTimeout(() => setShowAddSuccess(false), 4000);
  };

  const handleQtyChange = (productId, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemove = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const calculateSubtotal = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const [totalCartQuantity, setTotalCartQuantity] = useState(0);
  useEffect(() => {
    setTotalCartQuantity(() => cartItems.reduce((total, item) => total + item.quantity, 0));
    console.log(cartItems);
  },[cartItems])

  const Navbar = () => (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => { setView('home'); setSelectedProduct(null); }} style={{cursor: 'pointer'}}>
        <img src={logo} alt="Van Dhan Logo" className="navbar-logo" />
        <h1 className="brand-name">VAN DHAN</h1>
      </div>
      
      <div className="nav-center-links">
          <span onClick={() => { setView('home'); setSelectedProduct(null); }}>SHOP</span>
          <span onClick={() => setView('ourstory')}>OUR STORY</span>
          {user && (
            <span onClick={() => setView('myorders')} style={{cursor: 'pointer'}}>MY ORDERS</span>
          )}
          <span onClick={() => setView('journal')}>JOURNAL</span>
      </div>

      <div className="user-profile-header">
        <div className="nav-icon-bag" onClick={() => setIsCartOpen(true)} style={{ position: 'relative', cursor: 'pointer' }}>
            <i className="fa-solid fa-bag-shopping"></i>
            {totalCartQuantity > 0 && (
              <span className="bag-count-badge">{totalCartQuantity}</span>
            )}
        </div>

        {user ? (
          <div className="user-info-text">
            <span className="welcome-msg">WELCOME, <b>{user.username}</b></span>
            <button className="logout-btn-minimal" style={{marginLeft: '15px'}} onClick={handleLogout}>LOGOUT</button>
          </div>
        ) : (
          <button className="nav-auth-btn" onClick={() => setView('login')}>SIGN IN</button>
        )}
      </div>
    </nav>
  );

  return (
    <div className="dashboard-container">
      <div className="top-banner">WE DELIVER ACROSS INDIA & INTERNATIONALLY | AUTHENTIC TRIBAL PRODUCE</div>
      <Navbar />

      {/* --- CART DRAWER --- */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header-luxury">
          <h3>Your Bag</h3>
          <span className="item-count-text">{totalCartQuantity} items</span>
          <span className="close-drawer-x" onClick={() => setIsCartOpen(false)}>×</span>
        </div>
        
        <div className="cart-items-scroll-area">
          {cartItems.length > 0 ? (
            cartItems.map(item => (
              <div key={item.id} className="luxury-cart-item">
                <div className="cart-item-left">
                  <img 
                    src={item.image_url && item.image_url !== "NONE" ? item.image_url : getProductImage(item.name, item.category)} 
                    alt={item.name} 
                    onError={(e) => { e.target.src = "https://via.placeholder.com/500x600?text=Van+Dhan+Authentic"; }}
                  />
                </div>
                <div className="cart-item-right">
                  <div className="item-header-row">
                    <p className="item-name-p">{item.name}</p>
                    <span className="remove-x" onClick={() => handleRemove(item.id)}>×</span>
                  </div>
                  <p className="item-meta-p">{item.category}</p>
                  <div className="qty-price-row-luxury">
                    <div className="qty-stepper">
                      <button onClick={() => handleQtyChange(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleQtyChange(item.id, 1)}>+</button>
                    </div>
                    <p className="item-price-p">₹{(item.price * item.quantity).toLocaleString('en-IN')}.00</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-cart-msg">Your bag is empty</div>
          )}
        </div>

        <div className="cart-footer-fixed">
          <div className="total-row-luxury">
            <span>Total</span>
            <span>₹{calculateSubtotal().toLocaleString('en-IN')}.00</span>
          </div>
          <button className="go-to-bag-btn" onClick={() => { setIsCartOpen(false); setView('checkout'); }}>
            GO TO BAG ›
          </button>
        </div>
      </div>
      {isCartOpen && <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>}

      <main className="content-area">
        {view === 'login' && <Login onLoginSuccess={handleLoginSuccess} switchToRegister={() => setView('register')} />}
        {view === 'register' && <Register switchToLogin={() => setView('login')} />}
        
        {/* --- MY ORDERS VIEW --- */}
        {view === 'myorders' && <MyOrders user={user} onBack={() => setView('home')} />}

        {/* --- OUR STORY VIEW --- */}
        {view === 'ourstory' && <OurStory onBack={() => setView('home')} />}

        {/* --- JOURNAL VIEW --- */}
        {view === 'journal' && <Journal onBack={() => setView('home')} />}

        {view === 'checkout' && (
          <Checkout 
            user={user} 
            setView={setView} 
            cartItems={cartItems} 
            subtotal={calculateSubtotal()} 
            getProductImage={getProductImage} 
            onQtyChange={handleQtyChange}
            onRemove={handleRemove}
            setTotalCartQuantity={setTotalCartQuantity}
          />
        )}

        {view === 'home' && (
          <>
            {selectedProduct ? (
              <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} onAddToBag={handleAddToBag} getProductImage={getProductImage} />
            ) : (
              <>
                <section className="hero-full-layout">
                  {/* --- UPDATED HERO CAROUSEL --- */}
                  <div className="hero-image-container" style={{ position: 'relative', width: '100%', height: '75vh', overflow: 'hidden', background: '#000' }}>
                    {heroImages.map((img, index) => (
                      <img 
                        key={index}
                        src={img} 
                        alt="Van Dhan Collective" 
                        style={{ 
                          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                          objectFit: 'cover', display: 'block', transition: 'opacity 1.5s ease-in-out',
                          opacity: index === heroIndex ? 1 : 0
                        }} 
                      />
                    ))}
                    {/* Carousel Dots */}
                    <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px' }}>
                       {heroImages.map((_, i) => (
                         <div key={i} onClick={() => setHeroIndex(i)} style={{ 
                           width: i === heroIndex ? '20px' : '8px', height: '8px', borderRadius: '10px', 
                           background: '#fff', cursor: 'pointer', transition: '0.3s' 
                         }}></div>
                       ))}
                    </div>
                  </div>

                  <div className="hero-ritual-text" style={{ padding: '100px 10%', textAlign: 'center', background: '#fff' }}>
                    <h2 className="hero-title" style={{ fontSize: '3.5rem', color: '#696969', marginBottom: '25px', letterSpacing: '10px' }}>
                      RITUALS ARE NEVER RUSHED
                    </h2>
                    <p className="hero-description" style={{ maxWidth: '850px', margin: '0 auto 45px', fontStyle: 'italic', fontSize: '1.25rem', lineHeight: '1.8', color: '#555' }}>
                      A reminder to savour the stillness between moments, pause long enough to feel, 
                      ease into your own rhythm, and take your time as life gently unfolds.
                    </p>
                    <button 
                      className="explore-btn" 
                      onClick={() => document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      SHOP LOCAL PRODUCERS →
                    </button>
                  </div>
                </section>

                {user?.role?.toUpperCase() === 'SELLER' && (
                  <section className="seller-box">
                    <h2 className="luxury-form-title" style={{textAlign: 'center', marginBottom: '40px', letterSpacing: '4px'}}>SELLER PORTAL</h2>
                    <AddProduct sellerId={user.id || user.userId} onProductAdded={triggerRefresh} />
                    <hr className="divider-gold" style={{margin: '60px auto', width: '200px'}} />
                    <SellerInventory sellerId={user.id || user.userId} refreshTrigger={refreshTrigger} />
                  </section>
                )}

                <section id="shop-section" className="customer-box">
                  <div className="section-header" style={{textAlign: 'center', padding: '60px 0'}}>
                    <h2 style={{letterSpacing: '4px'}}>SEASONAL INDULGENCES</h2>
                    <p className="subtitle" style={{color: '#888', letterSpacing: '2px'}}>AUTHENTIC FOREST GOODS SOURCED DIRECTLY FROM THE HEART OF JHARKHAND</p>
                  </div>
                  <ProductGallery 
                    refresh={refreshTrigger} 
                    onPurchase={handleAddToBag} 
                    onProductClick={(p) => setSelectedProduct(p)} 
                  />
                </section>
              </>
            )}
          </>
        )}
      </main>

      <footer className="luxury-footer" style={{padding: '80px 5% 40px', borderTop: '1px solid #eee'}}>
        <div className="footer-top" style={{textAlign: 'center', marginBottom: '60px'}}>
          <p className="subtitle" style={{letterSpacing: '3px'}}>JOIN THE RITUAL</p>
          <div className="subscribe-input-group" style={{maxWidth: '500px', margin: '20px auto', display: 'flex', borderBottom: '1px solid #ddd'}}>
            <input type="email" placeholder="ENTER YOUR EMAIL FOR UPDATES" style={{flex: 1, border: 'none', padding: '15px', outline: 'none'}} />
            <button className="subscribe-btn" style={{background: 'none', border: 'none', padding: '0 20px', cursor: 'pointer', fontWeight: 'bold'}}>JOIN</button>
          </div>
        </div>
        <div className="footer-main-links" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px'}}>
          <div className="footer-column">
            <h4>SHOP</h4>
            <ul style={{listStyle: 'none', padding: 0, fontSize: '0.8rem', color: '#666', lineHeight: '2'}}>
                <li>NEW ARRIVALS</li><li>BEST SELLERS</li><li>FOREST HONEY</li><li>CRAFTS</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>SUPPORT</h4>
            <ul style={{listStyle: 'none', padding: 0, fontSize: '0.8rem', color: '#666', lineHeight: '2'}}>
                <li>SHIPPING</li><li>RETURNS</li><li>CONTACT US</li><li>FAQs</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>STORY</h4>
            <ul style={{listStyle: 'none', padding: 0, fontSize: '0.8rem', color: '#666', lineHeight: '2'}}>
                <li>OUR MISSION</li><li>TRIBAL IMPACT</li><li>JOURNAL</li><li>CAREERS</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>FOLLOW</h4>
            <div className="social-icons" style={{display: 'flex', gap: '20px', marginTop: '10px', color: '#555'}}>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-pinterest-p"></i>
            </div>
          </div>
        </div>
        <div className="divider-gold" style={{height: '1px', background: '#e0c097', width: '50px', margin: '60px auto 20px'}}></div>
        <p className="user-meta" style={{textAlign: 'center', fontSize: '0.7rem', color: '#999'}}>© 2026 VAN DHAN AUTHENTIC JHARKHAND. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

export default App;