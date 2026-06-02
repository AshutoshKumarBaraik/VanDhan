import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

// IMPORT ASSETS (Static Fallbacks)
import lakhBangles from './assets/lakh bangles.jpg';
import localBandi from './assets/local cloth bandi.webp';
import localShirt from './assets/local cloth shirt.webp';
import ragiCookies from './assets/ragi cookies.jpg';
import ragiLaddo from './assets/ragi laddo.webp';

function ProductGallery({ refresh, onProductClick, onPurchase }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- REFINED HELPER: Only handles the 5 core assets ---
  const getProductImage = (name, category) => {
    const title = name?.toLowerCase() || "";
    
    // Specific matches only to prevent "Ragi Laddo" showing as "Ragi Cookies"
    if (title.includes('laddo') || title.includes('laddu')) return ragiLaddo;
    if (title.includes('cookie')) return ragiCookies;
    if (title.includes('bangle') || title.includes('lakh')) return lakhBangles;
    if (title.includes('bandi') || title.includes('waistcoat')) return localBandi;
    if (title.includes('shirt')) return localShirt;

    // Default Placeholder for anything else (will be used if image_url is also missing)
    return "https://placehold.co/500x600";
  };

  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(">>> [API ERROR] Could not load products:", err);
      setLoading(false);
    }
  }, []);

  const handleQuickBuy = async (e, product) => {
    e.stopPropagation(); 
    try {
      // Step 1: Update Database (Decrement Stock)
      const res = await axios.post('http://localhost:5000/api/products/buy', {
        productId: product.id,
        quantity: 1
      });

      if (res.data.success || res.data === true || res.data === "true") {
        // Step 2: Trigger UI update in App.jsx (Add to Cart Drawer)
        if (onPurchase) onPurchase(product); 
        
        // Step 3: Refresh local stock numbers
        fetchProducts(); 
      } else {
        alert("❌ OUT OF STOCK");
      }
    } catch (err) {
      alert("❌ SERVER CONNECTION ERROR");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refresh, fetchProducts]);

  if (loading) {
    return <div className="loading-state"><p>PREPARING FOREST HARVEST...</p></div>;
  }

  return (
    <div className="marketplace-container">
      {products.length > 0 ? (
        <div className="gallery-grid">
          {products.map((p) => (
            <div 
              key={p.id} 
              className="cinematic-card luxury-item" 
              onClick={() => onProductClick(p)} 
              style={{ cursor: 'pointer' }}
            >
              <div className="card-image-container">
                <img 
                  /* DYNAMIC LOGIC: Database URL > Local Helper Fallback > Placeholder */
                  src={p.image_url && p.image_url !== "NONE" ? p.image_url : getProductImage(p.name, p.category)} 
                  alt={p.name} 
                  className="product-img" 
                  onError={(e) => {
                    e.target.src = "https://placehold.co/500x600";
                  }}
                />
                
                {p.stock <= 5 && p.stock > 0 && <span className="best-seller-tag">LIMITED STOCK</span>}
                {p.stock === 0 && <span className="out-of-stock-tag">OUT OF HARVEST</span>}
              </div>
              
              <div className="card-body">
                <span className="category-label">{p.category}</span>
                <h3 className="product-title">{p.name.toUpperCase()}</h3>
                <p className="description-text">
                  {/* Using description from DB (which is our Sourcing District) */}
                  Sourced authentically from {p.description || "Jharkhand"}
                </p>
                
                <div className="price-section">
                  <span className="amount">₹{p.price ? p.price.toLocaleString('en-IN') : '0'}</span>
                </div>
              </div>

              <div className="card-footer">
                <button 
                  className="action-btn-neon luxury-buy-btn" 
                  onClick={(e) => handleQuickBuy(e, p)}
                  disabled={p.stock === 0}
                >
                  {p.stock === 0 ? "NOT AVAILABLE" : "ADD TO BAG"}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-data-box">
          <p>RITUALS TAKE TIME. NEW HARVEST COMING SOON.</p>
        </div>
      )}
    </div>
  );
}

export default ProductGallery;