import React, { useState, useEffect } from 'react';

function AddressForm({ user, onBack, onNext }) {
  // Load saved addresses from localStorage (specific to this user)
  const [savedAddresses, setSavedAddresses] = useState(() => {
    const data = localStorage.getItem(`addresses_${user?.id}`);
    return data ? JSON.parse(data) : [];
  });

  const [showForm, setShowForm] = useState(savedAddresses.length === 0);
  const [formData, setFormData] = useState({
    fullName: '', phone: '', pincode: '', locality: '', address: '', city: '', state: 'Jharkhand'
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save address if it's new and limit is not reached (Max 4)
    let updatedAddresses = [...savedAddresses];
    const isAlreadySaved = savedAddresses.some(a => a.address === formData.address);

    if (!isAlreadySaved) {
      if (updatedAddresses.length >= 4) {
        // Remove oldest if limit reached, or just alert
        alert("Bhaiya, you can store at most 4 addresses. Oldest one will be replaced.");
        updatedAddresses.shift(); 
      }
      updatedAddresses.push(formData);
      localStorage.setItem(`addresses_${user?.id}`, JSON.stringify(updatedAddresses));
      setSavedAddresses(updatedAddresses);
    }

    onNext(formData);
  };

  const selectSavedAddress = (addr) => {
    setFormData(addr);
    onNext(addr);
  };

  return (
    <div className="luxury-address-container">
      <h3 className="luxury-form-title-small">SHIPPING RITUAL</h3>

      {/* --- SAVED ADDRESSES SECTION --- */}
      {savedAddresses.length > 0 && (
        <div className="saved-addresses-list">
          <p className="subtitle-mini">SELECT A SAVED DESTINATION</p>
          <div className="address-grid-luxury">
            {savedAddresses.map((addr, index) => (
              <div key={index} className="address-card-mini" onClick={() => selectSavedAddress(addr)}>
                <strong>{addr.fullName}</strong>
                <p>{addr.address.substring(0, 30)}...</p>
                <button className="use-this-btn">USE THIS ›</button>
              </div>
            ))}
            
            {savedAddresses.length < 4 && !showForm && (
              <div className="address-card-mini add-new-card" onClick={() => setShowForm(true)}>
                <span>+ ADD NEW</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- THE FORM (Shown if no addresses or user wants to add new) --- */}
      {showForm && (
        <form className="luxury-address-form" onSubmit={handleSubmit}>
          <div className="form-row-split">
            <input type="text" name="fullName" placeholder="FULL NAME*" required onChange={handleChange} />
            <input type="text" name="phone" placeholder="MOBILE NUMBER*" required onChange={handleChange} />
          </div>
          <textarea name="address" placeholder="ADDRESS*" rows="2" required onChange={handleChange}></textarea>
          <div className="form-row-split">
            <input type="text" name="city" placeholder="CITY*" required onChange={handleChange} />
            <input type="text" name="pincode" placeholder="PINCODE*" required onChange={handleChange} />
          </div>
          <div className="address-action-buttons">
            <button type="button" className="btn-secondary-luxury" onClick={onBack}>BACK</button>
            <button type="submit" className="btn-primary-luxury">SAVE & CONTINUE</button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddressForm;