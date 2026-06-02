import React, { useState } from "react";
import axios from "axios";

function Login({ onLoginSuccess, switchToRegister }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const username = formData.username.trim();
    const password = formData.password.trim();

    if (!username || !password) {
      alert("PLEASE ENTER BOTH IDENTIFIER AND PASSWORD.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });
      onLoginSuccess(response.data);
    } catch (err) {
      console.error("Login Error:", err);
      alert(err.response?.data?.error || "INVALID CREDENTIALS — PLEASE TRY AGAIN");
    }
  };

  return (
    <div className="luxury-auth-wrapper">
      {/* MINIMAL BACK BUTTON */}
      <div className="back-home-minimal" onClick={() => window.location.reload()}>
        ← BACK TO SHOP
      </div>

      <div className="auth-header-minimal">
        <h2 className="luxury-form-title">WELCOME BACK</h2>
        <p className="luxury-form-subtitle">IDENTIFY YOURSELF TO ACCESS YOUR ACCOUNT</p>
      </div>

      <form className="luxury-listing-form" onSubmit={handleLogin}>
        {/* TWO COLUMN GRID MATCHING THE SELLER PORTAL */}
        <div className="luxury-input-group">
          <div className="input-field">
            <label>USERNAME / EMAIL</label>
            <input
              type="text"
              name="username"
              placeholder="e.g. VIMAL_SELLER"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-field">
            <label>PASSWORD</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* LUXURY CHECKBOX AND LINK */}
        <div className="form-aux-row">
          <label className="luxury-checkbox-container">
            <input type="checkbox" /> 
            <span className="checkbox-text">REMEMBER THIS DEVICE</span>
          </label>
          <span className="forgot-link">FORGOT PASSWORD?</span>
        </div>

        {/* MAIN LUXURY BUTTON */}
        <button type="submit" className="luxury-submit-btn">
          SIGN IN TO VAN DHAN —
        </button>

        {/* FOOTER SWITCH */}
        <div className="auth-switch-section">
          <p className="auth-switch-prompt">NEW TO THE RITUAL?</p>
          <button 
            type="button" 
            className="text-link-btn" 
            onClick={switchToRegister}
          >
            CREATE AN ACCOUNT
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;