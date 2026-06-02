import React, { useState } from 'react';
import axios from 'axios';

function Register({ switchToLogin }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'CUSTOMER',
    phone: '',
    district: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("PASSWORDS DO NOT MATCH!");
      return;
    }

    try {
      // Mapping firstName + lastName for a full name or just firstName as per your Java logic
      const res = await axios.post('http://localhost:5000/api/register', {
        username: formData.firstName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone,
        district: formData.district
      });
      
      alert("✔️ REGISTRATION SUCCESSFUL — WELCOME TO THE COLLECTIVE");
      switchToLogin();
    } catch (err) {
      console.error(err);
      alert("❌ REGISTRATION FAILED — PLEASE CHECK YOUR DETAILS");
    }
  };

  return (
    <div className="luxury-auth-wrapper">
      {/* MINIMAL BACK BUTTON */}
      <div className="back-home-minimal" onClick={() => window.location.reload()}>
        ← BACK TO SHOP
      </div>

      <div className="auth-header-minimal">
        <h2 className="luxury-form-title">CREATE AN ACCOUNT</h2>
        <p className="luxury-form-subtitle">JOIN THE VAN DHAN AUTHENTIC MARKETPLACE</p>
      </div>

      <form className="luxury-listing-form" onSubmit={handleSubmit}>
        
        {/* ACCOUNT TYPE SELECTION */}
        <div className="input-field full-width" style={{ marginBottom: '30px' }}>
          <label>I AM REGISTERING AS A:</label>
          <select 
            className="luxury-select"
            value={formData.role} 
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="CUSTOMER">CUSTOMER (BUYER)</option>
            <option value="SELLER">SELLER (PRODUCER)</option>
          </select>
        </div>

        <div className="url-divider"><span>PERSONAL DETAILS</span></div>

        {/* NAME GROUP */}
        <div className="luxury-input-group">
          <div className="input-field">
            <label>FIRST NAME*</label>
            <input 
              type="text" 
              placeholder="e.g. Rahul"
              required 
              onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
            />
          </div>
          <div className="input-field">
            <label>LAST NAME*</label>
            <input 
              type="text" 
              placeholder="e.g. Kumar"
              required 
              onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
            />
          </div>
        </div>

        {/* CONTACT GROUP */}
        <div className="luxury-input-group">
          <div className="input-field">
            <label>EMAIL ADDRESS*</label>
            <input 
              type="email" 
              placeholder="name@example.com"
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>
          <div className="input-field">
            <label>MOBILE NUMBER*</label>
            <input 
              type="text" 
              placeholder="+91 XXXXX XXXXX"
              required 
              onChange={(e) => setFormData({...formData, phone: e.target.value})} 
            />
          </div>
        </div>

        {/* LOCATION */}
        <div className="input-field full-width">
          <label>DISTRICT / LOCATION*</label>
          <input 
            type="text" 
            placeholder="e.g. Ranchi, Jharkhand" 
            required 
            onChange={(e) => setFormData({...formData, district: e.target.value})} 
          />
        </div>

        <div className="url-divider" style={{marginTop: '40px'}}><span>SECURITY</span></div>

        {/* PASSWORD GROUP */}
        <div className="luxury-input-group">
          <div className="input-field">
            <label>CREATE PASSWORD*</label>
            <input 
              type="password" 
              placeholder="••••••••"
              required 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
            />
          </div>
          <div className="input-field">
            <label>CONFIRM PASSWORD*</label>
            <input 
              type="password" 
              placeholder="••••••••"
              required 
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
            />
          </div>
        </div>

        {/* TERMS SECTION */}
        <div className="checkbox-section-luxury">
          <label className="luxury-checkbox-container">
            <input type="checkbox" /> 
            <span className="checkbox-text">SUBSCRIBE TO OUR SEASONAL JOURNAL</span>
          </label>
          <p className="privacy-note-minimal">
            By registering, you agree to our <u>Terms of Ritual</u> and <u>Privacy Policy</u>.
          </p>
        </div>

        <button type="submit" className="luxury-submit-btn">
          EXECUTE REGISTRATION —
        </button>
        
        <div className="auth-switch-section">
          <p className="auth-switch-prompt">ALREADY HAVE AN ACCOUNT?</p>
          <button 
            type="button" 
            className="text-link-btn" 
            onClick={switchToLogin}
          >
            SIGN IN INSTEAD
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;