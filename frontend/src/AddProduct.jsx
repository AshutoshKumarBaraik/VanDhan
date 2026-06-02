import React, { useState } from 'react';
import axios from 'axios';

function AddProduct({ sellerId, onProductAdded }) {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    location: '',
    imageUrl: '' 
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("price", product.price);
    formData.append("stock", product.stock);
    formData.append("description", product.location);
    formData.append("imageUrl", product.imageUrl);
    formData.append("sellerId", sellerId);
    
    if (file) {
      formData.append("imageFile", file);
    }

    try {
      const res = await axios.post('http://localhost:5000/api/products/add', formData);

      if (res.data.success || res.data === true || res.data === "true") {
        alert("✔️ PRODUCT ADDED TO COLLECTION");
        setProduct({ name: '', category: '', price: '', stock: '', location: '', imageUrl: '' });
        setFile(null);
        if (onProductAdded) onProductAdded(); 
      }
    } catch (err) {
      console.error("Upload Error:", err);
      alert("❌ UPLOAD FAILED: Ensure server is running and Multer is installed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="luxury-add-product-wrapper">
      <div className="section-header-minimal">
        <h3 className="luxury-form-title">CURATE NEW LISTING</h3>
        <p className="luxury-form-subtitle">ADD AUTHENTIC PRODUCE TO THE VAN DHAN MARKETPLACE</p>
      </div>
      
      <form onSubmit={handleSubmit} className="luxury-listing-form">
        <div className="luxury-input-group">
          <div className="input-field">
            <label>PRODUCT NAME</label>
            <input 
              type="text" 
              placeholder="e.g. Wild Forest Honey" 
              value={product.name} 
              onChange={e => setProduct({...product, name: e.target.value})} 
              required 
            />
          </div>
          <div className="input-field">
            <label>CATEGORY</label>
            <input 
              type="text" 
              placeholder="e.g. Forest Produce" 
              value={product.category} 
              onChange={e => setProduct({...product, category: e.target.value})} 
              required 
            />
          </div>
        </div>

        <div className="luxury-input-group">
          <div className="input-field">
            <label>PRICE (₹)</label>
            <input 
              type="number" 
              value={product.price} 
              onChange={e => setProduct({...product, price: e.target.value})} 
              required 
            />
          </div>
          <div className="input-field">
            <label>STOCK QUANTITY</label>
            <input 
              type="number" 
              value={product.stock} 
              onChange={e => setProduct({...product, stock: e.target.value})} 
              required 
            />
          </div>
        </div>

        <div className="luxury-upload-container">
          <div className="file-input-wrapper">
            <label className="file-label">SELECT IMAGE FROM DEVICE</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={e => setFile(e.target.files[0])}
              className="custom-file-input"
            />
            {file && <span className="file-chosen-name">{file.name}</span>}
          </div>
          
          <div className="url-divider">
            <span>OR PROVIDE IMAGE URL</span>
          </div>

          <div className="input-field full-width">
            <input 
              type="text" 
              placeholder="https://example.com/image.jpg" 
              value={product.imageUrl} 
              onChange={e => setProduct({...product, imageUrl: e.target.value})} 
            />
          </div>
        </div>

        <div className="input-field full-width">
          <label>SOURCING DISTRICT / STORY</label>
          <textarea 
            placeholder="Describe the origin and ritual of this harvest..." 
            value={product.location} 
            onChange={e => setProduct({...product, location: e.target.value})} 
            required 
          />
        </div>

        <button type="submit" className="luxury-submit-btn" disabled={loading}>
          {loading ? "PROCESSING..." : "LIST PRODUCT TO GALLERY —"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;