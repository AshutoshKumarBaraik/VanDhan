import React, { useState } from 'react';

const RitualIcon = ({ icon }) => (
  <i className={`fa-solid ${icon}`} style={{ color: '#d1c0a8', marginRight: '15px', fontSize: '1.2rem' }}></i>
);

function PaymentRitual({ user, cartItems, subtotal, shippingAddress, onBack, onCompleteRitual }) {
  const [selectedMethod, setSelectedMethod] = useState('Cards');
  const [details, setDetails] = useState({});

  const handleInputChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const paymentMethods = [
    { name: 'Cards', icon: 'fa-credit-card' },
    { name: 'Net Banking', icon: 'fa-building-columns' },
    { name: 'UPI / Google Pay', icon: 'fa-mobile-screen-button' },
    { name: 'Case on Delivery', icon: 'fa-hand-holding-dollar' },
  ];

  // --- NEW: ORDER GENERATION LOGIC ---
  const handlePlaceOrder = () => {
    // 1. Generate Unique IDs
    const orderId = "VD-" + Math.floor(Math.random() * 900000 + 100000);
    const trackingId = "TRK" + Math.random().toString(36).toUpperCase().substring(2, 10);
    
    // 2. Create Order Object
    const newOrder = {
        orderId,
        trackingId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        items: [...cartItems],
        total: subtotal,
        address: shippingAddress,
        paymentMode: selectedMethod,
        status: "Harvesting & Packing" // Premium status
    };

    // 3. Save to User's specific Order History in localStorage
    // We use user.id to make sure Rahul doesn't see Vimal's orders
    const userId = user?.id || user?.userId || "guest";
    const existingOrders = JSON.parse(localStorage.getItem(`orders_${userId}`)) || [];
    localStorage.setItem(`orders_${userId}`, JSON.stringify([newOrder, ...existingOrders]));

    // 4. Pass the data to the summary screen
    onCompleteRitual(newOrder); 
  };

  // Function to render the specific form based on selection
  const renderPaymentForm = () => {
    switch (selectedMethod) {
      case 'Cards':
        return (
          <div className="ritual-dynamic-form">
            <input type="text" name="cardNumber" placeholder="CARD NUMBER" onChange={handleInputChange} maxLength="16" />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="expiry" placeholder="MM/YY" onChange={handleInputChange} style={{ flex: 1 }} />
              <input type="password" name="cvv" placeholder="CVV" onChange={handleInputChange} style={{ flex: 1 }} maxLength="3" />
            </div>
            <input type="text" name="cardName" placeholder="NAME ON CARD" onChange={handleInputChange} />
          </div>
        );
      case 'Net Banking':
        return (
          <div className="ritual-dynamic-form">
            <select name="bankName" className="luxury-select-minimal" onChange={handleInputChange}>
              <option value="">SELECT YOUR BANK</option>
              <option value="HDFC">HDFC Bank</option>
              <option value="SBI">State Bank of India</option>
              <option value="ICICI">ICICI Bank</option>
              <option value="AXIS">Axis Bank</option>
            </select>
            <p className="form-hint">You will be redirected to your bank's secure portal.</p>
          </div>
        );
      case 'UPI / Google Pay':
        return (
          <div className="ritual-dynamic-form">
            <input type="text" name="upiId" placeholder="ENTER UPI ID (e.g. user@okaxis)" onChange={handleInputChange} />
            <p className="form-hint">A request will be sent to your UPI app.</p>
          </div>
        );
      case 'Case on Delivery':
        return (
          <div className="cod-ritual-msg">
            <i className="fa-solid fa-truck-fast" style={{ fontSize: '2rem', color: '#d1c0a8', marginBottom: '10px' }}></i>
            <p>Pay ₹{subtotal.toLocaleString('en-IN')}.00 in cash upon delivery.</p>
            <p className="form-hint">Please keep the exact change ready for our messenger.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="luxury-payment-container">
      <header className="payment-ritual-header">
         <button className="minimal-back-link-small" onClick={onBack}>‹ BACK TO ADDRESS</button>
         <h3 className="luxury-form-title-serif">PAYMENT RITUAL</h3>
      </header>
      
      <div className="payment-ritual-grid">
        {/* Left: Method Selection */}
        <div className="payment-methods-box">
          {paymentMethods.map(method => (
            <div 
              key={method.name} 
              className={`ritual-method-card  ${selectedMethod === method.name ? 'active-gold' : ''}`}
              style={{
                display:'flex',
                justifyContent:'space-between'
              }}
              onClick={() => setSelectedMethod(method.name)}
            >
                <div style={{display:'flex', alignItems:'center'}}>
                    <RitualIcon icon={method.icon} />
                    <p style={{textAlign:'start'}}>{method.name.toUpperCase()}</p>
                </div>
              {/* <div className={`ritual-radio ${selectedMethod === method.name ? 'radio-checked' : ''}`}></div> */}
            </div>
          ))}
        </div>

        {/* Right: Specific Form & Action */}
        <div className="payment-details-box">
          <div className="ritual-form-container">
            <p className="subtitle-premium">PAYMENT DETAILS</p>
            {renderPaymentForm()}
          </div>

          <div className="order-final-lock">
            <div className="final-sum-row-total">
              <span>TOTAL AMOUNT</span>
              <strong>₹{subtotal.toLocaleString('en-IN')}.00</strong>
            </div>
            {/* Updated onClick to handle order placement */}
            <button className="final-ritual-btn" onClick={handlePlaceOrder}>
              PLACE ORDER & PAY ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentRitual;