import React, { useState } from 'react';
import axios from 'axios';

function ProductDetail({ product, onBack, onPurchase, getProductImage }) {
  const [quantity, setQuantity] = useState(1);

  const handleBuy = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/products/buy', {
        productId: product.id,
        quantity: quantity
      });
      if (res.data.success) {
        alert("✔️ ADDED TO BAG");
        onPurchase(); // Refresh global stock
      }
    } catch (err) {
      alert("❌ OUT OF STOCK");
    }
  };

  return (
    <div className="product-detail-page">
      <button className="back-to-shop" onClick={onBack}>← BACK TO SHOP</button>

      <div className="pdp-main-container">
        {/* Left: Image Gallery */}
        <div className="pdp-image-section">
          <img src={getProductImage(product.name, product.category)} alt={product.name} className="main-pdp-img" />
        </div>

        {/* Right: Info & Buy */}
        <div className="pdp-info-section">
          <nav className="breadcrumb">
            HOME &gt; {product.category.toUpperCase()} &gt; {product.name.toUpperCase()}
            </nav>
          <h1 className="pdp-title">{product.name}</h1>
          <p className="pdp-size">SIZE: 100g</p>
          
          <div className="rating-row">⭐⭐⭐⭐⭐ (43) | 1 Questions \ 1 Answers</div>
          
          <div className="pdp-price">₹{product.price.toLocaleString('en-IN')}.00</div>
          
          <div className="buy-controls">
            <div className="quantity-picker">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <input type="number" value={quantity} readOnly />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="pdp-add-to-bag" onClick={handleBuy}>ADD TO BAG</button>
          </div>

          <div className="pdp-delivery-check">
            <label>Delivery Options</label>
            <div className="pin-input">
              <input type="text" placeholder="ENTER PIN CODE" />
              <button>CHECK</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Ingredients (Image 2) */}
      <section className="pdp-ingredients">
        <h3>What's inside that really matters</h3>
        <div className="ingredient-grid">
           <div className="ing-item"><div className="ing-circle">🌿</div><p>Bala</p></div>
           <div className="ing-item"><div className="ing-circle">🥥</div><p>Cocoa Butter</p></div>
           <div className="ing-item"><div className="ing-circle">🌹</div><p>Rose Oil</p></div>
           <div className="ing-item"><div className="ing-circle">🥜</div><p>Shea Butter</p></div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;