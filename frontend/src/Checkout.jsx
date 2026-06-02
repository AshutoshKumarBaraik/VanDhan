import React, { useState } from 'react';
import AddressForm from './AddressForm';
import PaymentRitual from './PaymentRitual';
import OrderSummary from './OrderSummary'; // Make sure to create this component next

// For the premium feel, use Icons for the summary
const SummaryIcon = ({ icon }) => (
  <i className={`fa-solid ${icon}`} style={{ color: '#d1c0a8', marginRight: '10px', fontSize: '1rem' }}></i>
);

function Checkout({ user, setView, cartItems, subtotal, getProductImage, onQtyChange, onRemove, setTotalCartQuantity }) {
  // --- STATE FOR CHECKOUT STEPS ---
  const [step, setStep] = useState(1); // 1: Bag, 2: Address, 3: Payment
  const [shippingAddress, setShippingAddress] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null); // To store final receipt data

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // --- PROTECTED REDIRECT LOGIC ---
  const handleProceedToAddress = () => {
    if (!user) {
      alert("Bhaiya, please Sign In to provide your shipping address.");
      setView('login'); 
      return;
    }
    setStep(2); 
  };

  const handleAddressSubmit = (data) => {
    setShippingAddress(data);
    setStep(3); 
    console.log("Shipping to:", data);
  };

  // --- IF ORDER IS FINISHED, SHOW SUMMARY RITUAL ---
  if (completedOrder) {
    window.scrollTo({top:0, behavior:'smooth'});
    localStorage.removeItem("vanDhanCart");
    setTotalCartQuantity(0);
    return (
      <OrderSummary 
        order={completedOrder} 
        onContinue={() => {
          
          window.location.reload(); // Refresh to clear state and return home
        }} 
      />
    );
  }

  return (
    <div className="luxury-checkout-page">
      {/* 1. CLEAN PROGRESS STEPPER */}
      <header className="checkout-rituals-header">
        <button className="minimal-back-link" onClick={() => window.location.reload()}>
          ‹ BACK TO SHOP
        </button>
        <div className="checkout-stepper-new">
          <span className={`step ${step === 1 ? 'active' : ''}`}>SHOPPING BAG</span>
          <span className="step-divider">•</span>
          <span className={`step ${step === 2 ? 'active' : ''}`}>ADDRESS</span>
          <span className="step-divider">•</span>
          <span className={`step ${step === 3 ? 'active' : ''}`}>PAYMENT</span>
        </div>
        <div className="spacer-pdp-nav"></div>
      </header>

      {/* 2. THE MAIN TWO-COLUMN SPLIT */}
      <div className="luxury-checkout-grid">
        
        {/* LEFT COLUMN: CHANGES BASED ON STEP */}
        <div className="checkout-main-content">
          
          {/* STEP 1: SHOPPING BAG VIEW */}
          {step === 1 && (
            <div className="checkout-items-section">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id} className="checkout-premium-card">
                    <div className="prod-img-box-luxury">
                      <img 
                        src={item.image_url && item.image_url !== "NONE" ? item.image_url : getProductImage(item.name, item.category)} 
                        alt={item.name} 
                        className="pdp-style-img"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/500x600?text=Van+Dhan+Authentic";
                        }}
                      />
                    </div>
                    <div className="prod-details-box-luxury">
                      <div className="prod-header-row-luxury">
                        <h4 className="luxury-title-serif">{item.name.toUpperCase()}</h4>
                      </div>
                      <p className="prod-category-meta">{item.category.toUpperCase()} | SOURCED FROM JHARKHAND</p>
                      
                      <div className="prod-controls-row-luxury">
                        <div style={{display:'flex', gap:10, alignItems:'center'}}>
                          <div className="luxury-mini-qty-stepper">
                            <button onClick={() => onQtyChange(item.id, -1)}>
                              <i className="fa-solid fa-minus"></i>
                            </button>
                            <span className="qty-num">{item.quantity}</span>
                            <button onClick={() => onQtyChange(item.id, 1)}>
                              <i className="fa-solid fa-plus"></i>
                            </button>
                          </div>
                          <span 
                            className="luxury-remove-action" 
                            onClick={() => onRemove(item.id)}
                            style={{ cursor: 'pointer', fontWeight:'bold' }}
                          >
                            X
                          </span>
                        </div>
                        <p className="prod-final-price-luxury">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}.00
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-cart-rituals">
                  <p className="empty-msg">YOUR BAG IS AWAITING ITS FIRST CURATION.</p>
                  <button className="explore-btn-gold" onClick={() => window.location.reload()}>EXPLORE COLLECTION</button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: ADDRESS FORM VIEW */}
          {step === 2 && (
            <AddressForm 
              user={user} 
              onBack={() => setStep(1)} 
              onNext={handleAddressSubmit} 
            />
          )}

          {/* STEP 3: PAYMENT RITUAL VIEW */}
          {step === 3 && (
            <PaymentRitual 
              user={user} // Passed logged-in user to save order history
              cartItems={cartItems}
              subtotal={subtotal}
              shippingAddress={shippingAddress}
              onBack={() => setStep(2)}
              onCompleteRitual={(orderData) => {
                // Instead of immediate reload, show the summary view
                setCompletedOrder(orderData);
                
              }}
            />
          )}
        </div>

        {/* RIGHT COLUMN: THE FIXED SUMMARY */}
        <aside className="checkout-summary-section">
          <div className="order-summary-box-luxury">
            <h3 className="luxury-summary-title">ORDER SUMMARY</h3>
            <div className="summary-line-item">
              <span><SummaryIcon icon="fa-list-ul" /> SUB-TOTAL ({totalItems} Items)</span>
              <span className="amount-luxury">₹{subtotal.toLocaleString('en-IN')}.00</span>
            </div>
            <div className="summary-line-item">
              <span><SummaryIcon icon="fa-truck-fast" /> SHIPPING (FIXED RATE)</span>
              <span className="free-text-luxury">GRATIS</span>
            </div>
            <hr className="luxury-divider" />
            <div className="summary-line-item total-line-luxury">
              <strong>TOTAL PRICE</strong>
              <strong className="final-amount-luxury">₹{subtotal.toLocaleString('en-IN')}.00</strong>
            </div>
            
            {/* BUTTON TOGGLES BASED ON STEP */}
            {step === 1 && cartItems.length > 0 && (
              <button className="go-to-bag-btn-luxury" onClick={handleProceedToAddress}>
                  PROCEED TO ADDRESS ›
              </button>
            )}

            <p className="secure-checkout-rituals">
              <i className="fa-solid fa-lock" style={{marginRight: '8px'}}></i> 100% SECURE CHECKOUT
            </p>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default Checkout;